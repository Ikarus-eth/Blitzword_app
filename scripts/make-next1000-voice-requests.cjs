// Voice requests for words 1001-2000 (11 December 2026). The parent chose the free story voice (Kokoro af_heart) for them.
// Two requests, because one would pass the voice workflow's time limit:
//   docs/adventures/next1000-words/voice-request.json      every word (plus its listening check and retakes)
//   docs/adventures/next1000-sentences/voice-request.json  every example sentence
// assets/narration/next1000-voice.js makes each clip findable by its plain text, as the word narrator looks clips up.
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),entries=require('../curriculum/next1000-content.json');
const write=(dir,req)=>fs.writeFileSync(path.join(root,'docs/adventures',dir,'voice-request.json'),JSON.stringify(req,null,1)+'\n');
const slug=w=>w.toLowerCase().replace(/[’']/g,'');
write('next1000-words',{version:'next1000-words-20261211-r1',campaign:'next1000',voice:'af_heart',output:'assets/narration/next1000-words',
 say:{},slow:[],retake:true,items:entries.map(e=>({id:'w:'+slug(e.w),text:e.w}))});
write('next1000-sentences',{version:'next1000-sentences-20261211-r1',campaign:'next1000',voice:'af_heart',output:'assets/narration/next1000-sentences',
 say:{},slow:[],items:entries.map(e=>({id:'s:'+slug(e.w),text:e.sentence}))});
console.log(entries.length,'words and',entries.length,'sentences requested');
