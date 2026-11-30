// Pip Learns to Fly with chapters 9 and 10 loaded (they are still unreleased, so a trial copy of the chapter 7-10
// campaign is built into a temporary file and used in place of the live one). The parent's rule of 30 November
// 2026: the flying story opens only when chapter 9 is finished, whatever Pip's XP; chapter 10 waits for Flying Pip.
const test=require('node:test'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process'),os=require('node:os'),path=require('node:path'),fs=require('node:fs');
const trial=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'blitz-ch9-')),'campaign.js');
execFileSync(process.execPath,[path.join(__dirname,'../docs/adventures/dark-wizard/build-campaign.js')],{env:{...process.env,BLITZ_OUT:trial,BLITZ_CHAPTERS:'7,8,9,10'}});
const live=require.resolve('../assets/adventures/dark-wizard/campaign.js');require(trial);require.cache[live]=require.cache[trial];
// The chapter 9-10 creatures: the 29 November roster extends the 21 November one, so it stands in for it here.
const roster21=require.resolve('../assets/enemies/approved-20261121/roster.js'),roster29=require.resolve('../assets/enemies/approved-20261129/roster.js');
require(roster29);require.cache[roster21]=require.cache[roster29];
const C=require('../game-core'),A=C.Adventure,F=require('../assets/adventures/pip-flies/campaign');
const NOW=Date.UTC(2026,11,9,1),CH9=A.Data.campaigns.find(c=>c.id==='ring-memory').missions,CH10=A.Data.campaigns.find(c=>c.id==='hidden-garden').missions;
function fresh(xp){const s=C.migrate(C.fresh());s.profile={name:'A',age:7,gender:'boy',heroClass:'Mage',heroIndex:0};s.assessment.done=true;
 for(const m of A.Data.missions)if(!['pip-flies','ring-memory','hidden-garden'].includes(m.campaign))A.stats(s,m.id).completedAt=new Date(NOW).toISOString();
 Object.assign(s.dragon,{xp,stage:2,evolutionSeen:2,growthOrigin:{stage:2,xp:45000}});return s;}
const finishChapter9=s=>{for(const id of A.Data.campaigns.find(c=>c.id==='ring-memory').missions)A.stats(s,id).completedAt=new Date(NOW).toISOString();};
function readPart(s,id){
 if(A.of(s).current?.missionId!==id)assert.equal(C.startMission(s,id,NOW),true,id);
 A.beginStory(s,NOW,1);const st=A.currentStory(s);for(let p=1;p<st.pages.length;p++)A.turnStoryPage(s,p);
 const gained=[C.finishStoryReading(s,NOW).xpEarned];
 for(const q of st.questions){A.chooseStory(s,q.answer,q.id);gained.push(C.checkStory(s,NOW,q.id).xpEarned);}
 return gained;
}
test('the trial copy has chapters 9 and 10, and chapter 10 needs Flying Pip',()=>{
 assert.ok(A.Data.campaigns.some(c=>c.id==='ring-memory'));assert.equal(A.Data.campaigns.find(c=>c.id==='hidden-garden').needsStage,3);
});
test('before chapter 9 is finished the flying story stays shut, even far past 70,000 XP',()=>{
 const s=fresh(82000);assert.equal(A.growthDue(s),false);assert.equal(A.unlocked(s,'fly-song'),false);
 assert.equal(A.unlocked(s,CH9[0]),true,'chapter 9 is open');assert.equal(A.stageReady(s,'hidden-garden'),false);
 assert.equal(C.migrate(C.copy(s)).dragon.stage,2);assert.match(C.dragonProgress(s).storyWait,/after chapter 9/);
});
test('finishing chapter 9 opens the story at any XP; reading it makes Pip fly and opens chapter 10',()=>{
 for(const xp of [61000,76000]){
  const s=fresh(xp);finishChapter9(s);
  assert.equal(A.growthDue(s),true);assert.equal(A.unlocked(s,'fly-song'),true);assert.equal(A.unlocked(s,CH10[0]),false);
  assert.equal(C.dragonProgress(s).growthStory,true);
  const got=[];for(const id of F.campaign.missions){got.push(...readPart(s,id));if(id!=='fly-wings')assert.equal(s.dragon.stage,2);}
  assert.equal(s.dragon.stage,3);assert.equal(A.gate(s),null);assert.equal(A.growthDue(s),false);assert.equal(A.unlocked(s,CH10[0]),true);
  if(xp<70000){assert.equal(s.dragon.xp,70000,'the last answer tops Pip up to the Flying Pip XP');}
  else{assert.equal(got.reduce((a,b)=>a+b,0),1500,'story XP is added, not held');assert.equal(s.dragon.xp,xp+1500);}
 }
});
