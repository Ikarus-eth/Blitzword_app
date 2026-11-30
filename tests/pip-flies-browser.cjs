// Pip Learns to Fly in a real browser (30 November 2026): at 68,500 XP the camp shows Pip glowing, a waiting
// quest sends the child to the flying story and is kept, the last right answer makes Pip fly, the next quest
// fight against a flying creature is a sky battle with the rider hovering, and a ground fight keeps its place
// with the rider hovering over his shadow. No page errors or sideways scrolling.
// Run: python3 -m http.server 8894 & FLY_URL=http://127.0.0.1:8894/ PLAYWRIGHT_MODULE=/opt/npm-tools/node_modules/playwright CHROME_EXECUTABLE=/usr/bin/google-chrome node tests/pip-flies-browser.cjs
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const C=require('../game-core'),A=C.Adventure,S=require('../storage'),F=require('../assets/adventures/pip-flies/campaign');
const base=process.env.FLY_URL||'http://127.0.0.1:8894/',out=process.env.FLY_OUTPUT||'/tmp/blitzword-pip-flies';fs.mkdirSync(out,{recursive:true});
const waiting=['wf-stairs','wf-hall','wf-ring','wf-home'];
function seed(){
 const s=C.migrate(C.fresh()),now=Date.now();s.profile={name:'Artus',gender:'boy',heroClass:'Mage',heroIndex:0,age:7};s.assessment.done=true;s.settings.audio={muted:true};s.settings.soundscape=false;
 for(const m of A.Data.missions)if(m.campaign!=='pip-flies'&&!waiting.includes(m.id))A.stats(s,m.id).completedAt=new Date(now).toISOString();
 s.expedition.selectedCampaign='wizard-fall';C.startMission(s,'wf-stairs',now);
 // The quest was already open when Pip reached 68,500 XP.
 Object.assign(s.dragon,{xp:68500,stage:2,evolutionSeen:2,named:true,namingPromptSeen:true,growthOrigin:{stage:2,xp:45000}});return s;
}
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_EXECUTABLE||'/usr/bin/google-chrome'}),errors=[],checks=[];
try{
 for(const viewport of [{width:1194,height:834},{width:820,height:1180},{width:844,height:390}]){
  const tag=viewport.width+'x'+viewport.height,ctx=await browser.newContext({viewport,reducedMotion:'reduce',hasTouch:true}),tab=await ctx.newPage();
  tab.on('pageerror',e=>errors.push(tag+': '+e.message));
  const wide=()=>tab.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
  await tab.addInitScript(({key,s})=>{if(!sessionStorage.getItem('seeded')){localStorage.setItem(key,JSON.stringify(s));sessionStorage.setItem('seeded','1');}},{key:S.KEY,s:seed()});
  await tab.goto(base);
  await tab.locator('#growthStart').waitFor();await tab.screenshot({path:out+'/hub-'+tag+'.png'});
  assert.match(await tab.locator('.growthBanner').innerText(),/ready to fly/);
  await tab.locator('#missionResume').click();await tab.getByText('Pip has 68,500 XP',{exact:false}).waitFor();await tab.screenshot({path:out+'/gate-'+tag+'.png'});
  await tab.locator('#growthStartQuest').click();
  assert.match(await tab.locator('#mission').innerText(),/answer four questions/);
  await tab.getByRole('button',{name:'Read the story',exact:true}).click();
  await tab.locator('.storyText').waitFor();await tab.screenshot({path:out+'/reader-'+tag+'.png'});
  assert.equal(await wide(),false,'reader fits '+tag);
  const dotted=await tab.locator('.storyText .stretchWord').count();
  // Jump to the last question of part 5 with the first four parts read.
  const saved=await tab.evaluate(k=>JSON.parse(localStorage.getItem(k)),S.KEY),s=C.migrate(C.unpackSave(saved)),now=Date.now();
  assert.equal(A.of(s).parked?.missionId,'wf-stairs');
  for(const id of F.campaign.missions.slice(0,4))A.stats(s,id).completedAt=new Date(now).toISOString();s.dragon.xp=69700;
  A.of(s).current=null;assert.equal(C.startMission(s,'fly-wings',now),true);A.beginStory(s,now,1);const st=A.currentStory(s);for(let p=1;p<st.pages.length;p++)A.turnStoryPage(s,p);C.finishStoryReading(s,now);
  for(const q of st.questions.slice(0,3)){A.chooseStory(s,q.answer,q.id);C.checkStory(s,now,q.id);}
  assert.equal(s.dragon.xp,69950);assert.equal(s.dragon.stage,2);
  await tab.evaluate(({k,v})=>localStorage.setItem(k,JSON.stringify(v)),{k:S.KEY,v:s});await tab.reload();await tab.locator('#missionResume').click();
  const q=st.questions[3];await tab.locator('[data-story-choice="'+q.answer+'"]').click();await tab.getByRole('button',{name:'Check my answer'}).click();
  await tab.getByRole('button',{name:'Watch Pip grow'}).click();await tab.locator('#evolution.active').waitFor();
  await tab.locator('#evolutionNext').click();await tab.waitForTimeout(400);
  if(await tab.locator('#evolutionSkip').isVisible())await tab.locator('#evolutionSkip').click();
  await tab.locator('#evolutionLines p').first().waitFor();await tab.screenshot({path:out+'/evolution-'+tag+'.png'});
  assert.deepEqual(await tab.locator('#evolutionLines p').allTextContents(),['My wings are big.','I can help you.']);
  await tab.locator('#evolutionNext').click();
  const back=tab.getByRole('button',{name:/Fly with Pip: back to Jet in the Tower/});await back.waitFor();await tab.screenshot({path:out+'/complete-'+tag+'.png'});
  await back.click();
  await tab.getByRole('button',{name:'Let’s go'}).or(tab.getByRole('button',{name:'Start the fight'})).first().click();
  await tab.locator('#encounterLead').waitFor();assert.equal(await tab.locator('#encounterLead').innerText(),'Sky fight');
  const start=tab.locator('#encounterStart');if(await start.isVisible().catch(()=>false))await start.click();
  await tab.locator('#battle.riding.flying.skyBattle .riderArt').waitFor();await tab.waitForTimeout(300);await tab.screenshot({path:out+'/sky-battle-'+tag+'.png'});
  assert.equal(await tab.locator('#chapterScenery').getAttribute('data-area'),'sky');
  assert.equal(await wide(),false,'sky battle fits '+tag);
  const geometry=await tab.evaluate(()=>{const b=document.querySelector('#battleHeroImg').getBoundingClientRect(),e=document.querySelector('#enemyFace').getBoundingClientRect();return {hero:[b.left,b.top,b.right,b.bottom],enemy:[e.left,e.top,e.right,e.bottom],h:innerHeight,w:innerWidth};});
  assert.ok(geometry.hero[1]>=0&&geometry.hero[2]<=geometry.w,'rider on screen '+JSON.stringify(geometry));
  const after=C.migrate(C.unpackSave(await tab.evaluate(k=>JSON.parse(localStorage.getItem(k)),S.KEY)));
  assert.equal(after.dragon.stage,3);assert.equal(after.dragon.xp,70000);assert.equal(after.expedition.current.missionId,'wf-stairs');
  // A ground fight: a quest fight against a creature that does not fly keeps its place; the rider hovers.
  const g=C.migrate(C.unpackSave(await tab.evaluate(k=>JSON.parse(localStorage.getItem(k)),S.KEY)));g.battle=null;A.of(g).current=null;A.stats(g,'wf-room').completedAt=null;
  assert.equal(C.startMission(g,'wf-room',Date.now()),true);
  await tab.evaluate(({k,v})=>localStorage.setItem(k,JSON.stringify(v)),{k:S.KEY,v:g});await tab.reload();await tab.locator('#missionResume').click();
  await tab.getByRole('button',{name:'Let’s go'}).or(tab.getByRole('button',{name:'Start the fight'})).first().click();
  await tab.locator('#encounterLead').waitFor();assert.equal(await tab.locator('#encounterLead').innerText(),'Next fight');
  if(await start.isVisible().catch(()=>false))await start.click();
  await tab.locator('#battle.flying .riderArt').waitFor();assert.equal(await tab.locator('#battle.skyBattle').count(),0);
  await tab.waitForTimeout(300);await tab.screenshot({path:out+'/ground-battle-'+tag+'.png'});
  assert.notEqual(await tab.locator('#chapterScenery').getAttribute('data-area'),'sky');assert.equal(await wide(),false,'ground battle fits '+tag);
  checks.push({viewport,hub:'ready to fly',gate:'parks quest',reader:dotted+' dotted words on page 1',evolution:'My wings are big.',sky:geometry,ground:'hovering'});
  await ctx.close();
 }
 assert.deepEqual(errors,[]);fs.writeFileSync(out+'/checks.json',JSON.stringify({url:base,checks,errors,physicalIPad:'not tested'},null,2));console.log(JSON.stringify(checks));
}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
