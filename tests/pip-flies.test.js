// Pip Learns to Fly (30 November 2026): the second story gate. It opens only when chapter 9 is finished, whatever
// Pip's XP (no XP hold). Reading it is tested with chapters 9-10 loaded in pip-flies-after-ch9.test.js.
const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../game-core'),A=C.Adventure,Content=require('../content'),F=require('../assets/adventures/pip-flies/campaign');
const fs=require('fs'),path=require('path');
const NOW=Date.UTC(2026,11,9,1);
function fresh(xp=68490){const s=C.migrate(C.fresh());s.profile={name:'A',age:7,gender:'boy',heroClass:'Mage',heroIndex:0};s.assessment.done=true;
 for(const m of A.Data.missions)if(!['pip-flies','wizard-fall','ring-memory','hidden-garden'].includes(m.campaign))A.stats(s,m.id).completedAt=new Date(NOW).toISOString();
 Object.assign(s.dragon,{xp,stage:2,evolutionSeen:2,growthOrigin:{stage:2,xp:45000}});return s;}

test('content: five story-only parts of about 1,900 words, four questions each, stretch words within the limit',()=>{
 assert.deepEqual(Content.growths.map(g=>[g.campaign,g.holdXP,g.stage,g.after]),[['pip-grows',44000,2,undefined],['pip-flies',null,3,'ring-memory'],['jet-grows',null,2,'blue-things']]);
 assert.deepEqual(A.GROWTHS.map(g=>g.campaign),['pip-grows','pip-flies','jet-grows']);
 assert.equal(F.missions.length,5);const words=F.missions.reduce((n,m)=>n+m.story.words,0);assert.ok(words>=1800&&words<=2100,words);
 for(const m of F.missions){assert.equal(m.storyOnly,true);assert.equal(m.story.questions.length,4);assert.deepEqual(m.families,[]);
  assert.equal(m.story.art.length,m.story.pages.length);
  assert.ok(m.story.stretch.length*100/m.story.words<=7,m.id+' stretch');
  for(const q of m.story.questions){assert.ok(q.page>=1&&q.page<=m.story.pages.length);assert.equal(q.answer,'0');assert.equal(q.options.length,3);}}
 // 5 × 100 reading XP + 20 × 50 question XP.
 assert.equal(F.missions.length*100+F.missions.reduce((n,m)=>n+m.story.questions.length,0)*50,1500);
 // Flying Pip keeps the recorded line that already speaks of his wings.
 assert.deepEqual(Content.evolution.lines[3],['My wings are big.','I can help you.']);
 // It opens right after chapter 9, which ends with Max taking Oren over the sea: the story starts and ends there.
 const text=F.missions.flatMap(m=>[...m.story.pages.flat(),...m.story.questions.flatMap(q=>[q.prompt,...q.options.map(o=>o.label)])]).join(' ');
 assert.match(F.missions[0].story.pages[0].join(' '),/Max has taken Oren/);assert.match(F.missions.at(-1).story.pages.at(-1).join(' '),/get Oren/);
});
test('every picture of the chapter is in the game',()=>{
 for(const m of F.missions)for(const a of [...m.story.art,F.campaign.scene])assert.ok(fs.existsSync(path.join(__dirname,'..',a)),a);
});
test('without chapter 9 there is no XP hold: Pip’s XP keeps growing, quests go on, and Pip does not fly',()=>{
 const s=fresh(68490);assert.equal(A.gate(s).campaign,'pip-flies');assert.equal(A.growthDue(s),false);
 s.screen='parentDashboard';assert.equal(C.grantParentXP(s,NOW),1000);assert.equal(s.dragon.xp,69490);assert.equal(C.grantParentXP(s,NOW),1000);
 assert.equal(s.dragon.xp,70490);assert.equal(s.dragon.stage,2);assert.equal(C.migrate(C.copy(s)).dragon.stage,2);
 assert.equal(A.growthDue(s),false);assert.equal(A.unlocked(s,'wf-room'),true);assert.equal(A.unlocked(s,'fly-song'),false);
 const p=C.dragonProgress(s);assert.equal(p.growthStory,false);assert.match(p.storyWait,/after chapter 9/);
 s.dragon.xp=60000;assert.equal(C.dragonProgress(s).storyWait,null,'no wait note before Pip has the XP');
});
test('a save that has not read Pip Grows Up waits at that gate first, not at the flying one',()=>{
 const s=fresh(43000);s.dragon.stage=1;s.dragon.evolutionSeen=1;for(const id of A.Data.campaigns.find(c=>c.id==='pip-grows').missions)A.stats(s,id).completedAt=null;
 assert.equal(A.gate(s).campaign,'pip-grows');s.dragon.xp=44000;assert.equal(A.growthDue(s),true);assert.equal(A.unlocked(s,'fly-song'),false);
 // Even with chapter 9 finished, the flying story stays shut until Pip Grows Up is read.
 for(const id of A.Data.campaigns.find(c=>c.id==='ring-memory').missions)A.stats(s,id).completedAt=new Date(NOW).toISOString();
 assert.equal(A.growthOpen(s,'pip-flies'),false);assert.equal(A.unlocked(s,'fly-song'),false);assert.equal(A.gate(s).campaign,'pip-grows');
});
test('flight: sky-battle creatures are real creatures, and the sky pictures and rider are listed',()=>{
 assert.equal(Content.flight.stage,3);assert.ok(Content.flight.skies.length>=1);
 const known=new Set(A.Data.missions.flatMap(m=>m.families||[]));
 const loaded=Content.flight.families.filter(f=>known.has(f));assert.ok(loaded.length>=12,loaded.length);
 for(const f of loaded)assert.equal(Content.enemyAt(f).id,f);
});
