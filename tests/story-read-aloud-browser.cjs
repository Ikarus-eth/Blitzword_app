// Story read-aloud (13 December 2026) in real Chrome with a fake microphone: two page clips are recorded by the real
// MediaRecorder, listed on the Reading recordings page, joined into one piece, checked with a mocked Azure SDK and saved.
// Run with a static server on port 8769 from the repository root, e.g. `python3 -m http.server 8769`.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const BASE=process.env.BLITZ_BASE||'http://127.0.0.1:8769';
(async()=>{
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined,args:['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--autoplay-policy=no-user-gesture-required']});
const errors=[],page=await browser.newPage({viewport:{width:820,height:1180}});page.on('pageerror',e=>errors.push(e.message));
// The game loads the recorder and offers it.
await page.goto(BASE+'/index.html');await page.waitForFunction(()=>window.BlitzStoryRecorder);
assert.equal(await page.evaluate(()=>BlitzStoryRecorder.supported()),true);
// Record two pages through the real MediaRecorder.
const pages=['Pip looked up at the dark sky. The stars were out.','Jet flew over the hill and landed next to Artus.'];
await page.evaluate(async texts=>{const R=BlitzStoryRecorder,el=document.createElement('div');document.body.append(el);
  const info=p=>({missionId:'mk-storm',storyId:'mid',title:'The Storm',campaign:'moon-key',page:p,pages:4,text:texts[p],replay:false});
  if(!await R.start(info(0),el))throw new Error('microphone did not start');
  await new Promise(r=>setTimeout(r,2200));R.tap('stars,');R.page(info(1),el);await new Promise(r=>setTimeout(r,2200));R.stop();
  for(let i=0;i<40&&(await R.list()).length<2;i++)await new Promise(r=>setTimeout(r,100));},pages);
const clips=await page.evaluate(async()=>(await BlitzStoryRecorder.list()).map(c=>({page:c.page,size:c.blob.size,seconds:c.seconds,taps:c.taps,text:c.text,session:c.session})));
assert.equal(clips.length,2);assert.deepEqual(clips.map(c=>c.page),[0,1]);assert.ok(clips.every(c=>c.size>0&&c.seconds>=1.5));assert.deepEqual(clips[0].taps,['stars']);assert.equal(clips[0].session,clips[1].session);
// Leaving the story (its panel removed) stops the recording within a second.
await page.evaluate(async()=>{const R=BlitzStoryRecorder,el=document.createElement('div');document.body.append(el);await R.start({missionId:'x',storyId:'end',title:'T',page:0,pages:1,text:'a b c'},el);el.remove();await new Promise(r=>setTimeout(r,1300));if(R.active())throw new Error('still recording after the panel left');await R.removeSession((await R.list()).find(c=>c.missionId==='x')?.session);});
// The Reading recordings page lists the reading and checks it.
const seen={};
await page.route('https://blitzword-progress.ikarus-janzenoa.chatgpt.site/**',async r=>{const path=new URL(r.request().url()).pathname;let data={ready:true,reports:[]};
  if(path.endsWith('/token')){seen.meta=r.request().postDataJSON();data={token:'fake',region:'southeastasia'};}
  if(path.endsWith('/report')){seen.report=r.request().postDataJSON();data={saved:true,id:seen.report.id};}
  await r.fulfill({contentType:'application/json',body:JSON.stringify(data)});});
await page.goto(BASE+'/assets/oral-reading/');await page.evaluate(()=>localStorage.setItem('blitzword_progress_sync_v1',JSON.stringify({deviceId:'11111111-1111-1111-1111-111111111111',token:'b'.repeat(64)})));await page.reload();
await page.evaluate(()=>{window.SpeechSDK={SpeechConfig:{fromAuthorizationToken:()=>({requestWordLevelTimestamps(){}})},AudioConfig:{fromWavFileInput:()=>({close(){}})},SpeechRecognizer:class{startContinuousRecognitionAsync(ok){ok();setTimeout(()=>{this.recognized(null,{result:{reason:1,properties:{getProperty:()=>JSON.stringify({NBest:[{Words:['pip','looked','up','at','the','dark','sky'].map((Word,i)=>({Word,Offset:i*.4e7,Duration:.3e7,PronunciationAssessment:{AccuracyScore:90}}))}]})}}});this.sessionStopped();},10);}stopContinuousRecognitionAsync(ok){ok();}close(){}},PronunciationAssessmentConfig:class{applyTo(){}},PronunciationAssessmentGradingSystem:{HundredMark:1},PronunciationAssessmentGranularity:{Word:1},ResultReason:{RecognizedSpeech:1},CancellationReason:{Error:1},PropertyId:{SpeechServiceResponse_JsonResult:1}};});
await page.waitForFunction(()=>!document.querySelector('#storyReadings').hidden);
assert.equal(await page.locator('#storyList .storyRun').count(),1);assert.match(await page.locator('#storyList .storyRun').textContent(),/The Storm.*2 pages of 4/);
await page.locator('#storyList summary').click();assert.equal(await page.locator('#storyList audio').count(),2);
await page.screenshot({path:process.env.SHOT_BEFORE||'/tmp/story-read-aloud-list.png',fullPage:true});
await page.locator('#storyList button',{hasText:'Check with Azure'}).click();
await page.waitForFunction(()=>document.querySelector('#storyStatus').textContent.includes('Checked and saved'),null,{timeout:20000});
assert.equal(seen.meta.passage,pages.join('\n'));assert.match(seen.meta.title,/The Storm · pages 1–2/);assert.equal(seen.meta.assisted,true);assert.match(seen.meta.notes,/tapped to hear.*stars/);
assert.ok(seen.meta.duration>4&&seen.meta.duration<6,'two clips plus the gap');assert.equal(seen.report.id,seen.meta.id);
assert.match(await page.locator('#storyList .storyResult').textContent(),/Pages 1–2: about .* correct words a minute/);
assert.equal(await page.locator('#storyList button',{hasText:'Check with Azure'}).count(),0);
assert.deepEqual(await page.evaluate(async()=>(await BlitzStoryRecorder.list()).map(c=>c.assessment.state)),['saved','saved']);
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
await page.setViewportSize({width:390,height:844});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
await page.screenshot({path:process.env.SHOT_AFTER||'/tmp/story-read-aloud-checked.png',fullPage:true});
assert.deepEqual(errors,[]);await browser.close();
console.log('PASS story read-aloud in Chrome: real MediaRecorder page clips with taps, stop when the story leaves, listing and playback, one joined Azure piece (mocked) saved and marked, phone width.');
})().catch(e=>{console.error(e);process.exit(1);});
