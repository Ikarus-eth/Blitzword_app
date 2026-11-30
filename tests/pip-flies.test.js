// Pip Learns to Fly (30 November 2026): the second story gate. At 68,500 XP (or when chapter 9 is finished)
// quests pause until the chapter is read; its last right answer takes Pip to exactly 70,000 XP and Flying Pip.
const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../game-core'),A=C.Adventure,Content=require('../content'),F=require('../assets/adventures/pip-flies/campaign');
const fs=require('fs'),path=require('path');
const NOW=Date.UTC(2026,11,9,1);
function fresh(xp=68490){const s=C.migrate(C.fresh());s.profile={name:'A',age:7,gender:'boy',heroClass:'Mage',heroIndex:0};s.assessment.done=true;
 for(const m of A.Data.missions)if(m.campaign!=='pip-flies'&&m.campaign!=='wizard-fall')A.stats(s,m.id).completedAt=new Date(NOW).toISOString();
 Object.assign(s.dragon,{xp,stage:2,evolutionSeen:2,growthOrigin:{stage:2,xp:45000}});return s;}
function readPart(s,id){
 if(A.of(s).current?.missionId!==id)assert.equal(C.startMission(s,id,NOW),true);
 A.beginStory(s,NOW,1);const st=A.currentStory(s);for(let p=1;p<st.pages.length;p++)A.turnStoryPage(s,p);
 const gained=[C.finishStoryReading(s,NOW).xpEarned];
 for(const q of st.questions){A.chooseStory(s,q.answer,q.id);gained.push(C.checkStory(s,NOW,q.id).xpEarned);}
 return gained;
}
test('content: five story-only parts of about 1,900 words, four questions each, stretch words within the limit',()=>{
 assert.deepEqual(Content.growths.map(g=>[g.campaign,g.holdXP,g.stage]),[['pip-grows',44000,2],['pip-flies',68500,3]]);
 assert.deepEqual(A.GROWTHS.map(g=>g.campaign),['pip-grows','pip-flies']);
 assert.equal(F.missions.length,5);const words=F.missions.reduce((n,m)=>n+m.story.words,0);assert.ok(words>=1800&&words<=2100,words);
 for(const m of F.missions){assert.equal(m.storyOnly,true);assert.equal(m.story.questions.length,4);assert.deepEqual(m.families,[]);
  assert.equal(m.story.art.length,m.story.pages.length);
  assert.ok(m.story.stretch.length*100/m.story.words<=7,m.id+' stretch');
  for(const q of m.story.questions){assert.ok(q.page>=1&&q.page<=m.story.pages.length);assert.equal(q.answer,'0');assert.equal(q.options.length,3);}}
 // 5 × 100 reading XP + 20 × 50 question XP = 1,500: the gate at 68,500 ends exactly at 70,000.
 assert.equal(F.missions.length*100+F.missions.reduce((n,m)=>n+m.story.questions.length,0)*50,70000-68500);
 // Flying Pip keeps the recorded line that already speaks of his wings.
 assert.deepEqual(Content.evolution.lines[3],['My wings are big.','I can help you.']);
 // The story never names characters whose situation depends on where Artus is in the Grax arc.
 const text=F.missions.flatMap(m=>[...m.story.pages.flat(),...m.story.questions.flatMap(q=>[q.prompt,...q.options.map(o=>o.label)])]).join(' ');
 for(const name of ['Jet','Grandma','Oren','Grax','Gus','Rook','Max'])assert.ok(!new RegExp('\\b'+name+'\\b').test(text),name);
});
test('every picture of the chapter is in the game',()=>{
 for(const m of F.missions)for(const a of [...m.story.art,F.campaign.scene])assert.ok(fs.existsSync(path.join(__dirname,'..',a)),a);
});
test('from 68,500 XP Pip’s XP is held and new quests pause until the flying story is read',()=>{
 const s=fresh(68490);assert.equal(A.growthDue(s),false);assert.equal(A.unlocked(s,'wf-room'),true);assert.equal(A.unlocked(s,'fly-song'),false);
 s.screen='parentDashboard';assert.equal(C.grantParentXP(s,NOW),10);assert.equal(s.dragon.xp,68500);assert.equal(C.grantParentXP(s,NOW),0);
 assert.equal(A.growthDue(s),true);assert.equal(A.gate(s).verb,'fly');assert.equal(A.unlocked(s,'wf-room'),false);
 assert.equal(A.unlocked(s,'fly-song'),true);assert.equal(A.unlocked(s,'fly-road'),false);assert.equal(A.growthNext(s),'fly-song');
 s.dragon.xp=71000;assert.equal(C.migrate(C.copy(s)).dragon.stage,2,'no flying without the story');
});
test('the chapter adds exactly 1,500 XP and its last right answer makes Pip fly at 70,000 XP',()=>{
 const s=fresh(68500);const got=[];
 for(const id of F.campaign.missions){got.push(...readPart(s,id));assert.equal(A.of(s).current.phase,'complete');
  if(id!=='fly-wings'){assert.equal(s.dragon.stage,2);assert.ok(s.dragon.xp<70000);}}
 assert.equal(got.reduce((a,b)=>a+b,0),1500);assert.equal(s.dragon.xp,70000);assert.equal(s.dragon.stage,3);
 assert.equal(A.growthDue(s),false);assert.equal(A.gate(s),null);assert.equal(A.unlocked(s,'wf-room'),true);
 assert.equal(C.beginEvolution(s).stage,3);
 // After flying, XP flows freely again.
 C.finishEvolution(s);s.dragon.evolution=null;s.screen='parentDashboard';assert.equal(C.grantParentXP(s,NOW),1000);
});
test('the boost never pushes the flying story XP past the gate; only the last answer reaches 70,000',()=>{
 const s=fresh(68500);C.recordTime(s,600000,'practice',NOW);assert.equal(C.bonusProgress(s,NOW).active,true);
 for(const id of F.campaign.missions.slice(0,4))readPart(s,id);assert.equal(s.dragon.xp,69700);
 s.dragon.xp=69990;const g=readPart(s,'fly-wings');assert.deepEqual(g,[9,0,0,0,50]);assert.ok(s.dragon.xp>=70049,'plus any daily bonus');assert.equal(s.dragon.stage,3);
});
test('a quest waiting at 68,500 XP is parked for the flying story and resumed afterwards',()=>{
 const s=fresh(68490);assert.equal(C.startMission(s,'wf-room',NOW),true);s.dragon.xp=68500;
 assert.equal(C.startMission(s,'fly-song',NOW),true);assert.equal(A.of(s).parked.missionId,'wf-room');
 for(const id of F.campaign.missions)readPart(s,id);
 assert.equal(C.startMission(s,'wf-room',NOW),true);assert.equal(A.of(s).current.missionId,'wf-room');assert.equal(A.of(s).parked,null);
});
test('a save that has not read Pip Grows Up waits at that gate first, not at the flying one',()=>{
 const s=fresh(43000);s.dragon.stage=1;s.dragon.evolutionSeen=1;for(const id of A.Data.campaigns.find(c=>c.id==='pip-grows').missions)A.stats(s,id).completedAt=null;
 assert.equal(A.gate(s).campaign,'pip-grows');s.dragon.xp=44000;assert.equal(A.growthDue(s),true);assert.equal(A.unlocked(s,'fly-song'),false);
});
test('the flying hold also opens when chapter 9 is finished, and chapter 10 waits for Flying Pip',(t)=>{
 if(!A.Data.campaigns.some(c=>c.id==='ring-memory')){t.skip('chapters 9 and 10 are not released yet');return;}
 const s=fresh(62000);for(const id of A.Data.campaigns.find(c=>c.id==='ring-memory').missions)A.stats(s,id).completedAt=new Date(NOW).toISOString();
 for(const m of A.Data.missions)if(m.campaign==='hidden-garden')A.stats(s,m.id).completedAt=null;
 assert.equal(A.growthDue(s),true);assert.equal(A.stageReady(s,'hidden-garden'),false);assert.equal(A.unlocked(s,'hr-door'),false);
 for(const id of F.campaign.missions)readPart(s,id);
 assert.equal(s.dragon.xp,70000);assert.equal(s.dragon.stage,3);assert.equal(A.unlocked(s,'hr-door'),true);
});
test('flight: sky-battle creatures are real creatures, and the sky pictures and rider are listed',()=>{
 assert.equal(Content.flight.stage,3);assert.ok(Content.flight.skies.length>=1);
 const known=new Set(A.Data.missions.flatMap(m=>m.families||[]));
 const loaded=Content.flight.families.filter(f=>known.has(f));assert.ok(loaded.length>=12,loaded.length);
 for(const f of loaded)assert.equal(Content.enemyAt(f).id,f);
});
