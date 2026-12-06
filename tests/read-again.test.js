// Read again (6 December 2026): the parent listed five chapter 11-12 quests that Artus skimmed. They must be read again
// before a new quest opens; their answers earn XP once more by the first-try rule; each reading is kept apart.
const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../game-core'),A=C.Adventure,D=A.Data,Content=require('../content');
const NOW=Date.UTC(2026,11,6,13);
const SET=Content.readAgain[0],LIST=SET.quests;
function skimmed(){
  const s=C.migrate(C.fresh());s.assessment.done=true;s.settings.storyFights=false;Object.assign(s.dragon,{xp:82573,stage:3,evolutionSeen:3});
  const sk=D.campaigns.find(c=>c.id==='storm-king').missions;
  for(const m of D.missions){if(m.campaign==='storm-king'&&m.id!=='sk-dark')continue;A.stats(s,m.id).completedAt=LIST.includes(m.id)?'2026-12-06T08:00:00.000Z':new Date(NOW-36e6).toISOString();}
  // Their questions were solved on the first, skimmed reading.
  for(const id of LIST)for(const st of D.byId[id].stories)for(const q of st.questions)(A.of(s).missions[id].storyQuestions ||= {})[q.id]={attempts:2,solves:1,first:{correct:false}};
  return {s,next:sk.find(id=>id!=='sk-dark')};
}
function playStories(s,id,now,{missFirst=false}={}){
  const gained=[];
  for(const which of [0,1]){
    if(!A.story(s)||A.story(s).which!==which)assert.equal(C.startMissionBattle(s,now),true,id+' story '+which);
    const st=A.currentStory(s);for(let p=0;p<st.pages.length;p++)A.turnStoryPage(s,p);C.finishStoryReading(s,now,()=>0.3);
    st.questions.forEach((q,i)=>{
      if(missFirst&&which===0&&i===0){A.chooseStory(s,q.options.find(o=>o.id!==q.answer).id,q.id);assert.equal(C.checkStory(s,now,q.id).correct,false);A.lookBack(s);A.backToQuestion(s);}
      A.chooseStory(s,q.answer,q.id);const r=C.checkStory(s,now,q.id);assert.equal(r.correct,true);gained.push(r.xpEarned||0,r.bonusXp||0);});
  }
  return gained;
}
test('the read-again list names real, finished chapter 11-12 quests',()=>{
  assert.deepEqual(LIST,['jg-snow','jg-sky','jg-stranger','jg-storm','sk-dark']);for(const id of LIST)assert.ok(D.byId[id],id);
});
test('skimmed quests are read again before a new quest opens; answers earn XP again once; each reading is recorded',()=>{
  let {s,next}=skimmed();
  assert.equal(A.readAgainDue(s),true);assert.deepEqual(A.readAgainPending(s).quests,LIST);assert.equal(A.readAgainNext(s),'jg-snow');
  assert.equal(A.unlocked(s,next),false);assert.equal(A.nextOpen(s),null);assert.equal(A.unlocked(s,'jg-snow'),true);
  let now=NOW;
  LIST.forEach((id,n)=>{
    const xp=s.dragon.xp;assert.equal(C.startMission(s,id,now),true,id);assert.equal(A.of(s).current.readAgain,SET.id);assert.equal(A.of(s).current.replay,true);
    const gained=playStories(s,id,now+=600000,{missFirst:n===0});assert.ok(s.dragon.xp>xp,id);
    if(n===0){assert.ok(gained[0]>=10&&gained[0]<50,'a look-back answer earns less');assert.equal(gained.at(-1)>=50,true,'careful bonus on the end story');}
    assert.equal(A.of(s).current.phase,'complete');assert.ok(A.of(s).readAgain[SET.id][id]);
    const reading=A.stats(s,id).storyReadings.at(-1);assert.equal(reading.readAgain,SET.id);assert.equal(reading.replay,true);
    const again=Object.values(A.of(s).missions[id].storyQuestions).filter(r=>r.again?.[SET.id]);assert.ok(again.length>=7,id);
    s=C.migrate(JSON.parse(JSON.stringify(s)));
    if(n<LIST.length-1){assert.equal(A.readAgainNext(s),LIST[n+1]);assert.equal(A.unlocked(s,next),false);}
  });
  assert.equal(A.readAgainDue(s),false);assert.equal(A.unlocked(s,next),true);assert.equal(A.nextOpen(s)?.id,next);
  // Playing one of them once more is an ordinary replay: no answer XP a third time.
  const xp=s.dragon.xp;assert.equal(C.startMission(s,'jg-snow',now),true);assert.equal(A.of(s).current.readAgain,undefined);
  playStories(s,'jg-snow',now+=600000);assert.equal(s.dragon.xp,xp);
});
test('quests finished outside the skimming window are not asked again, so other learners and first plays go on',()=>{
  const s=C.migrate(C.fresh());s.assessment.done=true;s.settings.storyFights=false;
  for(const m of D.missions)A.stats(s,m.id).completedAt='2026-12-07T10:00:00.000Z';
  assert.equal(A.readAgainDue(s),false);
});
