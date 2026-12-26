// Jet grows by XP (decided 5 December 2026, built 7 December 2026). Jet's XP is every XP earned from 5 December
// (rewards.xpDays). Since 22 December 2026 Jet Grows Up opens when chapter 16¾ is finished, whatever Jet's XP; its last
// right answer takes Jet to at least 45,000 and Ride on Jet. Pip's XP is never held for Jet's story.
const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../game-core'),A=C.Adventure,Content=require('../content'),J=require('../assets/adventures/jet-grows/campaign');
const fs=require('fs'),path=require('path');
const NOW=Date.UTC(2026,11,12,3);
function artus(jetXP=15124){
  const s=C.migrate(C.fresh());s.profile={name:'A',age:7,gender:'boy',heroClass:'Mage',heroIndex:0};s.assessment.done=true;
  for(const m of A.Data.missions)if(!['jet-grows','toy-maker','blue-things','cloud-school','wide-sea','midnight-fair','no-fear','mirror-house','all-fears'].includes(m.campaign))A.stats(s,m.id).completedAt=new Date(NOW).toISOString();
  Object.assign(s.dragon,{xp:87422,stage:3,evolutionSeen:3,growthOrigin:{stage:3,xp:70000}});
  // XP before 5 December is Pip's only; from 5 December it is Jet's too.
  s.rewards.xpDays={'2026-12-04':{total:9000,boost:0},'2026-12-05':{total:5000,boost:0},'2026-12-06':{total:jetXP-5000,boost:0}};
  return s;
}
test('content: five story-only parts, four questions each with the right answer first, two pictures per part',()=>{
  assert.equal(J.campaign.id,'jet-grows');assert.equal(J.campaign.growth,true);assert.equal(J.missions.length,5);
  const words=J.missions.reduce((n,m)=>n+m.story.words,0);assert.ok(words>=1500&&words<=2100,words);
  for(const m of J.missions){assert.equal(m.storyOnly,true);assert.equal(m.story.questions.length,4);assert.deepEqual(m.families,[]);
    assert.equal(m.story.art.length,m.story.pages.length);assert.equal(new Set(m.story.art).size,2);
    assert.ok(m.story.stretch.length*100/m.story.words<=7,m.id+' stretch');
    for(const q of m.story.questions){assert.ok(q.page>=1&&q.page<=m.story.pages.length);assert.equal(q.answer,'0');assert.equal(q.options.length,3);}}
  assert.equal(J.missions.at(-1).finale,true);
  assert.deepEqual(Content.jet.stages.map(s=>[s.name,s.xp]),[['Little Jet',0],['Big Jet',15000],['Ride on Jet',45000],['Flying Jet',70000]]);
  assert.equal(Content.jet.since,'2026-12-05');
});
test('Jet’s XP counts from 5 December and he is Big Jet now; quests go on',()=>{
  const s=artus();assert.equal(A.jetXP(s),15124);assert.equal(A.jetStage(s),1);
  assert.equal(A.growthDue(s),false);assert.equal(A.gate(s).campaign,'jet-grows');assert.equal(A.pipGate(s),null);
  assert.equal(A.unlocked(s,'tm-clue'),true);assert.equal(A.unlocked(s,'jr-small'),false);
  const p=C.jetProgress(s);assert.equal(p.current.name,'Big Jet');assert.equal(p.next.name,'Ride on Jet');assert.equal(p.storyAt,null);assert.match(p.storyWait,/after chapter 16¾/);assert.equal(p.growthStory,false);
});
const bridgeDone=s=>{for(const m of A.Data.missions)if(m.campaign==='blue-things')A.stats(s,m.id).completedAt=new Date(NOW).toISOString();return s;};
test('Jet’s XP alone never opens his story: with 52,000 XP and chapter 16¾ unread, quests go on',()=>{
  const s=artus(52000);assert.equal(A.jetXP(s),44999);assert.equal(A.growthDue(s),false);assert.equal(A.unlocked(s,'jr-small'),false);assert.equal(A.unlocked(s,'tm-clue'),true);
});
test('after chapter 16¾ quests pause for Jet’s story; Jet stops one short of riding; Pip’s XP is not held',()=>{
  const s=bridgeDone(artus(52000));assert.equal(A.jetXP(s),44999);assert.equal(A.jetStage(s),1);
  assert.equal(A.growthDue(s),true);assert.equal(A.growthNext(s),'jr-small');assert.equal(A.unlocked(s,'tm-clue'),false);assert.equal(A.unlocked(s,'jr-small'),true);
  assert.equal(C.jetProgress(s).growthStory,true);assert.equal(C.dragonProgress(s,NOW).growthStory,false);
  const before=s.dragon.xp;C.grantParentXP?.(s,NOW);assert.ok(s.dragon.xp>=before);
});
test('reading Jet Grows Up to the last right answer takes Jet to 45,000 and Ride on Jet, and quests go on',()=>{
  for(const xp of [20000,44000]){const s=bridgeDone(artus(xp));assert.equal(A.growthDue(s),true);let final=null;
  for(const m of J.missions){
    if(A.of(s).current?.missionId!==m.id)assert.equal(C.startMission(s,m.id,NOW),true,m.id);
    A.beginStory(s,NOW,1);const st=A.currentStory(s);for(let p=1;p<st.pages.length;p++)A.turnStoryPage(s,p);
    C.finishStoryReading(s,NOW);
    for(const q of st.questions){A.chooseStory(s,q.answer,q.id);const r=C.checkStory(s,NOW,q.id);assert.equal(r.correct,true,q.id);if(r.grows)final=r;}
  }
  assert.equal(final?.grower,'jet');
  assert.ok(A.campaignComplete(s,'jet-grows'),'story read');
  assert.ok(A.jetXP(s)>=45000,A.jetXP(s));assert.equal(A.jetStage(s),2);assert.equal(A.growthDue(s),false);assert.equal((s.rewards.jetBonus||0)>0,xp===20000); // 44,000 + 1,500 story XP passes 45,000 without a top-up
  assert.equal(C.jetProgress(s).current.name,'Ride on Jet');assert.equal(A.unlocked(s,'tm-clue'),true);
  // Pip's XP was never topped up or held by Jet's story.
  assert.ok(s.dragon.xp<87422+3000,s.dragon.xp);assert.equal(s.dragon.stage,3);}
});
test('Flying Jet waits for chapter 22, so Jet’s XP stops short of it',()=>{
  const s=artus(90000);for(const m of J.missions)A.stats(s,m.id).completedAt=new Date(NOW).toISOString();
  assert.equal(A.jetXP(s),69999);assert.equal(A.jetStage(s),2);assert.equal(C.jetProgress(s).later,false);assert.match(C.jetProgress(s).storyWait,/chapter 22, The Night of All the Fears/);
});
test('once the game loads the story, every picture of it and of Jet’s forms is there',()=>{
  // The pictures come from the art queue (art/jet-grows); the story is loaded in index.html only with them.
  if(!fs.readFileSync(path.join(__dirname,'../index.html'),'utf8').includes('jet-grows/campaign.js'))return;
  for(const file of [...new Set(J.missions.flatMap(m=>m.story.art)),...Content.jet.stages.map(s=>s.src)])assert.ok(fs.existsSync(path.join(__dirname,'..',file)),file);
});
