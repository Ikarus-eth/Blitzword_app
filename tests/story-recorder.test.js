// Story read-aloud (13 December 2026): page clips are kept on the device and joined into Azure pieces within the service limits.
require('fake-indexeddb/auto');
const test=require('node:test'),assert=require('node:assert/strict');
const R=require('../assets/oral-reading/story-recorder.js');
const page=(n,words,seconds)=>({id:'c'+n,page:n,text:Array.from({length:words},(_,i)=>'word'+String.fromCharCode(97+i%26)).join(' '),duration:seconds});

test('consecutive pages are joined while a piece stays within 170 seconds and 500 words',()=>{
  const {pieces,skipped}=R.chunks([page(0,60,70),page(1,60,65),page(2,60,80),page(3,60,30)]);
  assert.deepEqual(pieces.map(p=>p.clips.map(c=>c.page)),[[0,1],[2,3]]);
  assert.ok(pieces.every(p=>p.seconds<=170&&p.words<=500));assert.equal(skipped.length,0);
  assert.equal(Math.round(pieces[0].seconds*10)/10,135.4,'a 0.4 s silence sits between pages');
});
test('a long page stands alone, a page over 179 seconds or under 3 words is skipped, and gaps in pages start a new piece',()=>{
  const {pieces,skipped}=R.chunks([page(0,90,175),page(1,40,20),page(2,2,5),page(3,40,200),page(5,40,20),page(6,40,20)]);
  assert.deepEqual(pieces.map(p=>p.clips.map(c=>c.page)),[[0],[1],[5,6]]);
  assert.deepEqual(skipped.map(c=>c.page),[2,3]);
});
test('the word limit splits pieces before the time limit',()=>{
  const {pieces}=R.chunks([page(0,300,40),page(1,250,40)]);assert.deepEqual(pieces.map(p=>p.clips.length),[1,1]);
});
test('clips are stored, listed in order, deleted by reading, and pruned keeping unchecked clips longest',async()=>{
  const base={missionId:'tm-end',storyId:'mid',title:'Fire',pages:5,text:'one two three',taps:[],mime:'audio/mp4',blob:new Blob(['x']),seconds:2};
  await R.put({...base,id:'a',session:'s1',page:0,startedAt:'2026-12-13T01:00:00.000Z',assessment:{state:'saved'}});
  await R.put({...base,id:'b',session:'s1',page:1,startedAt:'2026-12-13T01:01:00.000Z',assessment:null});
  await R.put({...base,id:'c',session:'s2',page:0,startedAt:'2026-12-13T02:00:00.000Z',assessment:null});
  assert.deepEqual((await R.list()).map(c=>c.id),['a','b','c']);
  assert.equal(await R.prune(2),1);assert.deepEqual((await R.list()).map(c=>c.id),['b','c'],'the checked clip goes first');
  await R.removeSession('s1');assert.deepEqual((await R.list()).map(c=>c.id),['c']);
});
test('without a microphone the recorder reports unsupported and records nothing',async()=>{
  assert.equal(R.supported(),false);assert.equal(await R.start({missionId:'m',storyId:'mid',page:0,text:'a b c'}),false);
  assert.equal(R.active(),false);assert.equal(R.page({missionId:'m',storyId:'mid',page:0}),false);R.tap('word');R.stop();assert.equal(R.status().on,false);
});
