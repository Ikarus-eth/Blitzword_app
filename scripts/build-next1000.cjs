// Offline, deterministic compiler for words 1001-2000 (10 December 2026). Same distractor rules as build-next800.cjs.
// Input: curriculum/NEXT1000_READING.json (the triangulated list) and curriculum/next1000-sentences.txt (authored sentences).
// Output: curriculum/next1000-content.json and a NEXT1000 block in content.js. No network, no paid generation.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..');
// Compile against the content without an older NEXT1000 block, so reruns are identical. The stripped copy is read from a
// temporary file: content.js itself is never half-written, because tests run in parallel and read it (11 December 2026).
// NEXT1000_CHECK=1 compares the result with the files and writes nothing.
const CHECK=process.env.NEXT1000_CHECK==='1';
const contentPath=path.join(root,'content.js'),current=fs.readFileSync(contentPath,'utf8');
let content=current.replace(/  \/\/ BEGIN NEXT1000[\s\S]*?  \/\/ END NEXT1000\n/,'');
const strippedPath=path.join(root,'.content-next1000-'+process.pid+'.tmp.js');   // beside content.js for its relative requires
fs.writeFileSync(strippedPath,content);
const C=require(strippedPath),Core=require('../game-core');fs.unlinkSync(strippedPath);
const list=require('../curriculum/NEXT1000_READING.json').words;
const lessons=new Map(fs.readFileSync(path.join(root,'curriculum/next1000-sentences.txt'),'utf8').trim().split('\n').map(line=>line.split('|')));
const display=w=>({"i'd":"I'd",christmas:'Christmas',easter:'Easter'})[w]||w;
const all=new Set([...C.words.map(x=>x.w),...list.map(x=>display(x.word))].map(x=>x.toLowerCase()));
// The real-word spellings the distractor search may prefer. Built once from SUBTLEX-US (curriculum/next1000/sources),
// then only the spellings actually used are checked in, so regeneration is portable.
const lexiconPath=path.join(root,'curriculum/next1000-real-options.json');
const subtlex=path.join(root,'curriculum/next1000/sources/subtlex_us.csv');
const dictionary=new Set(fs.existsSync(lexiconPath)?JSON.parse(fs.readFileSync(lexiconPath,'utf8')):
 fs.readFileSync(subtlex,'utf8').split('\n').slice(1).map(l=>l.split(',')[0].toLowerCase()).filter(w=>/^[a-z']+$/.test(w)));
for(const w of all)dictionary.add(w);
const blocked=new Set(fs.readFileSync(path.join(root,'tests/choices.test.js'),'utf8').match(/const BLOCKED=new Set\(`([\s\S]*?)`\.split/)[1].split(/\s+/));
const vowel='aeiou',consonant='bcdfghjklmnprstvwz';
const starts=new Set('bl br ch cl cr dr dw fl fr gl gr kn ph pl pr qu sc sch scr sh shr sk sl sm sn sp spl spr sq squ st str sw th thr tr tw wh wr'.split(' '));
const safe=w=>{const low=w.toLowerCase(),cluster=low.match(/^[^aeiouy']+/)?.[0]||'';return /^[a-zA-Z']+$/.test(w)&&/[aeiouy]/i.test(w)&&!blocked.has(low)&&(cluster.length<2||starts.has(cluster));};
const replace=(w,i,c)=>w.slice(0,i)+c+w.slice(i+1);
function alternatives(w,i){const c=w[i].toLowerCase();return ((vowel.includes(c)||c==='y')?vowel:consonant).split('').filter(x=>x!==c).map(x=>c!==w[i]?x.toUpperCase():x);}
function options(w){
 if(w==='why')return {d:['why','whey','thy','they'],pool:['whey','thy','they','shy','shey'],madeUp:['shey']};
 const positions=[...w].flatMap((c,i)=>/[a-z]/i.test(c)?[i]:[]),interior=positions.filter(i=>i>0&&i<w.length-1);
 const pairs=[];
 for(const i of interior)for(const j of positions.filter(j=>j!==i))pairs.push([i,j]);
 if(!pairs.length)pairs.push([w.length-1,0]);
 let best=null;
 const offer=pool=>{
  if(pool.length!==5||new Set([w,...pool]).size!==6||!pool.every(safe))return;
  const score=pool.filter(x=>dictionary.has(x.toLowerCase())).length;
  if(best&&score<=best.score)return;
  const item={w,pool},sets=Core.choiceSets(item);
  if(sets.length<2||pool.some(x=>!sets.some(s=>s.set.includes(x))))return;
  if(sets.some(s=>s.guess>1/3+1e-9))return;
  const d=sets.map(s=>[w,...s.set]).find(d=>d.some(x=>x!==w&&x.length===w.length));
  if(!d)return;
  // Prefer words over invented strings, but never weaken the fairness checks.
  if(!best||score>best.score)best={pool,d,score};
 };
 // Two independent letter contrasts make rectangles rather than an obvious
 // correct-word centre surrounded by three one-letter errors.
 for(const [i,j] of pairs.sort((a,b)=>a.reduce((n,i)=>n+(!vowel.includes(w[i])),0)-b.reduce((n,i)=>n+(!vowel.includes(w[i])),0)).slice(0,24)){
  for(const x of alternatives(w,i)){
   const ys=alternatives(w,j).slice(0,5);
   for(let a=0;a<ys.length;a++)for(let b=a+1;b<ys.length;b++){
    const wx=replace(w,i,x),y=replace(w,j,ys[a]),z=replace(w,j,ys[b]);
    offer([wx,y,replace(wx,j,ys[a]),z,replace(wx,j,ys[b])]);
   }
  }
 }
 // Insertion plus substitution covers short words while retaining an option
 // with BOTH the target's first and last letters.
 if(!best){
  const i=w.length-1;
  for(const x of alternatives(w,i))for(const y of 'rlnaei')for(const z of 'rlnaei'){
   if(y===z)continue;
   const wx=replace(w,i,x),insert=(s,c)=>s.slice(0,1)+c+s.slice(1);
   offer([wx,insert(w,y),insert(wx,y),insert(w,z),insert(wx,z)]);
  }
 }
 if(!best){for(const x of alternatives(w,0))for(const y of alternatives(w,0)){if(x===y)continue;const a=replace(w,0,x),b=replace(w,0,y),tail=w.at(-1);offer([w+tail,a,a+tail,b,b+tail]);}}
 assert(best,'No fair pool: '+w);
 return {d:best.d,pool:best.pool,madeUp:best.pool.filter(x=>!dictionary.has(x.toLowerCase()))};
}
for(const c of ['chr','sch','thr','spr','str','scr','squ','phr'])starts.add(c);   // clusters words 1001-2000 begin with
const contractions={"you'll":'you will',"I'd":'I would',"wouldn't":'would not',"o'clock":'of the clock',"he'll":'he will',"they'll":'they will',"she'll":'she will',"who's":'who is',"it'll":'it will',"what's":'what is',"where's":'where is',"you'd":'you would'};
const special={heart:'The ea in heart sounds like ar.',lady:'Lady ends with y, which sounds like ee.',clothes:'The e at the end is silent: clothes.',straight:'The gh is silent: straight.',
 sight:'igh sounds like the i in kite.',minute:'Minute: say min-it.',hour:'The h is silent. Hour sounds like our.',busy:'Busy sounds like bizzy.',south:'ou sounds like ow.',
 library:'Three parts: li-brar-y.',though:'The gh is silent.',edge:'dge sounds like j.',answered:'The w is silent: answer, answered.',medicine:'Three parts: med-i-cine.',
 colour:'Colour has ou in the middle.',language:'gu sounds like gw: lan-gwage.',ear:'Ear, like hear and near.',actually:'Four parts: ac-tu-al-ly.',weight:'eigh sounds like ay, as in eight.',
 science:'The c after s is silent: sci-ence.',daughter:'The gh is silent.',beauty:'eau sounds like you: beau-ty.',calendar:'Three parts: cal-en-dar.',century:'c sounds like s here.',
 temperature:'Four parts: tem-per-a-ture.',husband:'Two parts: hus-band.',height:'eigh sounds like the i in kite here.',knee:'The k is silent.',knock:'The k is silent.',knowing:'The k is silent, as in know.',
 knowledge:'The k is silent, as in know.',scissors:'The c is silent: sis-sors.',sauce:'au sounds like or.',tongue:'The ue at the end is silent.',stomach:'ch sounds like k.',
 Christmas:'Christmas starts with a capital letter. The t is silent.',Easter:'Easter starts with a capital letter.',guard:'The u is silent.',guide:'The u is silent.',bow:'Here bow is a ribbon tied in a loop; it rhymes with go.',
 row:'Here row means a line; it rhymes with go.',tears:'Here tears come from your eyes; it rhymes with ears.',whistle:'The t is silent.',castle:'The t is silent.',comb:'The b is silent.',
 thumb:'The b is silent.',climbing:'The b is silent, as in climb.',dead:'ea sounds like e in bed.',breath:'Breath has ea, like head.',breathe:'Breathe ends with e and sounds like ee.',
 enormous:'Three parts: e-nor-mous.',experiment:'Four parts: ex-per-i-ment.',information:'Four parts: in-for-ma-tion.',dictionary:'Four parts: dic-tion-ar-y.',
 octopus:'Three parts: oc-to-pus.',ambulance:'Three parts: am-bu-lance.',conversation:'Four parts: con-ver-sa-tion.'};
function teaching(item){
 const w=display(item.word);
 if(special[w])return {symbol:null,tip:special[w],pattern:'tricky spelling or meaning'};
 if(contractions[w])return {tip:w+' means '+contractions[w]+'. The apostrophe takes the place of missing letters.',family:contractions[w],pattern:'contraction'};
 const base=item.base&&item.base[0];
 if(base){const changed=!w.toLowerCase().startsWith(base.slice(0,Math.max(2,base.length-1)));
  return {tip:'Word family: '+base+' → '+w+'. '+(changed?'Notice how the spelling changes.':'Read the whole word, including its ending.'),family:base,pattern:changed?'changed word form':'word ending'};}
 const spelling=['igh','ee','oo','sh','ch','th','ng','ai','ay','oa','ow','ou','ar','or','er','ir','ur','ea'].find(p=>w.toLowerCase().includes(p));
 return {tip:spelling?'Look carefully at “'+spelling+'” in '+w+'. Listen, then read the whole sentence.':'Look at every letter in '+w+'. Listen, say the word, then read the sentence.',pattern:spelling?'letter group '+spelling:'whole word'};
}
const POS={Verb:'Actions and word families',Noun:'Things, people and places',Adjective:'Describing words',Adverb:'How, when and where'};
assert.equal(list.length,1000);assert.equal(lessons.size,1000);
const entries=list.map((r,i)=>{
 const w=display(r.word),sentence=lessons.get(r.word);assert(sentence,w);
 assert(new RegExp('(^|[^a-z\'])'+w.replace(/'/g,"['’]")+'($|[^a-z\'])','i').test(sentence),w);
 const entry={w,...options(w),sentence,expansion:true,sourceId:'next1000-'+String(i+1).padStart(4,'0'),batch:9+Math.floor(i/100),
  group:r.kind==='contraction'?'Sentence building and common verbs':POS[r.pos]||'Sentence building and common verbs',teaching:teaching(r)};
 // Words with more than one spoken reading are spoken in their sentence.
 if(['bow','row','tears','minute','live','wound','close','lead','present','read'].includes(w))entry.spoken=sentence;
 return entry;
});
const usedReal=[...new Set(entries.flatMap(x=>x.pool.filter(w=>!x.madeUp.includes(w))).map(w=>w.toLowerCase()))].sort();
const jsonPath=path.join(root,'curriculum/next1000-content.json'),json=JSON.stringify(entries,null,2)+'\n';
if(!CHECK&&!fs.existsSync(lexiconPath))fs.writeFileSync(lexiconPath,JSON.stringify(usedReal,null,2)+'\n');
if(!CHECK)fs.writeFileSync(jsonPath,json);
const block='  // BEGIN NEXT1000 — words 1001-2000, compiled offline by scripts/build-next1000.cjs.\n  words.push(...'+JSON.stringify(entries)+');\n  {const allWords=new Set(words.map(item=>item.w.toLowerCase()));for(const item of words)if(!item.sourceId||!item.sourceId.startsWith(\'next1000-\'))item.madeUp=item.madeUp.filter(w=>!allWords.has(w.toLowerCase()));}\n  // END NEXT1000\n';
content=content.replace('  const teachingSource=',block+'  const teachingSource=');
if(CHECK){assert.equal(content,current,'content.js differs from a fresh compile');assert.equal(fs.readFileSync(jsonPath,'utf8'),json,'next1000-content.json differs');console.log('content.js and next1000-content.json match a fresh compile.');return;}
fs.writeFileSync(contentPath,content);
console.log('Compiled',entries.length,'words; every pool has at least two fair rotating sets.');
