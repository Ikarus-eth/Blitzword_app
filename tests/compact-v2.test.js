// Word tables version 2 (11 December 2026): lossless compact values so 2,000 words fit the save budget.
const test=require('node:test'),assert=require('node:assert/strict');
const Core=require('../game-core.js');
const DAY=Core.DAY,START=new Date(2026,0,1,12).getTime();
function play(days){
  let s=Core.migrate(Core.fresh()),seed=7,attempt=0;const random=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
  s.assessment.done=true;s.settings.speed='walk';
  for(let day=0;day<days;day++){let now=START+day*DAY;
    for(let i=0;i<160;i++){now+=6000;
      if(s.activity==='mathIntro')Core.startMath(s,now);if(s.activity==='mathResult')Core.leaveMath(s,now);
      if(s.activity==='summary'||s.session?.completedAt)Core.beginSession(s,now);if(s.story.mapPending)s.story.mapPending=false;
      if(!s.battle||s.battle.resolved&&s.activity!=='mathChallenge')Core.startBattle(s,now,{strength:6});
      const math=s.activity==='mathChallenge',q=math?Core.prepareMath(s,random):Core.prepareBattle(s,now,random);if(!q)continue;
      Core.recordTime(s,6000,math?'math':'practice',now);
      if(math)Core.answerMath(s,q.a*q.b,now);else{attempt++;q.phase='choices';q.responseMs=1500;Core.answerBattle(s,attempt%7?q.target:q.options.find(x=>x!==q.target),now);}
    }
    s=Core.migrate(JSON.parse(JSON.stringify(Core.packSave(s))));
  }
  return s;
}
// The packer as it was before 11 December (word tables version 1), to prove such saves still load.
function packV1(state){
  const result=JSON.parse(JSON.stringify(state)),schemas=[],ids=new Map(),id=keys=>{const k=JSON.stringify(keys);if(!ids.has(k)){ids.set(k,schemas.length);schemas.push(keys);}return ids.get(k);};
  for(const [c,key] of [[result.learning,'words'],[result.learning,'dailyPractice'],[result.archive,'words']]){if(!c?.[key])continue;const rows={};for(const [w,r] of Object.entries(c[key])){const keys=Object.keys(r);rows[w]=[id(keys),...keys.map(k=>r[k])];}c[key]=rows;}
  const arrays=[];for(const [p,key] of [['campaign','battleRecords'],['learning','teaching'],['learning','supportExposures']]){const list=result[p]?.[key];if(!Array.isArray(list))continue;result[p][key]=list.map(r=>{const keys=Object.keys(r);return [id(keys),...keys.map(k=>r[k])];});arrays.push([p,key]);}
  result.schemaVersion=3;result.wordTables={version:1,schemas,arrays};return result;
}
const state=play(12);
test('a played save packs to version 2 and unpacks to exactly the same state',()=>{
  const packed=JSON.parse(JSON.stringify(Core.packSave(state)));
  assert.equal(packed.wordTables.version,2);assert.deepEqual(Core.unpackSave(packed),JSON.parse(JSON.stringify(state)));
  assert.ok(JSON.stringify(packed).length<JSON.stringify(packV1(state)).length,'version 2 is smaller');
});
test('a version 1 save from before this change loads unchanged and repacks to version 2',()=>{
  const old=JSON.parse(JSON.stringify(packV1(state)));
  assert.deepEqual(Core.unpackSave(old),JSON.parse(JSON.stringify(state)));
  const s=Core.migrate(JSON.parse(JSON.stringify(Core.unpackSave(old))));assert.equal(Core.packSave(s).wordTables.version,2);
});
test('unusual values survive exactly: strings that look like codes, odd dates, near-miss objects',()=>{
  const odd=['~x','^','^^a','!','@1','%a.b','=1','&','$1.2.3','*a|1','battle-007','battle-1','battle-','2026-02-30','2026-02-28','2026-03-01T10:00:00.123Z','2026-03-01T10:00:00Z','1969-12-31T23:59:59.000Z','',' '];
  const s=JSON.parse(JSON.stringify(state)),words=Object.keys(s.learning.words);
  odd.forEach((v,i)=>{s.learning.words[words[i]].note=v;});
  s.learning.words[words[0]].xpEvidence=[{sequence:1,battleId:'battle-2'},{battleId:'battle-2',sequence:1},{sequence:-1,battleId:'battle-2'},{sequence:1,battleId:'battle-02'},{sequence:1.5,battleId:'battle-2'}];
  s.archive.parentEvidence={version:1,weeks:{'2026-01-05':{a:1,b:0,c:1,d:1,e:0,f:1,g:1,h:0},'2026-01-12':{a:1,b:2,c:1,d:1,e:0,f:1,g:1,h:0},'2026-01-19':{'10':1,'2':0,x:1,y:1,z:0,w:1,v:1,u:0}},unknownWeeks:[]};
  const pos={start:1,middle:0,end:2,vowel:3,consonant:4},w1=Object.keys(s.archive.words)[0];
  if(w1){s.archive.words[w1].extra=[pos,{middle:0,start:1,end:2,vowel:3,consonant:4},{start:-1,middle:0,end:2,vowel:3,consonant:4},{'1':[1,2],'7':[3,4]},{'1':[1,2],x:[3,4]},{'01':[1,2]}];}
  const packed=JSON.parse(JSON.stringify(Core.packSave(s)));
  assert.deepEqual(Core.unpackSave(packed),s);
});
test('a damaged packed value is refused rather than loaded wrongly',()=>{
  const packed=JSON.parse(JSON.stringify(Core.packSave(state))),w=Object.keys(packed.learning.words).find(k=>packed.learning.words[k].some(v=>typeof v==='string'&&v.startsWith('~')));assert.ok(w);
  packed.learning.words[w]=packed.learning.words[w].map(v=>typeof v==='string'&&v.startsWith('~')?'~not base36!':v);
  assert.throws(()=>Core.unpackSave(packed));
});
