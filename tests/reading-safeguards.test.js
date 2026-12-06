// Reading safeguards (6 December 2026): Artus started leaving story pages the moment Next unlocked and guessing answers.
// More XP for answers right the first time, a careful-reader bonus, answers locked after a miss until he looks back,
// and a slower page wait for the rest of a story after three rushed pages in a row.
const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../game-core'),A=C.Adventure,D=A.Data;
const NOW=Date.UTC(2026,10,2,9);
function fresh(){const s=C.migrate(C.fresh());s.assessment.done=true;s.settings.storyFights=true;for(const m of D.missions.filter(m=>m.campaign!=='thunder-mountain'))A.stats(s,m.id).completedAt=new Date(NOW).toISOString();return s;}
function win(s,now){assert.equal(C.startMissionBattle(s,now),true);s.battle.introPending=false;
  while(s.battle.enemyHealth>0){const q=C.prepareBattle(s,now);q.phase='choices';assert.equal(C.answerBattle(s,q.target,now+=8000).correct,true);}
  C.prepareBattle(s,now);return now;}
// A fresh learner reading the mid story of the first Thunder Mountain quest (answer '0' is right there).
function atStory(){const s=fresh();let now=NOW;assert.equal(C.startMission(s,'tm-jet-missing',now),true);for(let i=0;i<2;i++)now=win(s,now);
  assert.equal(A.story(s).stage,'read');return {s};}
function readThrough(s){const st=A.currentStory(s);for(let p=0;p<st.pages.length;p++)A.turnStoryPage(s,p);return C.finishStoryReading(s,NOW);}
test('a quick page turn is noted, three in a row slow the rest of the story, slow pages wait 1.5 times as long',()=>{
  const st={pages:[['one two three'],[Array(40).fill('word').join(' ')]]};
  assert.equal(A.storyPageWait(st,0),10000);assert.equal(A.storyPageWait(st,1),20000);
  assert.equal(A.storyPageWait(st,1,{slow:true}),30000);assert.equal(A.storyPageWait({pages:[[Array(80).fill('w').join(' ')]]},0,{slow:true}),45000);
});
test('rush detection on a real story: three fast turns slow it, a slow turn resets the streak, the reading record keeps it',()=>{
  const {s}=atStory();const r=A.story(s);assert.ok(r,'story open');assert.equal(r.stage,'read');
  assert.equal(A.noteStoryTurn(s,500),'fast');assert.equal(A.noteStoryTurn(s,8000),'ok');assert.equal(r.rush,0);
  assert.equal(A.noteStoryTurn(s,100),'fast');assert.equal(A.noteStoryTurn(s,900),'fast');assert.equal(A.noteStoryTurn(s,1999),'slow');
  assert.equal(r.slow,true);assert.equal(r.fastTurns,4);
  const s2=C.migrate(JSON.parse(JSON.stringify(s)));assert.equal(A.story(s2).slow,true,'kept through a reload');
  readThrough(s);const reading=A.stats(s).storyReadings?.at(-1);assert.equal(reading.slowed,true);assert.equal(reading.fastTurns,4);
});
test('first-try answers earn 50 XP, a look-back answer 10, every answer right the first time adds a careful-reader bonus',()=>{
  let {s}=atStory();readThrough(s);let st=A.currentStory(s);const gained=[];let last;
  for(const q of st.questions){A.chooseStory(s,'0',q.id);last=C.checkStory(s,NOW,q.id);assert.equal(last.firstTry,true);gained.push(last.xpEarned);}
  assert.ok(gained.every(x=>x>=50),gained.join());assert.equal(last.careful,true);assert.ok(last.bonusXp>=50);
  ({s}=atStory());readThrough(s);st=A.currentStory(s);const q=st.questions[0],wrong='2';
  A.chooseStory(s,wrong,q.id);assert.equal(C.checkStory(s,NOW,q.id).correct,false);
  assert.equal(A.chooseStory(s,'0',q.id),false,'locked until he looks back');
  A.lookBack(s);A.backToQuestion(s);assert.equal(A.chooseStory(s,'0',q.id),true);
  const right=C.checkStory(s,NOW,q.id);assert.equal(right.firstTry,false);assert.ok(right.xpEarned>=10&&right.xpEarned<50);
  for(const n of st.questions.slice(1)){A.chooseStory(s,'0',n.id);last=C.checkStory(s,NOW,n.id);}
  assert.equal(last.careful,false);assert.equal(last.bonusXp,undefined);
});
