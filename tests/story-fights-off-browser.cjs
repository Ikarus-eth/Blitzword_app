// Word fights off (4 December 2026) in a real browser: the story-quest intro, a page with gold new words, and a question
// whose answer words are tappable fit at iPad and phone sizes without sideways scrolling; screenshots go to the output folder.
// Run: python3 -m http.server 8893 & TOWER_URL=http://127.0.0.1:8893/ PLAYWRIGHT_MODULE=/opt/npm-tools/node_modules/playwright CHROME_EXECUTABLE=/usr/bin/google-chrome node tests/story-fights-off-browser.cjs
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const C=require('../game-core'),A=C.Adventure,S=require('../storage'),M=require('../assets/adventures/dark-wizard/campaign');
const base=process.env.TOWER_URL||'http://127.0.0.1:8893/',out=process.env.TOWER_OUTPUT||'/tmp/blitzword-fights-off';fs.mkdirSync(out,{recursive:true});
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_EXECUTABLE||'/usr/bin/google-chrome'}),errors=[];
try{
 const m=M.missions.find(x=>x.id==='hr-door');
 for(const viewport of [{width:1180,height:820},{width:820,height:1180},{width:390,height:844}]){
  const s=C.migrate(C.fresh()),now=Date.now();s.profile={name:'Reader',gender:'boy',heroClass:'Mage',age:7};s.assessment.done=true;s.settings.audio={muted:true};s.settings.soundscape=false;Object.assign(s.dragon,{xp:71000,stage:3,evolutionSeen:3,name:'Pip',named:true,namingPromptSeen:true,growthOrigin:{stage:3,xp:70000}});
  for(const x of A.Data.missions)if(x.campaign!=='hidden-garden')A.stats(s,x.id).completedAt=new Date(now).toISOString();
  s.expedition.selectedCampaign='hidden-garden';C.startMission(s,'hr-door',now);
  const ctx=await browser.newContext({viewport,reducedMotion:'reduce'}),tab=await ctx.newPage();tab.on('pageerror',e=>errors.push(e.message));
  await tab.addInitScript(({key,s})=>{if(!sessionStorage.getItem('seeded')){localStorage.setItem(key,JSON.stringify(s));sessionStorage.setItem('seeded','1');}},{key:S.KEY,s});await tab.goto(base);await tab.locator('#missionResume').click();
  const name=viewport.width+'x'+viewport.height,wide=()=>tab.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
  await tab.getByText('No fights.').waitFor();assert.equal(await tab.locator('.storyPreviewWord.newWord').count(),8);assert.equal(await wide(),false,name+' intro');
  await tab.screenshot({path:out+'/intro-'+name+'.png',fullPage:true});
  await tab.getByRole('button',{name:'Read the story'}).click();await tab.locator('.storyText').waitFor();
  assert.equal(await wide(),false,name+' page');await tab.screenshot({path:out+'/page-'+name+'.png',fullPage:true});
  // Jump to the questions of the first story: all pages read.
  const t=await tab.evaluate(k=>JSON.parse(localStorage.getItem(k)),S.KEY),r=t.expedition.current.read;r.reached=m.mid.pages.length-1;r.page=r.reached;
  await ctx.close();const ctx2=await browser.newContext({viewport,reducedMotion:'reduce'}),tab2=await ctx2.newPage();tab2.on('pageerror',e=>errors.push(e.message));
  const u=C.migrate(t);A.finishReading(u,Date.now());await tab2.addInitScript(({key,s})=>localStorage.setItem(key,JSON.stringify(s)),{key:S.KEY,s:u});await tab2.goto(base);await tab2.locator('#missionResume').click();
  await tab2.locator('.storyAnswers .storyAnswer').first().waitFor();assert.equal(await tab2.locator('.storyAnswers .storyAnswer').count(),3);
  assert.ok(await tab2.locator('.storyAnswerText .storyWord').count()>6);assert.equal(await tab2.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,name+' quiz');
  await tab2.locator('.storyAnswerText .storyWord').first().click();await tab2.locator('.storyWordCard').waitFor();await tab2.screenshot({path:out+'/word-'+name+'.png'});
  await tab2.locator('.questDialogButton').click();await tab2.locator('[data-story-choice]').nth(1).click();await tab2.screenshot({path:out+'/quiz-'+name+'.png',fullPage:true});
  assert.equal(await tab2.locator('.storyAnswer.selected').count(),1);await ctx2.close();
 }
 assert.deepEqual(errors,[]);console.log('PASS fights-off intro, gold words and tappable answers fit at three sizes; screenshots in '+out);
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1);});
