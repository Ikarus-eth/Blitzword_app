// Words 1001-2000 (11 December 2026): the parent chose the free story voice (Kokoro af_heart) for them. Their clips are recorded
// by the story-voice workflow under keys like story:next1000:w:left. The word narrator looks clips up by the plain text
// ("left", or a whole example sentence), so this adds those keys. A recording that already exists is never replaced.
(function(root){
  const voice=root.BlitzStoryVoice;if(!voice||!voice.clips)return;
  const recorded=(root.BlitzNarration&&root.BlitzNarration.clips)||{};
  for(const [key,clip] of Object.entries(voice.clips)){
    if(!/^story:next1000:[ws]:/.test(key)||!clip||!clip.text)continue;
    if(!recorded[clip.text]&&!voice.clips[clip.text])voice.clips[clip.text]=clip;
  }
})(typeof globalThis!=='undefined'?globalThis:this);
