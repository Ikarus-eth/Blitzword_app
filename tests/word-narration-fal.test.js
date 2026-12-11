const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const C=require('../content'),N=require('../narration'),A=require('../audio'),P=require('../docs/NARRATION_WORDS_FAL_REQUEST.json');
const G=require('../docs/NARRATION_WORDS_FAL_GENERATION.json');
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
// Words 1001-2000 use the free story voice (parent's choice, 11 December 2026): their Kokoro clips are found by plain text
// through assets/narration/next1000-voice.js, exactly as the game merges them.
function gameClips(){
 const root={BlitzNarration:N,BlitzStoryVoice:{clips:{}}};
 for(const f of ['next1000-words','next1000-sentences','next1000-fix'])Object.assign(root.BlitzStoryVoice.clips,require('../assets/narration/'+f+'/manifest.js').clips);
 const src=fs.readFileSync(path.join(__dirname,'../assets/narration/next1000-voice.js'),'utf8');
 new Function('globalThis',src.replace(/typeof globalThis!=='undefined'\?globalThis:this/,'globalThis'))(root);
 return {...N.clips,...root.BlitzStoryVoice.clips};
}
test('all 2000 curriculum words and their context-sensitive pronunciations have actual recordings',()=>{
 assert.equal(C.words.length,2000);assert.equal(C.words.filter(w=>w.spoken).length,10);
 const clips=gameClips();
 for(const w of C.words)for(const text of new Set([w.w,w.spoken||w.w])){
  const parts=A.recordedParts(text,clips);assert.ok(parts,text);
  for(const part of parts)assert.ok(fs.existsSync(path.join(__dirname,'..',clips[part].file)),text);
 }
 for(const w of C.words.slice(0,1000))assert.ok(A.recordedParts(w.spoken||w.w,N.clips),'first 1,000 keep their own recordings: '+w.w);
 // The parent's redos (11 December) replace the first Kokoro clips. 49 new words (lone among them) already had a
 // recording in the game's own voice, which is kept.
 for(const w of ["you'll","she'll"])assert.match(clips[w].file,/next1000-fix/,w);
 assert.ok(!/next1000/.test(clips.lone.file),'lone keeps its earlier recording');
 assert.deepEqual(N.clips["I'll"],N.clips["i'll"]);
});
test('fal batch is restricted to missing target words and required contexts',()=>{
 assert.equal(P.items.length,675);assert.equal(P.items.filter(s=>s.kind==='target-word').length,669);assert.equal(P.items.filter(s=>s.kind==='pronunciation-context').length,6);
 const texts=new Set(C.words.flatMap(w=>[w.w,w.spoken].filter(Boolean)));
 for(const item of P.items)assert.ok(texts.has(item.key),item.key);
 assert.equal(P.characters,4471);assert.equal(P.items.reduce((n,s)=>n+s.text.length,0),4471);assert.equal(P.maxCharacters,4471);
 assert.equal(G.provider,'fal.ai');assert.equal(G.model,'fal-ai/elevenlabs/tts/multilingual-v2');assert.equal(G.status,'complete');
 assert.equal(G.voice,P.voice);assert.equal(G.newFiles,675);assert.equal(G.retainedEntries,2416);assert.equal(G.runtimeEntries,3092);
});
test('each newly recorded word has a matching receipt and intact MP3',()=>{
 for(const item of P.items){
  const clip=G.clips[item.key],r=G.receipts.find(r=>r.key===item.key);
  assert.deepEqual(N.clips[item.key],item.key==='ate'?N.clips.eight:clip,item.key); // 12 Oct: ate reuses the clear homophone; original receipt stays historical.assert.equal(r.text,item.text);assert.ok(r.requestId,item.key);
  assert.ok(Number.isFinite(clip.duration)&&clip.duration>.2&&clip.duration<20,item.key);
  const bytes=fs.readFileSync(path.join(__dirname,'..',clip.file));assert.equal(hash(bytes),clip.sha256,item.key);assert.equal(r.sha256,clip.sha256);
 }
 const added=new Set([...P.items.map(s=>s.key),...Object.keys(P.aliases),...require('../docs/TEACHING_200_400_AUDIO_REQUEST.json').items.map(i=>i.key),...require('../docs/NARRATION_NOVEMBER_CREATURES_REQUEST.json').items.map(i=>i.key)]);
 const retained=Object.entries(N.clips).filter(([key])=>!added.has(key)).sort(([a],[b])=>a.localeCompare(b));
 assert.equal(retained.length,2416);assert.equal(hash(JSON.stringify(retained)),G.retainedManifestDigest,'every pre-existing clip must remain unchanged');
});
test('unrecorded sentences, personal names and unknown saved choices keep device fallback',()=>{
 assert.equal(A.recordedParts('UnrecordedPersonalName is on the rock.',N.clips),null);
 assert.equal(A.recordedParts('You chose unknownoldsavedchoice. The word is been.',N.clips),null);
 const deferred=C.words.slice(400).filter(w=>!w.spoken&&!N.clips[w.sentence]);assert.ok(deferred.length>500);for(const w of deferred)assert.equal(A.recordedParts(w.sentence,N.clips),null);
 assert.ok(A.recordedParts('You chose us. The word is been.',N.clips));
 assert.ok(A.recordedParts("You chose I'll. The word is been.",N.clips));
 assert.deepEqual(A.recordedParts('Been.',N.clips),['been']);
});
