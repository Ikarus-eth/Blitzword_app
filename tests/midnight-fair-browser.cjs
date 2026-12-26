// Chapters 19 to 22 and Flying Jet (26 December 2026) in a real browser on an iPad size.
// Run: python3 -m http.server 8894 & ORDER_URL=http://127.0.0.1:8894/ PLAYWRIGHT_MODULE=... node tests/midnight-fair-browser.cjs
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const C=require('../game-core'),A=C.Adventure,S=require('../storage'),D=A.Data;
const base=process.env.ORDER_URL||'http://127.0.0.1:8894/',out='/tmp/blitzword-midnight-fair';fs.mkdirSync(out,{recursive:true});
const NEW=['midnight-fair','no-fear','mirror-house','all-fears'],quests=NEW.flatMap(id=>D.campaigns.find(c=>c.id===id).missions);
// Everything before `next` is read; Jet has 60,000 XP and Ride on Jet.
function seed(next,jetXP=60000){
  const s=C.migrate(C.fresh()),now=Date.now(),stop=quests.indexOf(next);s.profile={name:'Artus',gender:'boy',heroClass:'Mage',heroIndex:0,age:7};s.assessment.done=true;s.settings.audio={muted:true};s.settings.soundscape=false;s.settings.storyFights=false;
  Object.assign(s.dragon,{xp:130000,stage:3,evolutionSeen:3,named:true,namingPromptSeen:true});s.rewards.xpDays={'2026-12-21':{total:jetXP,boost:0}};
  for(const m of D.missions)if(!quests.includes(m.id)||quests.indexOf(m.id)<stop)A.stats(s,m.id).completedAt=new Date(now).toISOString();return s;
}
// Up to the last question of the quest's end story, or to its first page.
function lastQuestion(s,id){const now=Date.now();assert.equal(C.startMission(s,id,now),true);assert.equal(C.startMissionBattle(s,now),true);
  for(const which of [0,1]){const st=A.currentStory(s);for(let p=1;p<st.pages.length;p++)A.turnStoryPage(s,p);C.finishStoryReading(s,now);
    for(const q of which?st.questions.slice(0,-1):st.questions){A.chooseStory(s,q.answer,q.id);C.checkStory(s,now,q.id);}
    if(!which)assert.equal(C.startMissionBattle(s,now),true);}
  return s;}
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_EXECUTABLE||'/usr/bin/google-chrome'}),errors=[];
const open=async(s,name)=>{const ctx=await browser.newContext({viewport:{width:1194,height:834},reducedMotion:'reduce',hasTouch:true}),tab=await ctx.newPage();tab.on('pageerror',e=>errors.push(name+': '+e.message));tab.on('response',r=>{if(r.status()>=400)errors.push(name+': '+r.status()+' '+r.url());});
  await tab.addInitScript(({k,v})=>{if(!sessionStorage.getItem('x')){localStorage.setItem(k,JSON.stringify(v));sessionStorage.setItem('x','1');}},{k:S.KEY,v:s});await tab.goto(base);await tab.locator('.campaignTab').first().waitFor();await tab.waitForTimeout(500);await tab.screenshot({path:out+'/'+name+'.png'});return tab;};
const shot=(tab,name)=>tab.screenshot({path:out+'/'+name+'.png'});
try{
  // 1. After chapter 18 the camp offers chapter 19; its tabs are 19 to 22 and only 19 is open.
  let tab=await open(seed('mf-drop'),'1-camp');
  const tabs=tab.locator('.campaignTab'),texts=(await tabs.allTextContents()).slice(-4);assert.deepEqual(texts.map(t=>t.split('.')[0]),['19','20','21','22']);
  assert.deepEqual(await tabs.evaluateAll(n=>n.slice(-4).map(b=>b.disabled)),[false,true,true,true]);
  await tab.getByRole('button',{name:/Continue the story/}).first().click();await tab.waitForTimeout(600);await shot(tab,'2-intro');
  await tab.locator('#mission .greenButton').first().click();await tab.locator('.storyText').waitFor();await tab.waitForTimeout(400);await shot(tab,'3-reader');
  // The big moment comes in on its own page: the page before it still shows the first picture.
  const st=D.byId['mf-drop'].mid,at=st.art.findIndex(a=>a.endsWith('mf-drop-c.webp'));assert.ok(at>1);
  for(const p of [at-1,at]){const b=seed('mf-drop'),now=Date.now();assert.equal(C.startMission(b,'mf-drop',now),true);assert.equal(C.startMissionBattle(b,now),true);for(let k=1;k<=p;k++)A.turnStoryPage(b,k);
    const page=await open(b,'4-camp-'+p);await page.locator('#missionResume').click();await page.locator('.storyText').waitFor();await page.waitForTimeout(400);await shot(page,'4-page-'+(p+1));
    assert.ok((await page.locator('.missionScene img').first().getAttribute('src')).endsWith(st.art[p]),'page '+(p+1));}
  // A tap on a new word finds its recording.
  const missing=await tab.evaluate(()=>{const clips=window.BlitzStoryVoice.clips;return ['fair','ticket','bottle','merry','brave'].filter(w=>!clips['story:dark-wizard:w:'+w]);});assert.deepEqual(missing,[]);
  // 2. Every picture of the four chapters loads.
  const arts=[...new Set(D.missions.filter(m=>NEW.includes(m.campaign)).flatMap(m=>[...m.mid.art,...m.story.art]))];
  const broken=await tab.evaluate(async list=>{const bad=[];for(const src of list)await new Promise(r=>{const i=new Image();i.onload=()=>{if(!i.naturalWidth)bad.push(src);r();};i.onerror=()=>{bad.push(src);r();};i.src=src;});return bad;},arts);assert.deepEqual(broken,[]);assert.equal(arts.length,67);
  // 3. Before the last quest Jet waits for chapter 22 although he has the XP.
  tab=await open(seed('af-fly',90000),'5-chapter22');await tab.locator('.campPip').click();await tab.locator('#growthPanel').waitFor();await tab.waitForTimeout(300);await shot(tab,'6-waiting');
  assert.match(await tab.locator('#jetGrowthTitle').textContent(),/Ride on Jet/);assert.match(await tab.locator('#jetGrowthNote').textContent(),/chapter 22/);
  // 4. The last right answer of chapter 22: Flying Jet.
  const s=lastQuestion(seed('af-fly',60000),'af-fly'),q=A.currentStory(s).questions.at(-1);
  tab=await open(s,'7-last-question');await tab.locator('#missionResume').click();await tab.locator('[data-story-choice="'+q.answer+'"]').click();await tab.getByRole('button',{name:'Check my answer'}).click();await tab.waitForTimeout(800);await shot(tab,'8-grown');
  await tab.getByRole('button',{name:'See Jet'}).click();await tab.locator('#growthPanel').waitFor();await tab.waitForTimeout(500);await shot(tab,'9-flying-jet');
  assert.match(await tab.locator('#jetGrowthTitle').textContent(),/Flying Jet/);assert.match(await tab.locator('#jetGrowthNote').textContent(),/fully grown/);assert.match(await tab.locator('#jetNow img').getAttribute('src'),/jet-stage-3/);
  await tab.locator('#growthClose').click();await tab.waitForTimeout(400);await shot(tab,'10-treasure');
  // 5. The growth is kept after a restart.
  await tab.reload();await tab.locator('.campaignTab').first().waitFor();await tab.waitForTimeout(500);await shot(tab,'11-camp-after');assert.match(await tab.locator('.campPip').textContent(),/Flying Jet/);
  assert.deepEqual(errors,[]);console.log('PASS chapters 19 to 22 open in order, pictures and voice load, and chapter 22 makes Jet Flying Jet; no page errors');
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1);});
