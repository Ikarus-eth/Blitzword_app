const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const C=require('../game-core'),A=C.Adventure,D=A.Data,Content=require('../content'),M=require('../assets/adventures/dark-wizard/campaign');
const R=require('../assets/enemies/approved-20261121/roster'),Art=require('../enemy-art'),S=require('../docs/adventures/dark-wizard/story-source');
const NOW=Date.UTC(2026,10,21,9);
const NAMES=new Set(S.names),EXTRA=new Set(S.storyWords);
const words=t=>(t.match(/[A-Za-z]+(?:[’'][a-z]+)?/g)||[]);
const key=w=>w.toLowerCase().replace(/’/g,"'").replace(/'s$/,'');
const forms=k=>[k,k.replace(/s$/,''),k.replace(/es$/,''),k.replace(/ies$/,'y')];
const ids=new Set(M.missions.map(m=>m.id));
function fresh(){const s=C.migrate(C.fresh());s.assessment.done=true;s.settings.storyFights=true;s.dragon.xp=46000;s.dragon.stage=2;for(const m of D.missions.filter(m=>!ids.has(m.id)&&m.campaign!=='pip-flies'))A.stats(s,m.id).completedAt=new Date(NOW).toISOString();return s;}
function win(s,now=NOW){
  assert.equal(C.startMissionBattle(s,now),true);s.battle.introPending=false;
  while(s.battle.enemyHealth>0){const q=C.prepareBattle(s,now);q.phase='choices';assert.equal(C.answerBattle(s,q.target,now+=8000).correct,true);}
  C.prepareBattle(s,now);assert.equal(s.result.victory,true);return now;
}
function readAll(s,now=NOW){const st=A.currentStory(s);for(let p=0;p<st.pages.length;p++)assert.equal(A.turnStoryPage(s,p),true);return C.finishStoryReading(s,now,()=>0.3);}
function answerAll(s,now=NOW){let r;for(const q of A.currentStory(s).questions){A.chooseStory(s,'0',q.id);r=C.checkStory(s,now,q.id);assert.equal(r.correct,true);}return r;}

// Chapters are released as their pictures arrive: 7 on 27 November, 8 and 9 on 30 November 2026.
const CH8=M.campaigns.some(c=>c.id==='wizard-fall');
test('Dark Wizard: chapter 7 (and 8 when released) after the Wizard’s Tower, new curriculum targets, longer stories',()=>{
  const i=D.campaigns.findIndex(c=>c.id==='dark-wizard');assert.equal(D.campaigns[i-1].id,'wizard-tower');if(CH8)assert.equal(D.campaigns[i+1].id,'wizard-fall');
  assert.deepEqual(M.campaigns.map(c=>c.missions.length),[6,5,5,5,7,7,7,7,7,7,6].slice(0,M.campaigns.length));
  const targets=M.missions.flatMap(m=>m.story.targets);assert.equal(new Set(targets).size,targets.length);// Chapters 15-16 (released 13 December 2026) teach the last 53 unmet words, 1-6 per quest; tests/max-week.test.js checks them.
  // Chapter 16.75 (released 22 December 2026) has 5 short targets per part; tests/cloud-school.test.js checks it.
  const older=M.missions.filter(m=>!['max-week','whale-song','blue-things'].includes(m.campaign));assert.ok(older.flatMap(m=>m.story.targets).length>=older.length*7);
  for(const w of targets)assert.ok(Content.words.some(i=>i.w.toLowerCase()===w.toLowerCase()),w);
  const earlier=D.missions.filter(m=>!ids.has(m.id)).flatMap(m=>m.targets||m.story?.targets||[]);
  for(const w of targets)assert.ok(!earlier.includes(w),'already taught: '+w);
  const s=fresh();delete s.expedition.missions['wt-light'];assert.equal(A.unlocked(s,'dw-storm'),false);
  A.stats(s,'wt-light').completedAt=new Date(NOW).toISOString();assert.equal(A.unlocked(s,'dw-storm'),true);assert.equal(A.unlocked(s,'dw-trail'),false);if(CH8)assert.equal(A.unlocked(s,'wf-room'),false);
  let total=0;const qids=new Set();
  for(const m of M.missions){
    assert.equal(m.riddles.length,0);assert.deepEqual(m.stories,[m.mid,m.story]);assert.equal(m.voiceSet,'dark-wizard');
    // Chapter 16.75 is short on purpose (22 December 2026); tests/cloud-school.test.js checks its lengths.
    const short=m.campaign==='blue-things';
    assert.ok(short||m.mid.pages.length>=4&&m.story.pages.length>=6,m.id);// Harder questions from 4 December 2026: chapter 10 has three per mid story and four per end story, the chapter 9 finale four at the end.
    const harder=['hidden-garden','little-jet','storm-king','ninety-nine','toy-maker','max-week','whale-song','blue-things'].includes(m.campaign);assert.equal(m.mid.questions.length,harder?3:2);assert.equal(m.story.questions.length,harder||m.id==='rm-name'?4:3);
    // Longer than the Wizard’s Tower (parent, 21 November 2026): mid stories at least 190 words, end stories at least 290.
    assert.ok(short||m.mid.words>=190,m.id+' mid '+m.mid.words);assert.ok(short||m.story.words>=290,m.id+' end '+m.story.words);total+=m.mid.words+m.story.words;
    for(const st of m.stories)for(const q of st.questions){qids.add(q.id);assert.equal(new Set(q.options.map(o=>o.id)).size,3);assert.ok(q.options.some(o=>o.id===q.answer));assert.ok(q.page>=1&&q.page<=st.pages.length);}
    for(const f of m.families)assert.ok(Content.creatures.some(e=>e.id===f),f);
  }
  assert.ok(total>=M.missions.length*580,String(total));assert.equal(qids.size,M.missions.reduce((n,m)=>n+m.mid.questions.length+m.story.questions.length,0));
});
test('Dark Wizard: every word is a name, a pre-taught target, a curriculum word or a listed story word',()=>{
  const curriculum=new Set(Content.words.map(i=>i.w.toLowerCase())),known=new Set([...NAMES,...EXTRA]);
  const ok=k=>forms(k).some(f=>known.has(f)||curriculum.has(f));
  for(const m of M.missions){m.targets.forEach(w=>known.add(w));for(const st of m.stories){
    for(const p of st.pages.flat())for(const w of words(p))assert.ok(ok(key(w)),m.id+' '+st.id+': '+w);
    for(const q of st.questions)for(const w of words(q.prompt+' '+q.options.map(o=>o.label).join(' ')))assert.ok(ok(key(w))||S.questionWords.includes(key(w)),m.id+' question: '+w);
  }}
});
test('Dark Wizard: stretch words are real story words, never this quest’s targets, and story words are always marked',()=>{
  const readerKey=w=>w.toLowerCase().replace(/[’']s$/,'').replace(/[^a-z]/g,'');
  for(const m of M.missions)for(const st of m.stories){
    const inText=new Set(st.pages.flat().flatMap(words).map(readerKey));
    for(const w of st.stretch){assert.ok(inText.has(w),m.id+' '+w);assert.ok(!m.targets.map(readerKey).includes(w),m.id+' target marked: '+w);}
    for(const w of inText)if(EXTRA.has(w)||EXTRA.has(w.replace(/s$/,'')))assert.ok(st.stretch.includes(w),m.id+' story word not marked: '+w);
    // Few enough to stay calm on the page: at most 7 marked word types per 100 words.
    assert.ok(st.stretch.length/st.words<=0.07,m.id+' '+st.id+' '+st.stretch.length+'/'+st.words);
  }
});
test('Dark Wizard: every story word can be heard and every content word has a simple meaning',()=>{
  const fn=new Set('it was a and the by with to she you he is but at we him them an go in his they of i am too on that there from were can this are your have now be no one so her when my than for me not did all'.split(' '));
  const readerKey=w=>w.toLowerCase().replace(/[’']s$/,'').replace(/[^a-z]/g,'');
  for(const m of M.missions)for(const p of m.stories.flatMap(st=>st.pages.flat()))for(const w of words(p)){const k=readerKey(w);if(fn.has(k))continue;assert.ok(D.glossary[k],m.id+': '+k);}
  for(const [w,[meaning,parts]] of Object.entries(M.glossary)){assert.ok(meaning.length>5,w);if(parts)assert.equal(parts.replace(/\|/g,'').toLowerCase(),w.replace(/'/g,''));}
});
test('Dark Wizard: the released chapters play through fight, fight, story, fight, fight, story and survive saves',()=>{
  let s=fresh(),now=NOW;
  for(const id of M.missions.map(m=>m.id)){
    // After chapter 9 the flying story opens and chapter 10 waits for Flying Pip (tested in pip-flies tests).
    if(A.growthDue(s)){for(const f of A.Data.campaigns.find(c=>c.id===A.gate(s).campaign).missions)A.stats(s,f).completedAt=new Date(now).toISOString();s.dragon.xp=Math.max(s.dragon.xp,70000);s=C.migrate(JSON.parse(JSON.stringify(s)));}
    assert.equal(C.startMission(s,id,now),true,id);
    for(let k=0;k<2;k++)now=win(s,now);
    assert.equal(A.story(s).which,0);readAll(s,now);assert.equal(answerAll(s,now).storyDone,'mid');
    for(let k=0;k<2;k++)now=win(s,now);
    assert.equal(A.story(s).which,1);readAll(s,now);assert.equal(answerAll(s,now).storyDone,'end');
    s=C.migrate(JSON.parse(JSON.stringify(s)));
  }
  assert.equal(A.campaignComplete(s,'dark-wizard'),true);if(CH8)assert.equal(A.campaignComplete(s,'wizard-fall'),true);
});
test('Dark Wizard: the eleven voted creatures are cut-outs, placed ones are first met in these quests, and all keep identity in saves',()=>{
  assert.equal(R.november.length,11);
  const placed=R.november.filter(e=>M.missions.some(m=>m.families.includes(e.id)));assert.equal(placed.length,CH8?11:9);
  for(const e of R.november){const isPlaced=placed.includes(e);
    const png=fs.readFileSync(path.join(__dirname,'..',e.art.source));assert.equal(png.readUInt32BE(16),512);assert.equal(png.readUInt32BE(20),512);assert.equal(png[25],6,'RGBA image');
    if(isPlaced)assert.match(D.lore[e.id][0],/^Find me in the story quest /);
    assert.match(Art.render(e.id,{stage:'adult'}),/<image/);
    let s=C.migrate(C.fresh());s.assessment.done=true;C.startBattle(s,0,{strength:e.minHealth,enemyId:e.id});s=C.migrate(JSON.parse(JSON.stringify(s)));assert.equal(s.battle.enemyId,e.id);
  }
  assert.equal(Content.artFacing('guard-okapi'),'right');assert.equal(Content.artFacing('sun-tiger'),'left');
});
// 22 December 2026: chapter 16.75 was released before Codex had made the pictures of its parts 4-6 (art/ch17-18), so Artus could
// earn Jet's XP; until they arrive those stories show the chapter background. Remove each one here when its picture is merged.
const PENDING_ART=new Set(['bt-trap-a','bt-tower-a','bt-home-a'].map(id=>'assets/adventures/dark-wizard/'+id+'.webp').filter(p=>!fs.existsSync(path.join(__dirname,'..',p))));
test('Dark Wizard: every picture the reader needs is there',()=>{
  const file=p=>path.join(__dirname,'..',p.split('?')[0]);
  for(const c of M.campaigns)assert.ok(fs.existsSync(file(c.scene)),c.scene);
  for(const m of M.missions){assert.equal(m.mid.art.length,m.mid.pages.length);assert.equal(m.story.art.length,m.story.pages.length);
    for(const a of new Set([...m.mid.art,...m.story.art]))if(!PENDING_ART.has(a.split('?')[0]))assert.ok(fs.existsSync(file(a)),a);}
});
