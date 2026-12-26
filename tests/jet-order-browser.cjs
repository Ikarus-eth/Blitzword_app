// The fixed order chapter 16¾ → Jet Grows Up → chapter 17, whatever the XP (22 December 2026), in a real browser on an iPad size.
// Run: python3 -m http.server 8894 & ORDER_URL=http://127.0.0.1:8894/ PLAYWRIGHT_MODULE=... node tests/jet-order-browser.cjs
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const C=require('../game-core'),A=C.Adventure,S=require('../storage'),J=require('../assets/adventures/jet-grows/campaign');
const base=process.env.ORDER_URL||'http://127.0.0.1:8894/',out='/tmp/blitzword-jet-order';fs.mkdirSync(out,{recursive:true});
const bridge=A.Data.campaigns.find(c=>c.id==='blue-things').missions,later=['cloud-school','wide-sea','midnight-fair','no-fear','mirror-house','all-fears','jet-grows','blue-things'];
function seed(bridgeLeft,jetXP){
  const s=C.migrate(C.fresh()),now=Date.now();s.profile={name:'Artus',gender:'boy',heroClass:'Mage',heroIndex:0,age:7};s.assessment.done=true;s.settings.audio={muted:true};s.settings.soundscape=false;s.settings.storyFights=false;
  Object.assign(s.dragon,{xp:112398,stage:3,evolutionSeen:3,named:true,namingPromptSeen:true});s.rewards.xpDays={'2026-12-21':{total:jetXP,boost:0}};
  for(const m of A.Data.missions)if(!later.includes(m.campaign))A.stats(s,m.id).completedAt=new Date(now).toISOString();
  for(const id of bridge.slice(0,bridge.length-bridgeLeft))A.stats(s,id).completedAt=new Date(now).toISOString();return s;
}
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_EXECUTABLE||'/usr/bin/google-chrome'}),errors=[];
const open=async(s,name)=>{const ctx=await browser.newContext({viewport:{width:1194,height:834},reducedMotion:'reduce',hasTouch:true}),tab=await ctx.newPage();tab.on('pageerror',e=>errors.push(name+': '+e.message));tab.on('response',r=>{if(r.status()>=400)errors.push(name+': '+r.status()+' '+r.url());});
  await tab.addInitScript(({k,v})=>{if(!sessionStorage.getItem('x')){localStorage.setItem(k,JSON.stringify(v));sessionStorage.setItem('x','1');}},{k:S.KEY,v:s});await tab.goto(base);await tab.locator('.campaignTab').first().waitFor();await tab.waitForTimeout(500);await tab.screenshot({path:out+'/'+name+'.png'});return tab;};
try{
  // 1. Plenty of XP, one part of 16¾ left: no Jet story yet.
  let tab=await open(seed(1,60000),'1-before');assert.equal(await tab.locator('#growthStart').count(),0);
  const labels=async()=>(await tab.locator('.campaignTab').allTextContents()).slice(-8,-4).map(t=>t.split('.')[0]);assert.deepEqual(await labels(),['16','16¾','17','18'],'a growth tab shows only once it is open');
  assert.match(await tab.locator('#missionResume').textContent(),/A Blue Like the Sky/);
  // 2. 16¾ finished with little XP: Jet is glowing and his story starts.
  tab=await open(seed(0,20000),'2-jet');assert.match(await tab.locator('.growthBanner').textContent(),/Jet is glowing/);assert.deepEqual(await labels(),['16¾','16⅞','17','18']);
  await tab.locator('#growthStart').click();await tab.getByRole('button',{name:'Read the story',exact:true}).click();await tab.locator('.storyText').waitFor();assert.match(await tab.locator('.storyText').textContent(),/The day after Gus got his blue cup back/);await tab.screenshot({path:out+'/2-reader.png'});
  // 3. Last answer of Jet Grows Up → chapter 17.
  const s=seed(0,20000),now=Date.now(),last=J.campaign.missions.at(-1);for(const id of J.campaign.missions.slice(0,-1))A.stats(s,id).completedAt=new Date(now).toISOString();
  assert.equal(C.startMission(s,last,now),true);A.beginStory(s,now,1);const st=A.currentStory(s);for(let p=1;p<st.pages.length;p++)A.turnStoryPage(s,p);C.finishStoryReading(s,now);
  for(const q of st.questions.slice(0,-1)){A.chooseStory(s,q.answer,q.id);C.checkStory(s,now,q.id);}
  assert.equal(A.unlocked(s,'sc-letter'),false);
  tab=await open(s,'3-last-question');await tab.locator('#missionResume').click();
  await tab.locator('[data-story-choice="'+st.questions.at(-1).answer+'"]').click();await tab.getByRole('button',{name:'Check my answer'}).click();await tab.waitForTimeout(800);await tab.screenshot({path:out+'/3-grows.png'});
  await tab.getByRole('button',{name:'See Jet'}).click();await tab.locator('#growthPanel').waitFor();assert.match(await tab.locator('#jetGrowthTitle').textContent(),/Ride on Jet/);await tab.locator('#growthClose').click();await tab.waitForTimeout(400);
  await tab.screenshot({path:out+'/4-after.png'});
  const on=tab.getByRole('button',{name:/Continue the story: A Letter on the Wind/});await on.first().waitFor({timeout:8000});await on.first().click();await tab.waitForTimeout(700);await tab.screenshot({path:out+'/5-seventeen.png'});
  assert.match(await tab.locator('#mission').textContent(),/A Letter on the Wind/);
  // 4. The finish button of 16¾ itself leads to Jet's story.
  const b=seed(1,20000),end=bridge.at(-1);assert.equal(C.startMission(b,end,now),true);
  for(let k=0;k<6&&A.of(b).current.phase!=='complete';k++){if(A.fightsSkipped(b,A.Data.byId[end])&&A.of(b).current.phase!=='story')A.skipToStory?.(b,now);if(A.of(b).current.phase!=='story')A.beginStory(b,now,1);const x=A.currentStory(b);for(let p=1;p<x.pages.length;p++)A.turnStoryPage(b,p);C.finishStoryReading(b,now);const qs=x.questions;for(const q of qs){if(k&&q===qs.at(-1))break;A.chooseStory(b,q.answer,q.id);C.checkStory(b,now,q.id);}if(k)break;}
  tab=await open(b,'6-bridge-last');await tab.locator('#missionResume').click();await tab.waitForTimeout(500);
  const lastQ=A.currentStory(b).questions.at(-1);await tab.locator('[data-story-choice="'+lastQ.answer+'"]').click();await tab.getByRole('button',{name:'Check my answer'}).click();await tab.waitForTimeout(800);await tab.screenshot({path:out+'/7-bridge-done.png'});
  const card=tab.locator('.questDialogLayer button');if(await card.count()){await card.first().click();await tab.waitForTimeout(700);}
  await tab.screenshot({path:out+'/8-bridge-end.png'});await tab.getByRole('button',{name:'Read Jet’s story'}).first().click();await tab.getByRole('button',{name:'Read the story',exact:true}).waitFor({timeout:8000});
  assert.deepEqual(errors,[]);console.log('PASS 16¾ → Jet Grows Up → 17, whatever the XP; no page errors');
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1);});
