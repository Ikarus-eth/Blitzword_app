import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync,readdirSync} from 'node:fs';
import {encryptReport,decryptReport,mirrorLatest,withMirrorLock,deleteMirror} from '../lib/github-mirror.mjs';
const secret='a'.repeat(64),id='test-device';
function setup(){
 const sql=new DatabaseSync(':memory:');for(const f of readdirSync(new URL('../drizzle/',import.meta.url)).filter(f=>f.endsWith('.sql')))sql.exec(readFileSync(new URL('../drizzle/'+f,import.meta.url),'utf8'));
 const DB={prepare:q=>({bind:(...args)=>({first:async()=>sql.prepare(q).get(...args),all:async()=>({results:sql.prepare(q).all(...args)}),run:async()=>sql.prepare(q).run(...args)})})};
 const payload={sequence:5,capturedAt:'2026-11-08T00:00:00Z',progress:{learning:{words:{cat:{observations:4}}}},summary:{xp:42}};
 sql.prepare('INSERT INTO devices (id,sequence,snapshot,received_at,pair_hash,pair_expires) VALUES (?,?,?,?,?,?)').run(id,5,JSON.stringify(payload),payload.capturedAt,'pair',100000);
 const env={DB,GITHUB_MIRROR_TOKEN:'github-secret',PROGRESS_READING_KEY:secret,GITHUB_MIRROR_DEVICE_ID:id};
 const files=new Map();let fail=false,writes=0,shaCounter=0,failPaths=new Set(),calls=[];
 const send=async(url,o)=>{
  const prefix='https://api.github.com/repos/Ikarus-eth/Blitzword_app/contents/';assert.ok(url.startsWith(prefix));assert.equal(o.redirect,'manual');
  const [path,query]=url.slice(prefix.length).split('?');calls.push(o.method+' '+path);
  if(fail||failPaths.has(path))return Response.json({message:'unavailable'},{status:503});
  if(o.method==='GET'){
   assert.equal(query,'ref=progress-data');
   if(path==='history'){const list=[...files].filter(([p])=>p.startsWith('history/')).map(([p,f])=>({type:'file',path:p,sha:f.sha}));return list.length?Response.json(list):Response.json({},{status:404});}
   const f=files.get(path);return f?Response.json({sha:f.sha,encoding:'base64',content:Buffer.from(f.content).toString('base64')}):Response.json({},{status:404});
  }
  const b=JSON.parse(o.body),f=files.get(path);assert.equal(b.branch,'progress-data');
  if(o.method==='DELETE'){assert.equal(b.sha,f.sha);files.delete(path);return Response.json({});}
  if(f&&b.sha!==f.sha)return Response.json({message:'sha'},{status:422});
  files.set(path,{sha:String(++shaCounter),content:Buffer.from(b.content,'base64').toString()});writes++;return Response.json({},{status:201});
 };
 return {env,sql,send,files,calls,failPaths,get file(){return files.get('latest.enc.json')?.content??null},get writes(){return writes},fail:v=>fail=v};
}
test('reports use authenticated encryption, random IVs, gzip and no plaintext fields',async()=>{
 const report={summary:{xp:42},private:'learner words'};const a=await encryptReport(report,secret),b=await encryptReport(report,secret);
 assert.notEqual(a.iv,b.iv);assert.equal(JSON.stringify(a).includes('learner'),false);assert.deepEqual(await decryptReport(a,secret),report);
 await assert.rejects(()=>decryptReport(a,'b'.repeat(64)));a.ciphertext=(a.ciphertext[0]==='A'?'B':'A')+a.ciphertext.slice(1);await assert.rejects(()=>decryptReport(a,secret));
});
test('automatic mirror is idempotent, selected-device only, and does not mutate the game snapshot',async()=>{
 const t=setup(),before=t.sql.prepare('SELECT snapshot FROM devices').get().snapshot;
 assert.equal((await mirrorLatest(t.env,'other',1000,t.send)).status,'disabled');
 assert.equal((await mirrorLatest(t.env,id,1000,t.send)).status,'synced');assert.equal(t.writes,1);
 const report=await decryptReport(JSON.parse(t.file),secret);assert.equal(report.sequence,5);assert.equal(report.progress.learning.words.cat.observations,4);
 assert.equal(t.file.includes('observations'),false);assert.equal((await mirrorLatest(t.env,id,1001,t.send)).status,'synced');assert.equal(t.writes,1);assert.equal(t.sql.prepare('SELECT snapshot FROM devices').get().snapshot,before);
});
test('failed writes retry from saved snapshot; stale snapshots cannot overwrite newer remote reports',async()=>{
 const t=setup();t.fail(true);assert.equal((await mirrorLatest(t.env,id,1000,t.send)).status,'pending');t.fail(false);assert.equal((await mirrorLatest(t.env,id,1001,t.send)).status,'synced');
 t.sql.prepare('UPDATE devices SET snapshot=?').run(JSON.stringify({sequence:4,progress:{},capturedAt:'2026-11-07T00:00:00Z'}));assert.equal((await mirrorLatest(t.env,id,1002,t.send)).status,'pending');assert.equal(t.writes,1);
});
test('lock serializes mirror and deletion; revoked reports cannot be recreated',async()=>{
 const t=setup();await mirrorLatest(t.env,id,1000,t.send);
 await withMirrorLock(t.env,id,1001,async()=>{
  assert.equal((await mirrorLatest(t.env,id,1002,t.send)).status,'pending');
  await deleteMirror(t.env,id,t.send);t.sql.prepare('UPDATE devices SET revoked=1,snapshot=NULL').run();
 });
 assert.equal(t.file,null);assert.equal((await mirrorLatest(t.env,id,1003,t.send)).status,'empty');assert.equal(t.writes,1);
});

// Dated answer history (1 December 2026): rolling window in latest.enc.json, sealed Bali months.
import {writeEvents} from '../lib/history.mjs';
import {COLUMNS,MONTH_FORMAT,monthOf,nextSealable,answersFromDB} from '../lib/answer-history.mjs';
const answer=(n,at,extra={})=>({id:'answer-'+n,task:'battle',target:'word'+n,firstResponse:'word'+n,correct:true,supported:false,responseMs:1500,timingValid:true,practiceKind:'review',challengeMode:'steady',retentionCheck:false,sessionId:'s',exposureMs:900,at,...extra});
const asEvent=r=>({key:JSON.stringify(['answer',r.id,r.at]),kind:'answer',at:r.at,build:'b',data:r});
const db=t=>({prepare:q=>({bind:(...a)=>({first:async()=>t.sql.prepare(q).get(...a),all:async()=>({results:t.sql.prepare(q).all(...a)}),run:async()=>t.sql.prepare(q).run(...a)})}),batch:async list=>{for(const s of list)await s.run();}});
async function storeAnswers(t,records){await writeEvents(db(t),id,records.map(asEvent));}
function setSnapshot(t,sequence,records){t.sql.prepare('UPDATE devices SET sequence=?,snapshot=?').run(sequence,JSON.stringify({sequence,capturedAt:'2026-12-01T07:29:02Z',progress:{campaign:{battleRecords:records}},summary:{}}));}
const T=s=>Date.parse(s);
const latest=async t=>decryptReport(JSON.parse(t.file),secret);
const idx=k=>COLUMNS.indexOf(k);

test('months follow Bali time and closed months wait for the grace period',()=>{
 assert.equal(monthOf('2026-10-31T15:59:59.999Z'),'2026-10');assert.equal(monthOf('2026-10-31T16:00:00.000Z'),'2026-11');
 const h={firstAnswerAt:'2026-09-21T23:03:44Z',months:[]};
 assert.equal(nextSealable(h,T('2026-10-07T15:00:00Z')),null);
 assert.equal(nextSealable(h,T('2026-10-07T16:00:00Z')),'2026-09');
 assert.equal(nextSealable({...h,months:[{month:'2026-09'}]},T('2026-11-20T00:00:00Z')),'2026-10');
 assert.equal(nextSealable({firstAnswerAt:'2024-01-05T00:00:00Z',months:[]},T('2026-12-01T00:00:00Z')),'2025-11','older than twelve months is not backfilled');
 assert.equal(nextSealable({months:[]},T('2026-12-01T00:00:00Z')),null);
});
test('window merges stored events with the snapshot, deduplicates and drops answers older than 40 days',async()=>{
 const t=setup(),now=T('2026-12-01T08:00:00Z');
 await storeAnswers(t,[answer(1,'2026-10-01T01:00:00Z'),answer(2,'2026-11-05T01:00:00Z'),answer(3,'2026-11-29T01:00:00Z',{correct:false,firstResponse:'perheps'})]);
 setSnapshot(t,6,[answer(3,'2026-11-29T01:00:00Z',{correct:false,firstResponse:'perheps'}),answer(4,'2026-12-01T07:28:45Z')]);
 assert.equal((await mirrorLatest(t.env,id,now,t.send)).status,'synced');
 const h=(await latest(t)).history;assert.deepEqual(h.window.columns,COLUMNS);
 assert.deepEqual(h.window.rows.map(r=>r[0]),['answer-2','answer-3','answer-4']);
 assert.equal(h.window.rows[1][idx('firstResponse')],'perheps');assert.equal(h.firstAnswerAt,'2026-10-01T01:00:00Z');
 assert.equal(h.window.from,'2026-10-21T16:00:00.000Z','Bali midnight, 40 days back');
 assert.equal(t.file.includes('perheps'),false,'ciphertext only');
});
test('stored events are re-read at most daily; snapshot answers keep the window current in between',async()=>{
 const t=setup(),now=T('2026-12-01T08:00:00Z');
 setSnapshot(t,6,[answer(4,'2026-12-01T07:00:00Z')]);await mirrorLatest(t.env,id,now,t.send);
 await storeAnswers(t,[answer(2,'2026-11-20T01:00:00Z')]);setSnapshot(t,7,[answer(4,'2026-12-01T07:00:00Z'),answer(5,'2026-12-01T07:30:00Z')]);
 await mirrorLatest(t.env,id,now+600000,t.send);
 assert.deepEqual((await latest(t)).history.window.rows.map(r=>r[0]),['answer-4','answer-5']);
 const writes=t.writes;await mirrorLatest(t.env,id,now+700000,t.send);assert.equal(t.writes,writes,'unchanged report is not recommitted');
 await mirrorLatest(t.env,id,now+86400000,t.send);
 assert.deepEqual((await latest(t)).history.window.rows.map(r=>r[0]),['answer-2','answer-4','answer-5'],'late upload picked up by the daily rebuild');
});
test('closed months are sealed once as encrypted files and listed in the latest report',async()=>{
 const t=setup();
 await storeAnswers(t,[answer(1,'2026-10-02T01:00:00Z'),answer(2,'2026-10-31T16:30:00Z'),answer(3,'2026-11-03T01:00:00Z')]);
 setSnapshot(t,6,[answer(3,'2026-11-03T01:00:00Z')]);
 await mirrorLatest(t.env,id,T('2026-11-10T00:00:00Z'),t.send);
 const f=t.files.get('history/answers-2026-10.enc.json');assert.ok(f);assert.equal(f.content.includes('word1'),false);
 const month=await decryptReport(JSON.parse(f.content),secret);
 assert.equal(month.format,MONTH_FORMAT);assert.equal(month.month,'2026-10');assert.deepEqual(month.rows.map(r=>r[0]),['answer-1'],'answer-2 is 1 November in Bali');
 assert.deepEqual((await latest(t)).history.months.map(m=>[m.month,m.file,m.answers]),[['2026-10','history/answers-2026-10.enc.json',1]]);
 const writes=t.writes;await mirrorLatest(t.env,id,T('2026-11-10T00:10:00Z'),t.send);assert.equal(t.writes,writes,'sealed month is not rewritten');
 await mirrorLatest(t.env,id,T('2026-12-08T00:00:00Z'),t.send);
 assert.deepEqual((await decryptReport(JSON.parse(t.files.get('history/answers-2026-11.enc.json').content),secret)).rows.map(r=>r[0]),['answer-2','answer-3']);
});
test('a month file left by an interrupted run is adopted; sealing failures never block the latest report',async()=>{
 const t=setup();await storeAnswers(t,[answer(1,'2026-10-02T01:00:00Z')]);setSnapshot(t,6,[]);
 t.failPaths.add('history/answers-2026-10.enc.json');
 assert.equal((await mirrorLatest(t.env,id,T('2026-11-10T00:00:00Z'),t.send)).status,'synced');
 assert.deepEqual((await latest(t)).history.months,[]);
 t.failPaths.clear();t.files.set('history/answers-2026-10.enc.json',{sha:'99',content:'{}'});
 await mirrorLatest(t.env,id,T('2026-11-10T00:10:00Z'),t.send);
 assert.equal(t.files.get('history/answers-2026-10.enc.json').sha,'99','existing file is not overwritten');
 assert.deepEqual((await latest(t)).history.months.map(m=>m.month),['2026-10']);
});
test('deleting sharing removes the latest report and sealed month files',async()=>{
 const t=setup();await storeAnswers(t,[answer(1,'2026-10-02T01:00:00Z')]);setSnapshot(t,6,[]);
 await mirrorLatest(t.env,id,T('2026-11-10T00:00:00Z'),t.send);assert.equal(t.files.size,2);
 await deleteMirror(t.env,id,t.send);assert.equal(t.files.size,0);
 await deleteMirror(t.env,id,t.send);
});
test('incomplete stored events are skipped rather than guessed',async()=>{
 const t=setup(),pad={note:'x'.repeat(1200)};await storeAnswers(t,[answer(1,'2026-11-02T01:00:00Z',pad),answer(2,'2026-11-03T01:00:00Z',pad)]);
 assert.equal(t.sql.prepare("SELECT COUNT(*) AS n FROM progress_events WHERE record_key LIKE '%answer-2%'").get().n,2);
 t.sql.prepare("DELETE FROM progress_events WHERE record_key LIKE '%answer-2%' AND part=1").run();
 const rows=await answersFromDB(db(t),id,T('2026-11-01T00:00:00Z'),T('2026-12-01T00:00:00Z'));
 assert.deepEqual(rows.map(r=>r.id),['answer-1']);
});
test('reader merges sealed months within range with the window and reports unreadable months',async()=>{
 const {spawnSync}=await import('node:child_process'),{mkdtempSync,writeFileSync}=await import('node:fs'),{tmpdir}=await import('node:os'),{join}=await import('node:path');
 const dir=mkdtempSync(join(tmpdir(),'bw-reader-')),now=new Date(Date.now()+8*3600000),m=k=>new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth()-k,15)).toISOString().slice(0,7);
 const row=(n,at)=>[...slimRow(n,at)];
 const slimRow=(n,at)=>COLUMNS.map(k=>({id:'answer-'+n,at,target:'w'+n}[k]??null));
 const month=(mm,rows)=>encryptReport({format:MONTH_FORMAT,month:mm,columns:COLUMNS,rows},secret);
 const files={
  'latest.enc.json':await encryptReport({sequence:1,history:{version:1,window:{columns:COLUMNS,rows:[row(3,m(0)+'-02T00:00:00Z'),row(2,m(1)+'-20T00:00:00Z')]},months:[{month:m(14),file:'history/answers-'+m(14)+'.enc.json'},{month:m(2),file:'history/answers-'+m(2)+'.enc.json'},{month:m(1),file:'history/answers-'+m(1)+'.enc.json'}]}},secret),
  ['history/answers-'+m(14)+'.enc.json']:await month(m(14),[row(0,m(14)+'-01T00:00:00Z')]),
  ['history/answers-'+m(2)+'.enc.json']:await month(m(2),[row(1,m(2)+'-03T00:00:00Z')]),
 };
 writeFileSync(join(dir,'files.json'),JSON.stringify(files));
 writeFileSync(join(dir,'mock.mjs'),"import {readFileSync} from 'node:fs';const f=JSON.parse(readFileSync(process.env.BW_FILES,'utf8'));globalThis.fetch=async u=>{const p=new URL(u).pathname.split('/progress-data/')[1];return f[p]?Response.json(f[p]):new Response('',{status:404});};");
 const run=args=>spawnSync(process.execPath,['--import',join(dir,'mock.mjs'),new URL('../../scripts/read-progress.mjs',import.meta.url).pathname,...args],{input:secret,env:{...process.env,BW_FILES:join(dir,'files.json')},encoding:'utf8'});
 const out=run([]);assert.equal(out.status,0,out.stderr);const c=JSON.parse(out.stdout).history.combined;
 assert.deepEqual(c.rows.map(r=>r[0]),['answer-1','answer-2','answer-3']);assert.deepEqual(c.loadedMonths,[m(2)]);assert.deepEqual(c.missingMonths.map(x=>x.month),[m(1)]);
 assert.equal(JSON.parse(run(['--latest-only']).stdout).history.combined,undefined);
 assert.deepEqual(JSON.parse(run(['--months','1']).stdout).history.combined.loadedMonths,[]);
});
