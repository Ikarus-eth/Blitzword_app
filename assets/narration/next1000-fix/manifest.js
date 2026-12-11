(function(root){const voice={
 "version": "next1000-fix-20261211-r1",
 "voice": "Kokoro-82M af_heart (local, free)",
 "campaign": "next1000",
 "clips": {
  "story:next1000:w:youll": {
   "file": "assets/narration/next1000-fix/w-youll-a45c79de.mp3",
   "text": "you'll",
   "sha256": "f91576cb3468b413bec85ce8e105a58b5565c35c835a8cda8b4ad67936b758a1"
  },
  "story:next1000:w:shell": {
   "file": "assets/narration/next1000-fix/w-shell-90cd1fd5.mp3",
   "text": "she'll",
   "sha256": "32fd92736c447dc29e431b945433c6c74301dc731cc994de2f506490df2fb656"
  },
  "story:next1000:w:lone": {
   "file": "assets/narration/next1000-fix/w-lone-c204f789.mp3",
   "text": "lone",
   "sha256": "6179597a2e45aa3666918295b2f1baf559bc37b228463ca83103e5d60e643b5d"
  }
 }
};
if(typeof module==='object'&&module.exports)module.exports=voice;else{root.BlitzStoryVoice=root.BlitzStoryVoice||{clips:{}};Object.assign(root.BlitzStoryVoice.clips,voice.clips);}
})(typeof globalThis!=='undefined'?globalThis:this);
