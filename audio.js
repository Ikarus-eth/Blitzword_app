(function(root, factory) {
  if (typeof module === 'object' && module.exports) module.exports=factory();
  else root.BlitzAudio=factory();
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  function rankVoice(voice) {
    if(!/^en(?:-|_)/i.test(voice.lang))return -1000;
    let rank=/Enhanced|Premium|Natural|Neural/i.test(voice.name)?100:0;
    if(/Daniel|Oliver|Arthur|Alex|Aaron|Tom/i.test(voice.name))rank+=40;
    if(/Samantha|Karen|Moira|Serena/i.test(voice.name))rank+=25;
    if(/^en-GB/i.test(voice.lang))rank+=8;
    if(voice.localService)rank+=3;
    if(/compact|espeak/i.test(voice.name))rank-=20;
    return rank;
  }
  function chooseVoice(voices,preferred) {
    const english=voices.filter(v=>rankVoice(v)>-1000);
    return english.find(v=>v.voiceURI===preferred)||english.sort((a,b)=>rankVoice(b)-rankVoice(a))[0]||null;
  }
  // Reuse whole clauses where available, otherwise join a spoken label and word.
  // Never splice letters or phonemes. An unknown saved choice stays local.
  function recordedParts(text,clips) {
    if(clips[text])return [text];
    // Tap-to-hear labels can include capitals and trailing punctuation. Only
    // normalize single words, never arbitrary sentences or personalized text.
    const token=/^([A-Za-z]+(?:['’\-][A-Za-z]+)*|[0-9]+)[.,!?;:]?$/.exec(text);
    if(token){
      const key=token[1].replace(/’/g,"'");
      if(clips[key])return [key];
      if(clips[key.toLowerCase()])return [key.toLowerCase()];
    }
    const practice='Practice turn. You keep your heart.';
    if(text.startsWith(practice+' ')&&clips[practice]){
      const rest=recordedParts(text.slice(practice.length+1),clips);
      if(rest)return [practice,...rest];
    }
    // Legacy distractors can intentionally put an apostrophe in the wrong place.
    const match=/^(Practice turn\. You keep your heart\. )?You chose ([A-Za-z0-9'’\-]+)\. The word is ([A-Za-z0-9'’\-]+)\.$/.exec(text);
    if(match){
      const chosen='You chose '+match[2]+'.',target='The word is '+match[3]+'.';
      const chosenWord=clips[chosen]?[chosen]:recordedParts(match[2],clips);
      const targetWord=clips[target]?[target]:recordedParts(match[3],clips);
      if(!chosenWord||!targetWord)return null;
      const parts=[...(match[1]?['Practice turn. You keep your heart.']:[]),
        ...(clips[chosen]?chosenWord:['You chose.',...chosenWord]),
        ...(clips[target]?targetWord:['The word is.',...targetWord])];
      return parts.every(part=>clips[part])?parts:null;
    }
    const first='Reading check complete. Now your first chapter begins.';
    if(text.startsWith(first+' ')){
      const intro=text.slice(first.length+1);
      if(clips[first]&&clips[intro])return [first,intro];
    }
    for(const suffix of [' is ready. Let’s play.',' stopped the hit.']){
      if(!text.endsWith(suffix))continue;
      const name=text.slice(0,-suffix.length),tail=suffix.trim();
      if(clips[name]&&clips[tail])return [name,tail];
    }
    const ordering='Tap the actions in the right order.';
    if(text.endsWith(' '+ordering)){
      const story=text.slice(0,-ordering.length-1);
      if(clips[story]&&clips[ordering])return [story,ordering];
    }
    return null;
  }
  // Completion and word timing stay independent of the question/animation timer.
  function narrator({synth,Utterance,AudioContext,fetchAudio,clips={},schedule=setTimeout,unschedule=clearTimeout}) {
    let generation=0,watchdog=null,boundaryTimer=null,context=null,source=null,output=null,volume=1,stale=false;
    const buffers=new Map();
    // iPad (4 December 2026): after the screen locks or the app goes to the background, iOS can leave a
    // long-lived AudioContext interrupted, closed or silent while it still reports 'running', so tapped words
    // stop sounding until the page is reloaded. A context used before the app was hidden is replaced by a
    // fresh one inside the next tap; its decoded clips are dropped with it and load again from the cache.
    function dropContext(){
      stopRecording();const old=context;context=null;output=null;buffers.clear();
      if(old){try{old.close?.()?.catch?.(()=>{});}catch{}}
    }
    function retire(){stale=true;}
    function unlock(){
      if(!AudioContext||!fetchAudio)return;
      if(context&&(stale||context.state==='closed'||context.state==='interrupted'))dropContext();
      stale=false;
      try{context=context||new AudioContext();if(!output&&context.createGain){output=context.createGain();output.gain.value=volume;output.connect(context.destination);}context.resume()?.catch(()=>{});}catch{}
    }
    function stopRecording(){unschedule(boundaryTimer);boundaryTimer=null;if(source){source.onended=null;try{source.stop();}catch{}source.disconnect();source=null;}}
    function cancel(){generation++;unschedule(watchdog);watchdog=null;stopRecording();if(synth)synth.cancel();}
    function speak(text,{preferred='',onEnd=()=>{},onBoundary=()=>{},clip=null}={}) {
      cancel();const token=generation;let finished=false;
      // Single-word ate uses its clear homophone; sentence spelling/boundaries stay intact.
      // The gate helper preserves character positions for local sentence speech.
      const fallbackText=/^ate[.,!?;:]?$/i.test(text)?text.replace(/ate/i,'eight'):text.replace(/\bgate\b/gi,word=>word[0]==='G'?'Gait':'gait');
      const current=()=>!finished&&token===generation;
      const finish=()=>{if(!current())return;finished=true;unschedule(watchdog);watchdog=null;stopRecording();onEnd();};
      if(volume===0){finish();return;}
      let fallbackStarted=false;
      function fallback(){
        if(!current()||fallbackStarted)return;fallbackStarted=true;unschedule(watchdog);stopRecording();
        if(!synth||!Utterance){finish();return;}
        const utterance=new Utterance(fallbackText),voice=chooseVoice(synth.getVoices(),preferred);
        if(voice)utterance.voice=voice;
        utterance.volume=volume;utterance.lang=voice?.lang||'en-GB';utterance.rate=.92;utterance.pitch=1;
        utterance.onend=finish;utterance.onerror=finish;
        utterance.onboundary=e=>{if(current())onBoundary(e);};
        watchdog=schedule(()=>{if(current())synth.cancel();finish();},Math.max(2200,text.split(/\s+/).length*800+1400));
        try{synth.resume();synth.speak(utterance);}catch{finish();}
      }
      // A story reader can name its own recording (8 November 2026); the text stays the fallback.
      const parts=clip&&clips[clip]?[clip]:recordedParts(text,clips);
      if(!parts||!AudioContext||!fetchAudio){fallback();return;}
      unlock();if(!context){fallback();return;}
      // Download every clause before starting, so failure speaks the whole correction once.
      watchdog=schedule(fallback,4500);
      const audio=context;
      function load(clip){
        if(!buffers.has(clip.file)){
          const loading=Promise.resolve().then(()=>fetchAudio(clip.file)).then(response=>{
            if(!response.ok)throw new Error('Narration unavailable');return response.arrayBuffer();
          }).then(bytes=>audio.decodeAudioData(bytes)).catch(error=>{if(buffers.get(clip.file)===loading)buffers.delete(clip.file);throw error;});
          buffers.set(clip.file,loading);
          // Batch MP3s decode to larger buffers; bound memory during long iPad sessions.
          while(buffers.size>16)buffers.delete(buffers.keys().next().value);
        }
        const loading=buffers.get(clip.file);buffers.delete(clip.file);buffers.set(clip.file,loading);
        return loading;
      }
      Promise.all(parts.map(part=>load(clips[part]))).then(decoded=>{
        if(!current()||fallbackStarted)return;
        if(audio!==context){fallback();return;}
        // resume() from the tap is asynchronous on iOS: clips already in memory decode before it has finished,
        // so wait briefly for it instead of dropping straight to the speech-synthesis backup.
        if(audio.state!=='running'){
          let waited=false;const proceed=()=>{if(waited)return;waited=true;if(!current()||fallbackStarted)return;if(audio!==context||audio.state!=='running'){fallback();return;}play(decoded);};
          schedule(proceed,900);Promise.resolve().then(()=>audio.resume?.()).then(proceed,proceed);return;
        }
        play(decoded);
      }).catch(fallback);
      function play(decoded){
        // Validate the entire sequence before speaking; a broken later segment
        // must use one complete fallback, never leave a half-spoken correction.
        if(parts.some((part,i)=>{
          const clip=clips[part],offset=clip.offset||0,duration=clip.offset===undefined?decoded[i].duration:clip.duration;
          return !Number.isFinite(offset)||offset<0||!Number.isFinite(duration)||duration<=0||offset+duration>decoded[i].duration+.05;
        })){fallback();return;}
        unschedule(watchdog);
        let partIndex=0,charOffset=0;
        function playPart(){
          if(!current())return;
          if(partIndex===parts.length){finish();return;}
          const part=parts[partIndex],clip=clips[part],buffer=decoded[partIndex];
          const offset=clip.offset||0,duration=clip.offset===undefined?buffer.duration:clip.duration;
          if(!Number.isFinite(offset)||offset<0||!Number.isFinite(duration)||duration<=0||offset+duration>buffer.duration+.05){finish();return;}
          const startedAt=context.currentTime;let lastIndex=-1,ended=false;
          const elapsed=()=>Math.max(0,context.currentTime-startedAt);
          function boundary(){
            if(!current()||ended)return;
            const time=elapsed(),word=context.state==='running'?(clip.words||[]).find(w=>time>=w.start&&time<w.end):null;
            const index=word?word.charIndex+charOffset:-1;
            if(index!==lastIndex){lastIndex=index;onBoundary({name:'word',charIndex:index,charLength:word?.charLength||0,elapsedTime:time});}
            if(current()&&!ended)boundaryTimer=schedule(boundary,25);
          }
          function next(){
            if(!current()||ended)return;ended=true;unschedule(watchdog);stopRecording();
            if(lastIndex!==-1)onBoundary({name:'word',charIndex:-1,charLength:0});
            charOffset+=part.length+1;partIndex++;playPart();
          }
          function completionWatch(){
            if(!current()||ended)return;
            // A suspended audio clock must not advance the lesson or the highlight.
            if(context.state!=='running'||elapsed()<duration){watchdog=schedule(completionWatch,500);return;}
            next();
          }
          source=context.createBufferSource();source.buffer=buffer;source.connect(output||context.destination);source.onended=next;
          watchdog=schedule(completionWatch,Math.ceil(duration*1000)+1500);
          source.start(0,offset,duration);
          if(clip.words?.length)boundary();
        }
        playPart();
      }
    }
    return {speak,cancel,unlock,retire,configure(options={}){if(typeof options.volume==='number'&&Number.isFinite(options.volume))volume=Math.max(0,Math.min(1,options.volume));if(output)output.gain.value=volume;}};
  }
  return {chooseVoice,rankVoice,narrator,recordedParts};
});
