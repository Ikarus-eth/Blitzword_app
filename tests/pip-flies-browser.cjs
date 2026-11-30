// Pip Learns to Fly in a real browser (30 November 2026). Chapters 9-10 are not released yet, so the page is served
// a trial chapter 7-10 campaign and the 29 November creature roster. Checks: far past 70,000 XP with chapter 9
// open Pip does not fly and the growth panel says why; with chapter 9 finished the camp shows Pip glowing, the
// story opens, the last right answer makes Pip fly; a replayed quest fight against a flying creature is a sky
// battle with the rider hovering; a ground fight keeps its place with the rider hovering. No page errors or
// sideways scrolling.
// Run: python3 -m http.server 8894 & FLY_URL=http://127.0.0.1:8894/ PLAYWRIGHT_MODULE=/opt/npm-tools/node_modules/playwright CHROME_EXECUTABLE=/usr/bin/google-chrome node tests/pip-flies-browser.cjs
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const trial=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'blitz-ch9-')),'campaign.js');
execFileSync(process.execPath,[path.join(__dirname,'../docs/adventures/dark-wizard/build-campaign.js')],{env:{...process.env,BLITZ_OUT:trial,BLITZ_CHAPTERS:'7,8,9,10'}});
const live=require.resolve('../assets/adventures/dark-wizard/campaign.js');require(trial);require.cache[live]=require.cache[trial];
const r21=require.resolve('../assets/enemies/approved-20261121/roster.js'),r29=require.resolve('../assets/enemies/approved-20261129/roster.js');require(r29);require.cache[r21]=require.cache[r29];
const C=require('../game-core'),A=C.Adventure,S=require('../storage'),F=require('../assets/adventures/pip-flies/campaign');
const base=process.env.FLY_URL||'http://127.0.0.1:8894/',out=process.env.FLY_OUTPUT||'/tmp/blitzword-pip-flies';fs.mkdirSync(out,{recursive:true});
const CH9=A.Data.campaigns.find(c=>c.id==='ring-memory').missions;
function seed(xp,ch9done){
 const s=C.migrate(C.fresh()),now=Date.now();s.profile={name:'Artus',gender:'boy',heroClass:'Mage',heroIndex:0,age:7};s.assessment.done=true;s.settings.audio={muted:true};s.settings.soundscape=false;
 for(const m of A.Data.missions)if(!['pip-flies','hidden-garden'].includes(m.campaign)&&(ch9done||m.campaign!=='ring-memory'))A.stats(s,m.id).completedAt=new Date(now).toISOString();
 s.expedition.selectedCampaign=ch9done?'pip-flies':'ring-memory';
 Object.assign(s.dragon,{xp,stage:2,evolutionSeen:2,named:true,namingPromptSeen:true,growthOrigin:{stage:2,xp:45000}});return s;
}
async function page(browser,viewport,state,errors,tag){
 const ctx=await browser.newContext({viewport,reducedMotion:'reduce',hasTouch:true}),tab=await ctx.newPage();
 tab.on('pageerror',e=>errors.push(tag+': '+e.message));
 await tab.route('**/assets/adventures/dark-wizard/campaign.js*',r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync(trial,'utf8')}));
 await tab.route('**/assets/enemies/approved-20261121/roster.js*',r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync(r21,'utf8')+'\n'+fs.readFileSync(r29,'utf8')}));
 await tab.addInitScript(({key,s})=>{if(!sessionStorage.getItem('seeded')){localStorage.setItem(key,JSON.stringify(s));sessionStorage.setItem('seeded','1');}},{key:S.KEY,s:state});
 await tab.goto(base);return {ctx,tab};
}
const load=tab=>tab.evaluate(k=>JSON.parse(localStorage.getItem(k)),S.KEY).then(v=>C.migrate(C.unpackSave(v)));
const store=(tab,s)=>tab.evaluate(({k,v})=>localStorage.setItem(k,JSON.stringify(v)),{k:S.KEY,v:s});
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_EXECUTABLE||'/usr/bin/google-chrome'}),errors=[],checks=[];
try{
 for(const viewport of [{width:1194,height:834},{width:820,height:1180},{width:844,height:390}]){
  const tag=viewport.width+'x'+viewport.height;
  // 1. Far past 70,000 XP, chapter 9 still open: no banner, no flying, the growth panel explains the wait.
  {const {ctx,tab}=await page(browser,viewport,seed(78000,false),errors,tag);
   await tab.locator('#campaignMap.active, #adventureHub.active, .missionHub').first().waitFor().catch(()=>{});
   assert.equal(await tab.locator('#growthStart').count(),0,'no flying banner before chapter 9');
   assert.equal((await load(tab)).dragon.stage,2);
   await tab.locator('.campPip').click();await tab.locator('#growthPanel:not([hidden])').waitFor();
   assert.match(await tab.locator('#growthStepNote').innerText(),/after chapter 9/);assert.match(await tab.locator('#growthChapterGate').innerText(),/78000 XP/);await tab.screenshot({path:out+'/wait-'+tag+'.png'});
   await ctx.close();}
  // 2. Chapter 9 finished: the story opens and makes Pip fly.
  const {ctx,tab}=await page(browser,viewport,seed(76000,true),errors,tag);const wide=()=>tab.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
  await tab.locator('#growthStart').waitFor();await tab.screenshot({path:out+'/hub-'+tag+'.png'});
  assert.match(await tab.locator('.growthBanner').innerText(),/ready to fly/);
  await tab.locator('#growthStart').click();
  assert.match(await tab.locator('#mission').innerText(),/answer four questions/);
  await tab.getByRole('button',{name:'Read the story',exact:true}).click();
  await tab.locator('.storyText').waitFor();await tab.screenshot({path:out+'/reader-'+tag+'.png'});assert.equal(await wide(),false,'reader fits '+tag);
  const dotted=await tab.locator('.storyText .stretchWord').count();
  const s=await load(tab),now=Date.now();
  for(const id of F.campaign.missions.slice(0,4))A.stats(s,id).completedAt=new Date(now).toISOString();
  A.of(s).current=null;assert.equal(C.startMission(s,'fly-wings',now),true);A.beginStory(s,now,1);const st=A.currentStory(s);for(let p=1;p<st.pages.length;p++)A.turnStoryPage(s,p);C.finishStoryReading(s,now);
  for(const q of st.questions.slice(0,3)){A.chooseStory(s,q.answer,q.id);C.checkStory(s,now,q.id);}assert.equal(s.dragon.stage,2);
  await store(tab,s);await tab.reload();await tab.locator('#missionResume').click();
  const q=st.questions[3];await tab.locator('[data-story-choice="'+q.answer+'"]').click();await tab.getByRole('button',{name:'Check my answer'}).click();
  await tab.getByRole('button',{name:'Watch Pip grow'}).click();await tab.locator('#evolution.active').waitFor();
  await tab.locator('#evolutionNext').click();await tab.waitForTimeout(400);
  if(await tab.locator('#evolutionSkip').isVisible())await tab.locator('#evolutionSkip').click();
  await tab.locator('#evolutionLines p').first().waitFor();await tab.screenshot({path:out+'/evolution-'+tag+'.png'});
  assert.deepEqual(await tab.locator('#evolutionLines p').allTextContents(),['My wings are big.','I can help you.']);
  await tab.locator('#evolutionNext').click();await tab.waitForTimeout(400);
  const flown=await load(tab);assert.equal(flown.dragon.stage,3);assert.equal(flown.dragon.xp,76300,'part 5 XP only: parts 1-4 were marked read directly');
  // 3. A replayed quest fight against the wind fish is a sky battle.
  const fight=async(id,lead,sky)=>{const g=await load(tab);g.battle=null;A.of(g).current=null;assert.equal(C.startMission(g,id,Date.now()),true,id);
   await store(tab,g);await tab.reload();await tab.locator('#missionResume').click();
   await tab.getByRole('button',{name:'Let’s go'}).or(tab.getByRole('button',{name:'Start the fight'})).first().click();
   await tab.locator('#encounterLead').waitFor();assert.equal(await tab.locator('#encounterLead').innerText(),lead);
   const start=tab.locator('#encounterStart');if(await start.isVisible().catch(()=>false))await start.click();
   await tab.locator('#battle.flying .riderArt').waitFor();assert.equal(await tab.locator('#battle.skyBattle').count(),sky?1:0);
   assert.equal((await tab.locator('#chapterScenery').getAttribute('data-area'))==='sky',sky);
   await tab.waitForTimeout(300);await tab.screenshot({path:out+'/'+(sky?'sky':'ground')+'-battle-'+tag+'.png'});assert.equal(await wide(),false,id+' fits '+tag);
   return tab.evaluate(()=>{const b=document.querySelector('#battleHeroImg').getBoundingClientRect();return [Math.round(b.left),Math.round(b.top),Math.round(b.right),Math.round(b.bottom)];});};
  const sky=await fight('wf-stairs','Sky fight',true),ground=await fight('wf-room','Next fight',false);
  checks.push({viewport,wait:'after chapter 9',hub:'ready to fly',reader:dotted+' dotted words on page 1',evolution:'stage 3 at 76,300 XP',sky,ground});
  await ctx.close();
 }
 assert.deepEqual(errors,[]);fs.writeFileSync(out+'/checks.json',JSON.stringify({url:base,checks,errors,physicalIPad:'not tested'},null,2));console.log(JSON.stringify(checks));
}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
