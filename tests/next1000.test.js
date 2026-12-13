// Words 1001-2000 (10 December 2026): the triangulated list in curriculum/NEXT1000_READING.json, authored sentences,
// compiled by scripts/build-next1000.cjs into content.js after the first 1,000.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const C=require('../content'),Core=require('../game-core');
const list=require('../curriculum/NEXT1000_READING.json').words,compiled=require('../curriculum/next1000-content.json');
const display=w=>({"i'd":"I'd",christmas:'Christmas',easter:'Easter'})[w]||w;
test('words 1001-2000 follow the first 1,000 once, in list order, with no overlap',()=>{
 assert.equal(compiled.length,1000);assert.deepEqual(C.words.slice(1000),compiled);
 assert.deepEqual(compiled.map(x=>x.w),list.map(x=>display(x.word)));
 const first=new Set(C.words.slice(0,1000).map(x=>x.w.toLowerCase()));
 for(const x of compiled)assert.ok(!first.has(x.w.toLowerCase()),x.w);
 assert.deepEqual(compiled.map(x=>x.sourceId),compiled.map((x,i)=>'next1000-'+String(i+1).padStart(4,'0')));
});
test('every new word has its sentence, a spelling or meaning tip, a batch and fair rotating choices',()=>{
 for(const item of compiled){
  assert.deepEqual(Core.byWord[item.w],item);assert.equal(item.expansion,true);
  assert.match(item.sentence,new RegExp("(^|[^a-z'])"+item.w.replace(/'/g,"['’]")+"($|[^a-z'])",'i'));
  assert.ok(item.teaching.tip.length>8&&item.teaching.pattern,item.w);assert.ok(item.batch>=9&&item.batch<=18,item.w);
  assert.equal(new Set(item.d).size,4);assert.ok(item.d.includes(item.w));assert.ok(Core.choiceSets(item).length>=2,item.w);
 }
 for(const w of ['bow','row','tears','minute'])assert.equal(Core.byWord[w].spoken,Core.byWord[w].sentence);
});
test('the sentence file passes its checker and the compiler reproduces content.js exactly',()=>{
 const {execFileSync}=require('node:child_process');
 execFileSync(process.execPath,[path.join(__dirname,'../scripts/check-next1000-sentences.cjs')]);
 // Check mode writes nothing: other test files read content.js at the same time.
 const before=fs.readFileSync(path.join(__dirname,'../content.js'),'utf8');
 execFileSync(process.execPath,[path.join(__dirname,'../scripts/build-next1000.cjs')],{env:{...process.env,NEXT1000_CHECK:'1'}});
 assert.equal(fs.readFileSync(path.join(__dirname,'../content.js'),'utf8'),before);
});
