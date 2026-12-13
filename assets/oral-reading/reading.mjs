import {loadDraft,saveDraft,clearDraft} from './draft-store.mjs';
import {passages} from './sky-passages.mjs';
import {metadata,analyze,tokenize} from './analysis.mjs';
const $=s=>document.querySelector(s),PENDING='blitzword_oral_pending_v1';
let active=false,pending=null,audioURL=null,lastResult=null,recordedFile=null,recorder=null,stream=null,micTimer=null,micBusy=false,ready=false,autoWanted=false,savedId=null,draftStage='queued',draftWrites=Promise.resolve(),contextBusy=false;
const sky=passages.find(p=>p.id===new URLSearchParams(location.search).get('sky'));
let meaningAnswer=null;
$('#assisted').checked=true;
if(sky){
 document.body.classList.add('skyReading');
 document.querySelector('header').innerHTML='<p class="eyebrow">SKY STARS · DAILY READING</p><h1>Send a star message</h1><p>Read the message to your mountain friends. One recording today is enough. Take your time.</p>';
 $('#title').value=sky.title;$('#title').readOnly=true;$('#passage').value=sky.text;
 document.querySelector('section h2').textContent=sky.title;
 $('#connection').nextElementSibling.textContent='Read the whole message, then tap Stop. About one minute is enough; there is no race.';
 $('#title').hidden=true;document.querySelector('label[for=title]').hidden=true;document.querySelector('label[for=passage]').hidden=true;
 $('#passage').nextElementSibling.textContent='If two minutes is too long, stop and ask a parent to shorten the passage to the part you read.';
 const options=document.createElement('details'),summary=document.createElement('summary');summary.textContent='Parent options · upload, date and notes';options.append(summary);
 const dateRow=document.querySelector('.two'),fileLabel=document.querySelector('label[for=recording]'),fileHint=$('#recording').nextElementSibling,notesLabel=document.querySelector('label[for=notes]');
 options.append(dateRow,fileLabel,$('#recording'),fileHint,notesLabel,$('#notes'));$('#fields').insertBefore(options,$('#analyse'));
 $('#assisted').parentElement.lastChild.textContent='Practice with help (uncheck for an independent read)';$('#reread').parentElement.lastChild.textContent='I have read this before';

 $('#passage').rows=9;$('#analyse').textContent='Retry upload';
 const meaning=$('#meaning');meaning.hidden=false;const prompt=document.createElement('p');prompt.textContent=sky.question;meaning.append(prompt);
 sky.choices.forEach((choice,i)=>{const b=document.createElement('button');b.type='button';b.textContent=choice;b.onclick=()=>{if(meaningAnswer!==null)return;meaningAnswer=i;for(const child of meaning.querySelectorAll('button'))child.disabled=true;const feedback=document.createElement('p');feedback.textContent=i===sky.answer?'That fits the message!':'The message tells us: '+sky.choices[sky.answer]+'.';meaning.append(feedback);void contextChanged();};meaning.append(b);});
 try{$('#reread').checked=!!localStorage.getItem('blitzword_sky_read_'+sky.id);}catch{}
 const recent=document.querySelector('#history').closest('section');recent.hidden=true;$('#setup').hidden=true;
}
function selectAudio(file){recordedFile=file;savedId=null;draftStage='queued';autoWanted=!!file;if(audioURL)URL.revokeObjectURL(audioURL);audioURL=file?URL.createObjectURL(file):null;$('#playback').hidden=!file;$('#keepAudio').hidden=!file;if(file){$('#playback').src=audioURL;$('#keepAudio').href=audioURL;$('#keepAudio').download=file.name;}}
function releaseMic(){clearTimeout(micTimer);stream?.getTracks().forEach(t=>t.stop());stream=null;micBusy=false;$('#record').disabled=false;$('#stop').hidden=true;$('#recording').disabled=false;}
function stopMic(){if(recorder?.state==='recording')recorder.stop();}
$('#record').onclick=async()=>{
 if(micBusy||active||pending)return;
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){$('#micStatus').textContent='Recording is unavailable in this browser. Upload a recording below instead.';return;}
 micBusy=true;$('#record').disabled=true;$('#analyse').disabled=true;$('#recording').disabled=true;$('#playback').pause();
 try{
  stream=await navigator.mediaDevices.getUserMedia({audio:true});
  if(document.hidden){releaseMic();return;}
  const mime=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(t=>MediaRecorder.isTypeSupported(t));
  recorder=new MediaRecorder(stream,mime?{mimeType:mime}:{});const chunks=[];
  recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
  recorder.onerror=()=>{$('#micStatus').textContent='Recording failed. Try again or upload a file.';releaseMic();void refresh();};
  recorder.onstop=()=>{const type=recorder.mimeType||'audio/webm';releaseMic();if(chunks.length){selectAudio(new File(chunks,'star-reading.'+(type.includes('mp4')?'m4a':'webm'),{type}));$('#recording').value='';$('#micStatus').textContent='Recording ready. Saving automatically. You can add help details and answer the question afterwards.';}void queueAudio();};
  if(sky){try{$('#reread').checked=!!localStorage.getItem('blitzword_sky_read_'+sky.id);localStorage.setItem('blitzword_sky_read_'+sky.id,'1');}catch{}}recorder.start();$('#stop').hidden=false;$('#micStatus').textContent='Recording… Read at your own pace. Tap Stop when you finish.';micTimer=setTimeout(stopMic,120000);
 }catch(e){releaseMic();$('#micStatus').textContent='Microphone unavailable. Allow microphone access and try again, or upload a recording below.';void refresh();}
};
$('#stop').onclick=stopMic;
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMic();});
window.addEventListener('pagehide',()=>{stopMic();releaseMic();});
const today=new Date();$('#recordedOn').value=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
function pairing(){let m;try{m=JSON.parse(localStorage.getItem(BlitzProgressSync.KEY)||'null');}catch{}if(!m?.deviceId||!m.token||m.deleting||m.detached)throw new Error('Open this page from the paired game’s Parents screen. Connect progress sharing there first.');if(m.paused)throw new Error('Progress sharing is paused. Resume it in Parents before uploading.');return m;}
async function request(action,body){const m=pairing(),r=await fetch(BlitzProgressSync.ENDPOINT+'/api/devices/'+m.deviceId+'/oral/'+action,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+m.token},body:JSON.stringify(body||{}),credentials:'omit',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(25000)});const data=await r.json();if(!r.ok)throw new Error(data.error||'The progress service is unavailable.');return data;}
function say(text){$('#status').textContent=text;}
function metric(value,label){const div=document.createElement('div');div.className='metric';const strong=document.createElement('strong'),span=document.createElement('span');strong.textContent=value;span.textContent=label;div.append(strong,span);return div;}
function show(result,saved=false){lastResult=result;$('#results').hidden=!!sky;$('#savedStatus').textContent=saved?'Synced with shared progress.':'Not synced yet. Keep this page open or use Retry saving results.';const s=result.summary;$('#metrics').replaceChildren(metric(s.estimatedCorrectWpm,'estimated correct words / min'),metric(s.wordMatchPercent+'%','reference words matched'),metric(s.longPauses,'pauses of 2+ seconds'));$('#flags').replaceChildren();
 const flags=result.alignment.filter(a=>a.type!=='match').map(a=>({label:a.type==='omission'?`Missing: ${a.expected}`:a.type==='insertion'?`Extra word: ${a.heard}`:`${a.expected} → heard “${a.heard}”`,offset:result.words[a.wordIndex]?.offset}));
 result.words.forEach(w=>{if(w.error||w.accuracy!=null&&w.accuracy<60)flags.push({label:`Pronunciation to check: ${w.word}`,offset:w.offset});});result.pauses.forEach(p=>flags.push({label:`${p.seconds.toFixed(1)} sec pause before “${p.before}”`,offset:p.offset}));
 if(!flags.length){const li=document.createElement('li');li.textContent='No flags detected. Listen to confirm; automated recognition can miss mistakes.';$('#flags').append(li);}
 for(const f of flags){const li=document.createElement('li');if(f.offset!=null&&audioURL){const b=document.createElement('button');b.type='button';b.textContent=`${f.offset.toFixed(1)}s · ${f.label}`;b.onclick=()=>{$('#playback').currentTime=Math.max(0,f.offset-.5);void $('#playback').play().catch(()=>say('Tap the audio player to play this section.'));};li.append(b);}else li.textContent=f.label;$('#flags').append(li);}
 $('#download').hidden=false;
}
async function refresh(){try{const data=await request('status');$('#connection').textContent=data.ready?'Connected to shared progress. Azure is ready.':'Connected to shared progress. Azure setup is still needed.';ready=data.ready;$('#analyse').disabled=active||!!pending||micBusy;$('#record').disabled=active||!!pending||micBusy;$('#recording').disabled=active||!!pending||micBusy;$('#connectBox').hidden=!!pairing();if(!data.ready)$('#setup').open=true;const tbody=$('#history tbody');tbody.replaceChildren();for(const r of data.reports){const tr=document.createElement('tr');for(const value of [r.recordedOn+' · '+r.title,r.estimatedCorrectWpm,r.wordMatchPercent+'%',(r.assisted?'Help given':'Unaided')+(r.reread?' · reread':' · first read')]){const td=document.createElement('td');td.textContent=value;tr.append(td);}tbody.append(tr);}$('#history').hidden=!data.reports.length;$('#historyEmpty').textContent=data.reports.length?'':'No synced recordings yet.';}catch(e){ready=false;$('#connection').textContent=e.message;$('#analyse').disabled=active||!!pending||micBusy;$('#record').disabled=active||!!pending||micBusy;$('#recording').disabled=active||!!pending||micBusy;$('#connectBox').hidden=false;}void maybeAuto();}
export function wav16(samples){const buffer=new ArrayBuffer(44+samples.length*2),v=new DataView(buffer);const text=(at,s)=>{for(let i=0;i<s.length;i++)v.setUint8(at+i,s.charCodeAt(i));};text(0,'RIFF');v.setUint32(4,36+samples.length*2,true);text(8,'WAVE');text(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,16000,true);v.setUint32(28,32000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);text(36,'data');v.setUint32(40,samples.length*2,true);samples.forEach((s,i)=>v.setInt16(44+i*2,Math.round(Math.max(-1,Math.min(1,s))*(s<0?32768:32767)),true));return buffer;}
async function prepareAudio(file){if(!file||file.size>20*1024*1024)throw new Error('Choose an audio file smaller than 20 MB.');const context=new (window.AudioContext||window.webkitAudioContext)();try{const original=await file.arrayBuffer();let audio;try{audio=await context.decodeAudioData(original.slice(0));}catch{throw new Error('This browser cannot open that recording. Export it as WAV or MP3 and try again.');}if(audio.duration<1||audio.duration>180)throw new Error('Choose a recording between 1 second and 3 minutes.');const offline=new OfflineAudioContext(1,Math.ceil(audio.duration*16000),16000),source=offline.createBufferSource();source.buffer=audio;source.connect(offline.destination);source.start();const rendered=await offline.startRendering(),wav=wav16(rendered.getChannelData(0));const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',original))).map(x=>x.toString(16).padStart(2,'0')).join('');return {duration:audio.duration,audioHash:hash,file:new File([wav],'reading.wav',{type:'audio/wav'})};}finally{await context.close();}}
function recognize(file,meta,auth){return new Promise((resolve,reject)=>{const sdk=window.SpeechSDK;if(!sdk)throw new Error('Speech tools could not load. Reload this page.');const config=sdk.SpeechConfig.fromAuthorizationToken(auth.token,auth.region);config.speechRecognitionLanguage=meta.locale;config.requestWordLevelTimestamps();const input=sdk.AudioConfig.fromWavFileInput(file),recognizer=new sdk.SpeechRecognizer(config,input);const assessment=new sdk.PronunciationAssessmentConfig(meta.passage,sdk.PronunciationAssessmentGradingSystem.HundredMark,sdk.PronunciationAssessmentGranularity.Word,false);assessment.applyTo(recognizer);const phrases=[];let done=false;const finish=error=>{if(done)return;done=true;clearTimeout(timer);recognizer.stopContinuousRecognitionAsync(()=>recognizer.close(),()=>recognizer.close());input.close();error?reject(error):resolve(phrases);};const timer=setTimeout(()=>finish(new Error('Assessment timed out. No partial result was saved. Keep the recording and try again.')),Math.max(90000,meta.duration*1000+60000));
 recognizer.recognized=(_,e)=>{if(done)return;if(e.result.reason===sdk.ResultReason.RecognizedSpeech){try{const raw=JSON.parse(e.result.properties.getProperty(sdk.PropertyId.SpeechServiceResponse_JsonResult)),best=raw.NBest?.[0];if(!best?.Words?.length)throw new Error();phrases.push({words:best.Words.filter(w=>w.PronunciationAssessment?.ErrorType!=='Omission').map(w=>({word:w.Word,offset:w.Offset/1e7,duration:w.Duration/1e7,accuracy:w.PronunciationAssessment?.AccuracyScore??null,error:w.PronunciationAssessment?.ErrorType||null}))});}catch{finish(new Error('Azure returned incomplete word timings. No result was saved.'));}}};
 recognizer.canceled=(_,e)=>{if(e.reason===sdk.CancellationReason.Error)finish(new Error('Azure assessment failed. Check the connection, region and Speech quota; no partial result was saved.'));};recognizer.sessionStopped=()=>finish();recognizer.startContinuousRecognitionAsync(()=>{},()=>finish(new Error('Azure could not start. Check the Speech resource and try again.')));
 });}
async function savePending(){if(!pending||active)return;const m=pairing();if(pending.deviceId!==m.deviceId)throw new Error('This pending result belongs to a different connection.');active=true;$('#retry').disabled=true;try{const ack=await request('report',{id:pending.meta.id,phrases:pending.phrases});if(!ack.saved||ack.id!==pending.meta.id)throw new Error('The saved result was not confirmed.');show(analyze(pending.meta,pending.phrases),true);savedId=pending.meta.id;localStorage.removeItem(PENDING);pending=null;autoWanted=false;draftStage='saved';await clearDraft();$('#retry').hidden=true;say(sky?'Your message is saved! You can go back to the adventure.':'Saved. This recording is now available with his shared progress for assessment.');}catch(e){say(e.message+' Results are waiting to sync; retry saving without paying for another assessment.');$('#retry').hidden=false;}finally{active=false;$('#retry').disabled=false;await refresh();}}
$('#recording').onchange=()=>{if(pending){$('#recording').value='';say('The previous result is waiting to sync. Retry saving it before choosing another recording.');return;}selectAudio($('#recording').files[0]||null);void queueAudio();};
async function submitReading(){if(savedId){void syncContext();return;}if(active||pending||micBusy||storyBusy)return;autoWanted=false;active=true;$('#fields').disabled=true;try{const m=pairing();if(tokenize($('#passage').value).length>500)throw new Error('Use a passage of at most 500 words.');say('Preparing the recording…');const audio=await prepareAudio(recordedFile||$('#recording').files[0]);const meta=metadata({id:crypto.randomUUID(),title:$('#title').value,passage:$('#passage').value,recordedOn:$('#recordedOn').value,locale:$('#locale').value,...contextValues(),duration:audio.duration,audioHash:audio.audioHash});if(sky){try{localStorage.setItem('blitzword_sky_read_'+sky.id,'1');}catch{}}say('Analysing with Azure. Keep this page open…');draftStage='assessing';try{await persistDraft();}catch{}const auth=await request('token',meta),phrases=await recognize(audio.file,meta,auth);const result=analyze(meta,phrases);pending={deviceId:m.deviceId,meta,phrases};try{localStorage.setItem(PENDING,JSON.stringify(pending));}catch{say('Results could not be queued on this device. Keep this page open and download a backup.');}show(result);$('#retry').hidden=false;}catch(e){say(e.message||'Assessment could not finish. No successful result has been saved.');}finally{active=false;$('#fields').disabled=false;if(pending)await savePending();else await refresh();}}
$('#readingForm').onsubmit=event=>{event.preventDefault();void submitReading();};
$('#retry').onclick=()=>void savePending().catch(e=>say(e.message));$('#download').onclick=()=>{if(!lastResult)return;const url=URL.createObjectURL(new Blob([JSON.stringify(lastResult,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='blitzword-reading-'+lastResult.recordedOn+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
window.addEventListener('online',()=>{if(pending)void savePending().catch(e=>say(e.message));else {autoWanted=!!recordedFile&&!savedId&&draftStage==='queued';void refresh();}});window.addEventListener('beforeunload',event=>{if(active||micBusy||(recordedFile&&!savedId)){event.preventDefault();event.returnValue='';}});
try{const stored=JSON.parse(localStorage.getItem(PENDING)||'null');if(stored&&stored.deviceId===pairing().deviceId){pending=stored;show(analyze(pending.meta,pending.phrases));$('#retry').hidden=false;}}catch{}void restoreDraft();

function contextValues(){return {assisted:$('#assisted').checked,reread:$('#reread').checked,notes:((sky?'Sky Stars '+sky.id+' v1; comprehension: '+(meaningAnswer===null?'not answered':sky.choices[meaningAnswer]+(meaningAnswer===sky.answer?' (correct)':' (incorrect)'))+'. ':'')+($('#helpWords').value?'Parent supplied/prompted words: '+$('#helpWords').value+'. ':'')+$('#notes').value).slice(0,1000)};}
function persistDraft(){if(!recordedFile||savedId)return Promise.resolve();const draft={file:recordedFile,sky:sky?.id||null,stage:draftStage,meaningAnswer,fields:Object.fromEntries(['title','passage','recordedOn','locale','notes','helpWords'].map(id=>[id,$('#'+id).value])),assisted:$('#assisted').checked,reread:$('#reread').checked};draftWrites=draftWrites.catch(()=>{}).then(()=>saveDraft(draft));return draftWrites;}
async function queueAudio(){try{await persistDraft();say('Recording kept on this browser. Uploading automatically when connected…');}catch{say('This browser could not keep a recovery copy. Keep this page open until saved.');}await refresh();}
async function maybeAuto(){if(!autoWanted||!ready||active||pending||micBusy||!recordedFile||tokenize($('#passage').value).length<3)return;await submitReading();}
async function contextChanged(){if(!savedId){if(recordedFile){try{await persistDraft();}catch{}}return;}const update={id:savedId,deviceId:pairing().deviceId,...contextValues()};localStorage.setItem('blitzword_oral_context_pending',JSON.stringify(update));await syncContext();}
async function syncContext(){if(contextBusy||active)return;let update;try{update=JSON.parse(localStorage.getItem('blitzword_oral_context_pending')||'null');if(!update||update.deviceId!==pairing().deviceId)return;contextBusy=true;await request('context',update);if(localStorage.getItem('blitzword_oral_context_pending')===JSON.stringify(update))localStorage.removeItem('blitzword_oral_context_pending');say('Saved automatically. Reading and help details are synced.');}catch(e){say('Reading context is waiting to sync. '+e.message);}finally{contextBusy=false;}if(update&&localStorage.getItem('blitzword_oral_context_pending')&&localStorage.getItem('blitzword_oral_context_pending')!==JSON.stringify(update))void syncContext();}
for(const id of ['assisted','reread','notes','helpWords'])$('#'+id).addEventListener('change',()=>void contextChanged());
$('#passage').addEventListener('change',()=>{if(!savedId){autoWanted=!!recordedFile;void queueAudio();}});
async function restoreDraft(){try{const d=await loadDraft();if(d){if((d.sky||null)!==(sky?.id||null)){say('A previous recording is waiting on another passage. Open that passage before making a new recording.');$('#fields').disabled=true;return;}for(const [id,value] of Object.entries(d.fields))$('#'+id).value=value;$('#assisted').checked=d.assisted;$('#reread').checked=d.reread;meaningAnswer=d.meaningAnswer;selectAudio(d.file);draftStage=d.stage;autoWanted=!pending&&d.stage==='queued';say(autoWanted?'Recovered your recording. Waiting to upload automatically.':'Recovered your recording after an interrupted assessment. Tap Retry upload to try again.');}}catch{}await refresh();if(pending)void savePending().catch(e=>say(e.message));void syncContext();}
const readerSync=BlitzProgressSync.create({storage:localStorage,readState:()=>null,fetch:window.fetch.bind(window),crypto:window.crypto,onStatus:()=>{if(readerSync.status().paired)void refresh();}});
$('#connectReading').onclick=()=>{const code=BlitzProgressSync.pairingCode($('#pairCode').value);if(!code){say('Paste the personal connection link supplied for this browser.');return;}try{readerSync.pair(code);void finishPairing();}catch(e){say(e.message);}};
const fragmentCode=new URLSearchParams(location.hash.slice(1)).get('sync');if(fragmentCode){history.replaceState(null,'',location.pathname+location.search);try{readerSync.pair(fragmentCode);void finishPairing();}catch(e){say(e.message);}}
window.addEventListener('online',()=>void syncContext());

async function finishPairing(){for(let i=0;i<60;i++){if(readerSync.status().paired){await refresh();return;}await new Promise(resolve=>setTimeout(resolve,250));}say(readerSync.status().message||'Connection has not finished. Retry connecting; your recording is kept here.');}

// Story read-alouds (13 December 2026): page recordings made in the game's story reader (story-recorder.js), kept in this
// browser. A parent listens and chooses "Check with Azure"; consecutive pages are joined into pieces that fit the service
// limits (1–180 s, 3–500 words) and each piece is assessed and saved like any other reading sample.
const SR=window.BlitzStoryRecorder;let storyBusy=false,storyURLs=[];
const sayStory=text=>{$('#storyStatus').textContent=text;};
const clock=sec=>Math.floor(sec/60)+':'+String(Math.round(sec%60)).padStart(2,'0');
const localDay=iso=>{const d=new Date(iso);return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);};
const pageRange=clips=>{const a=clips[0].page+1,b=clips.at(-1).page+1;return a===b?'page '+a:'pages '+a+'–'+b;};
const hex=buffer=>Array.from(new Uint8Array(buffer)).map(x=>x.toString(16).padStart(2,'0')).join('');
function brief(result){const s=result.summary;return {wpm:s.estimatedCorrectWpm,match:s.wordMatchPercent,pronunciation:s.pronunciationFlags,pauses:s.longPauses,flags:result.alignment.filter(a=>a.type!=='match').slice(0,12).map(a=>a.type==='omission'?'missing “'+a.expected+'”':a.type==='insertion'?'extra “'+a.heard+'”':'“'+a.expected+'” heard as “'+a.heard+'”')};}
function resultText(a){const s=a.summary,range=a.pages[0]===a.pages[1]?'Page '+(a.pages[0]+1):'Pages '+(a.pages[0]+1)+'–'+(a.pages[1]+1);
  return range+': about '+s.wpm+' correct words a minute, '+s.match+'% of words matched'+(s.flags.length?'. To listen to: '+s.flags.join(', '):'. No word differences found')+(s.pronunciation?'. '+s.pronunciation+' pronunciation '+(s.pronunciation===1?'flag':'flags'):'')+(a.state==='pending'?' (waiting to sync)':'')+'.';}
function storyControls(disabled){for(const b of document.querySelectorAll('#storyList button'))b.disabled=disabled;}
async function renderStories(){
  if(sky||!SR||!window.indexedDB)return;let clips=[];try{clips=await SR.list();}catch{return;}
  storyURLs.forEach(u=>URL.revokeObjectURL(u));storyURLs=[];
  const box=$('#storyList');box.replaceChildren();$('#storyReadings').hidden=!clips.length;if(!clips.length)return;
  const runs=new Map();for(const c of clips){if(!runs.has(c.session))runs.set(c.session,[]);runs.get(c.session).push(c);}
  for(const [session,list] of [...runs].reverse()){
    list.sort((a,b)=>a.page-b.page);const first=list[0],run=document.createElement('div'),h=document.createElement('h3'),info=document.createElement('p');run.className='storyRun';
    h.textContent=first.title;info.className='small';
    info.textContent=new Date(first.startedAt).toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'})+' · '+list.length+(list.length===1?' page':' pages')+' of '+first.pages+' · '+clock(list.reduce((t,c)=>t+c.seconds,0))+(first.replay?' · reread':' · first read');
    run.append(h,info);
    const shown=new Set();for(const c of list){const a=c.assessment;if(!a||shown.has(a.chunkId))continue;shown.add(a.chunkId);const p=document.createElement('p');p.className='storyResult';p.textContent=resultText(a);run.append(p);}
    const pages=document.createElement('details'),summary=document.createElement('summary');summary.textContent='Listen page by page';pages.append(summary);
    for(const c of list){
      const row=document.createElement('div'),label=document.createElement('p'),text=document.createElement('p'),audio=document.createElement('audio'),keep=document.createElement('a'),url=URL.createObjectURL(c.blob);storyURLs.push(url);
      row.className='storyPage';label.textContent='Page '+(c.page+1)+' · '+clock(c.seconds)+(c.capped?' · stopped at 3 minutes':'')+(c.taps.length?' · tapped to hear: '+c.taps.join(', '):'');
      text.className='small';text.textContent=c.text;audio.controls=true;audio.preload='none';audio.src=url;keep.href=url;keep.download=('story-'+localDay(c.startedAt)+'-'+c.missionId+'-page-'+(c.page+1)+(c.mime.includes('mp4')?'.m4a':'.webm')).replace(/[^A-Za-z0-9._-]/g,'-');keep.textContent='Save this recording';
      row.append(label,text,audio,keep);pages.append(row);}
    run.append(pages);
    const actions=document.createElement('div');actions.className='storyActions';
    if(list.some(c=>!c.assessment)){const b=document.createElement('button');b.type='button';b.textContent='Check with Azure';b.onclick=()=>void checkStory(session);actions.append(b);}
    if(list.some(c=>c.assessment?.state==='pending')){const b=document.createElement('button');b.type='button';b.textContent='Retry saving results';b.onclick=()=>void checkStory(session,true);actions.append(b);}
    const del=document.createElement('button');del.type='button';del.className='quiet';del.textContent='Delete from this device';
    del.onclick=async()=>{if(storyBusy||!confirm('Delete these page recordings from this device? Saved results stay in his shared progress.'))return;await SR.removeSession(session);sayStory('Deleted.');await renderStories();};
    actions.append(del);run.append(actions);box.append(run);
  }
  storyControls(storyBusy);
}
async function decodeClips(clips){
  const context=new (window.AudioContext||window.webkitAudioContext)(),out=[];
  try{for(const c of clips){let audio;try{audio=await context.decodeAudioData(await c.blob.arrayBuffer());}catch{continue;}
    const offline=new OfflineAudioContext(1,Math.max(1,Math.ceil(audio.duration*16000)),16000),source=offline.createBufferSource();source.buffer=audio;source.connect(offline.destination);source.start();
    out.push({clip:c,page:c.page,text:c.text,duration:audio.duration,samples:(await offline.startRendering()).getChannelData(0)});}
  }finally{await context.close();}
  return out;
}
async function saveStoryPiece(chunkId){
  const clips=(await SR.list()).filter(c=>c.assessment?.chunkId===chunkId&&c.assessment.state==='pending');if(!clips.length)return;
  const {meta,phrases,pages,summary}=clips[0].assessment,ack=await request('report',{id:meta.id,phrases});
  if(!ack.saved||ack.id!==meta.id)throw new Error('The saved result was not confirmed.');
  for(const c of clips)await SR.put({...c,assessment:{chunkId,state:'saved',reportId:meta.id,pages,summary}});
}
async function checkStory(session,retryOnly=false){
  if(storyBusy||active||micBusy)return;storyBusy=true;storyControls(true);
  try{
    pairing();
    const all=(await SR.list()).filter(c=>c.session===session);
    for(const id of new Set(all.filter(c=>c.assessment?.state==='pending').map(c=>c.assessment.chunkId))){
      try{await saveStoryPiece(id);}catch(e){throw new Error(e.message+' Results are waiting to sync; retrying does not need another Azure check.');}}
    if(retryOnly){sayStory('Saved with his shared progress.');return;}
    const todo=all.filter(c=>!c.assessment).sort((a,b)=>a.page-b.page);if(!todo.length){sayStory('Every page of this reading is checked.');return;}
    sayStory('Preparing the recordings…');
    const {pieces,skipped}=SR.chunks(await decodeClips(todo));if(!pieces.length)throw new Error('These recordings could not be opened, or are too short to check.');
    for(const [n,piece] of pieces.entries()){
      const gap=new Float32Array(Math.round(16000*0.4)),parts=piece.clips.flatMap((c,i)=>i?[gap,c.samples]:[c.samples]),samples=new Float32Array(parts.reduce((t,p)=>t+p.length,0));
      let at=0;for(const p of parts){samples.set(p,at);at+=p.length;}
      const wav=wav16(samples),clips=piece.clips.map(c=>c.clip),first=clips[0],taps=[...new Set(clips.flatMap(c=>c.taps.map(t=>t.toLowerCase())))];
      const meta=metadata({id:crypto.randomUUID(),title:(first.title+' · '+pageRange(clips)).slice(0,100),passage:clips.map(c=>c.text).join('\n'),recordedOn:localDay(first.startedAt),locale:$('#locale').value,duration:samples.length/16000,audioHash:hex(await crypto.subtle.digest('SHA-256',wav)),assisted:taps.length>0,reread:!!first.replay,
        notes:('Story read-aloud in the game: '+first.missionId+', '+pageRange(clips)+' of '+first.pages+'. '+(taps.length?'Words he tapped to hear (counted as help): '+taps.join(', ')+'.':'He tapped no words.')).slice(0,1000)});
      sayStory('Checking '+pageRange(clips)+' with Azure ('+(n+1)+' of '+pieces.length+'). Keep this page open…');
      const auth=await request('token',meta),phrases=await recognize(new File([wav],'story-reading.wav',{type:'audio/wav'}),meta,auth),result=analyze(meta,phrases);
      const assessment={chunkId:meta.id,state:'pending',pages:[first.page,clips.at(-1).page],meta,phrases,summary:brief(result)};
      for(const c of clips)await SR.put({...c,assessment});
      try{await saveStoryPiece(meta.id);}catch(e){throw new Error(e.message+' Results are waiting to sync; retrying does not need another Azure check.');}
    }
    sayStory('Checked and saved with his shared progress.'+(skipped.length?' '+skipped.length+(skipped.length===1?' page was':' pages were')+' too short or too long to check.':''));
  }catch(e){sayStory(e.message||'The check could not finish.');}
  finally{storyBusy=false;await renderStories();void refresh();}
}
void renderStories();
