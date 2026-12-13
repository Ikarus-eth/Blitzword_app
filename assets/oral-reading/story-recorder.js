(function(root,factory){const api=factory(root);if(typeof module==='object'&&module.exports)module.exports=api;else root.BlitzStoryRecorder=api;})(typeof globalThis!=='undefined'?globalThis:this,function(root){
  'use strict';
  // Story read-aloud (13 December 2026). Artus taps "Read aloud" in the story reader; each page he reads becomes one clip,
  // saved with the exact page text in this browser's IndexedDB. Nothing is uploaded here: a parent reviews the clips on the
  // Reading recordings page and chooses when to send them to Azure, in pieces that fit the service limits.
  const DB='blitzword_story_readings',STORE='clips',MAX_CLIPS=150,CAP_MS=178000,MIN_MS=1500,POLL_MS=1000;
  const tokenize=text=>String(text).toLowerCase().replace(/[’‘]/g,"'").match(/[a-z]+(?:'[a-z]+)?|[0-9]+/g)||[];
  const uuid=()=>root.crypto?.randomUUID?root.crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g,()=>(Math.random()*16|0).toString(16));

  // ---- storage -------------------------------------------------------------------------------------------------
  let connection=null;
  function open(){return connection||=new Promise((resolve,reject)=>{const r=root.indexedDB.open(DB,1);r.onupgradeneeded=()=>{const s=r.result.createObjectStore(STORE,{keyPath:'id'});s.createIndex('session','session');};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
  async function op(mode,fn){const db=await open();return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,mode),r=fn(tx.objectStore(STORE));tx.oncomplete=()=>resolve(r?.result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});}
  const list=async()=>((await op('readonly',s=>s.getAll()))||[]).sort((a,b)=>a.startedAt<b.startedAt?-1:a.startedAt>b.startedAt?1:a.page-b.page);
  const put=record=>op('readwrite',s=>s.put(record));
  const remove=id=>op('readwrite',s=>s.delete(id));
  async function removeSession(session){for(const c of await list())if(c.session===session)await remove(c.id);}
  // Keeps the newest clips. Clips already checked by Azure go first, so unchecked readings survive longest.
  async function prune(max=MAX_CLIPS){const all=await list();if(all.length<=max)return 0;const order=[...all].sort((a,b)=>(a.assessment?.state==='saved'?0:1)-(b.assessment?.state==='saved'?0:1)||(a.startedAt<b.startedAt?-1:1));const extra=order.slice(0,all.length-max);for(const c of extra)await remove(c.id);return extra.length;}

  // ---- pieces for Azure ----------------------------------------------------------------------------------------
  // The progress service accepts 1–180 seconds and 3–500 words per assessment. Consecutive pages are joined (with a short
  // silence between them) while the piece stays within maxSeconds and maxWords; a single page may use up to 179 seconds.
  function chunks(clips,{maxSeconds=170,maxWords=500,gap=0.4}={}){
    const out=[],skipped=[];let cur=null;
    for(const c of [...clips].sort((a,b)=>a.page-b.page)){
      const words=tokenize(c.text).length;
      if(!(c.duration>=1&&c.duration<=179)||words<3||words>maxWords){skipped.push(c);cur=null;continue;}
      if(cur&&cur.seconds+gap+c.duration<=maxSeconds&&cur.words+words<=maxWords&&c.page===cur.clips.at(-1).page+1){cur.clips.push(c);cur.seconds+=gap+c.duration;cur.words+=words;}
      else{cur={clips:[c],seconds:c.duration,words};out.push(cur);}
    }
    return {pieces:out,skipped};
  }

  // ---- recording -----------------------------------------------------------------------------------------------
  const state={on:false,starting:false,session:null,stream:null,recorder:null,clip:null,el:null,poll:null,error:null};
  function supported(){return !!(root.navigator?.mediaDevices?.getUserMedia&&root.MediaRecorder&&root.indexedDB);}
  const same=(info,session)=>!!session&&info.missionId===session.missionId&&String(info.storyId)===String(session.storyId);
  function active(info){return state.on&&(!info||same(info,state.session));}
  function audioSession(type){try{if(root.navigator?.audioSession)root.navigator.audioSession.type=type;}catch{}}
  function mimeType(){return ['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(t=>root.MediaRecorder.isTypeSupported?.(t))||'';}

  function endClip(){
    const c=state.clip,recorder=state.recorder;if(!c)return;state.clip=null;state.recorder=null;clearTimeout(c.timer);c.ms=now()-c.started;
    if(recorder&&recorder.state==='recording'){try{recorder.stop();}catch{}}
  }
  function now(){return root.performance?.now?root.performance.now():Date.now();}
  function beginClip(info){
    const session=state.session,mime=mimeType(),parts=[];let recorder;
    try{recorder=new root.MediaRecorder(state.stream,mime?{mimeType:mime}:{});}catch{state.error='recorder';stop();return;}
    const c={page:info.page,text:info.text,started:now(),startedAt:new Date().toISOString(),taps:[],capped:false,ms:0};
    recorder.ondataavailable=e=>{if(e.data?.size)parts.push(e.data);};
    recorder.onstop=()=>{if(c.ms<MIN_MS||!parts.length)return;const type=recorder.mimeType||mime||'audio/webm';
      const record={id:uuid(),session:session.id,missionId:session.missionId,storyId:String(session.storyId),title:session.title,campaign:session.campaign||'',replay:!!session.replay,
        page:c.page,pages:session.pages,text:c.text,startedAt:c.startedAt,seconds:Math.round(c.ms/100)/10,capped:c.capped,taps:c.taps,mime:type,blob:new Blob(parts,{type}),assessment:null};
      api.saving=put(record).then(()=>prune()).catch(()=>{});};
    c.timer=setTimeout(()=>{if(state.clip!==c)return;c.capped=true;endClip();},CAP_MS);
    state.clip=c;state.recorder=recorder;recorder.start();
  }
  // Called on every render of a story page while recording. A new page ends the last page's clip and starts the next one.
  function page(info,el){
    if(!state.on)return false;if(!same(info,state.session)){stop();return false;}
    if(el)state.el=el;
    if(state.clip&&state.clip.page===info.page)return true;
    if(state.clip)endClip();
    if(state.stream)beginClip(info);
    return true;
  }
  async function start(info,el){
    if(state.on||state.starting)return state.on;if(!supported()){state.error='unsupported';return false;}
    state.starting=true;state.error=null;
    try{
      audioSession('play-and-record');
      const stream=await root.navigator.mediaDevices.getUserMedia({audio:true});
      if(root.document?.hidden){stream.getTracks().forEach(t=>t.stop());audioSession('playback');return false;}
      state.stream=stream;state.on=true;
      state.session={id:uuid(),missionId:info.missionId,storyId:String(info.storyId),title:info.title,campaign:info.campaign,pages:info.pages,replay:!!info.replay};
      state.poll=setInterval(()=>{if(state.el&&!state.el.isConnected)stop();},POLL_MS);
      page(info,el);return true;
    }catch{state.error='microphone';audioSession('playback');return false;}
    finally{state.starting=false;}
  }
  function stop(){
    endClip();
    state.stream?.getTracks().forEach(t=>t.stop());
    if(state.on)audioSession('playback');
    clearInterval(state.poll);Object.assign(state,{on:false,session:null,stream:null,poll:null,el:null});
  }
  function tap(word){const w=String(word).replace(/[^A-Za-z’']/g,'');if(state.clip&&w&&state.clip.taps.length<50)state.clip.taps.push(w);}
  function status(){return {on:state.on,page:state.clip?.page??null,error:state.error};}
  if(root.document?.addEventListener){root.document.addEventListener('visibilitychange',()=>{if(root.document.hidden)stop();});root.addEventListener?.('pagehide',stop);}

  const api={supported,active,start,page,stop,tap,status,list,put,remove,removeSession,prune,chunks,tokenize,saving:null,limits:{MAX_CLIPS,CAP_MS,MIN_MS}};
  return api;
});
