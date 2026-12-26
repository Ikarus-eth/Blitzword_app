// Chapters 19 to 22 (26 December 2026): The Midnight Fair, The Boy Who Was Afraid of Nothing, The House of Mirrors, The Night of All
// the Fears. NOT released: a trial copy of the chapter 7-22 campaign is built and used in place of the live one.
const test=require('node:test'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process'),os=require('node:os'),path=require('node:path'),fs=require('node:fs');
const trial=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'blitz-ch19-')),'campaign.js');
execFileSync(process.execPath,[path.join(__dirname,'../docs/adventures/dark-wizard/build-campaign.js')],{env:{...process.env,BLITZ_OUT:trial,BLITZ_CHAPTERS:'7,8,9,10,11,12,13,14,15,16,16.75,17,18,19,20,21,22'}});
const live=require.resolve('../assets/adventures/dark-wizard/campaign.js');require(live);require(trial);require.cache[live]=require.cache[trial];
const C=require('../game-core'),A=C.Adventure,D=A.Data,Content=require('../content'),M=require(trial);
const S=require('../docs/adventures/dark-wizard/story-source'),checks=require('../docs/adventures/dark-wizard/word-checks');
const NOW=Date.UTC(2026,11,26,8);
const NEW=['midnight-fair','no-fear','mirror-house','all-fears'],ms=M.missions.filter(m=>NEW.includes(m.campaign));
const words=t=>(t.match(/[A-Za-z]+(?:[-’'][A-Za-z]+)*/g)||[]);
const key=w=>w.toLowerCase().replace(/-/g,'').replace(/’/g,"'").replace(/'s$/,'');
const readerKey=w=>w.toLowerCase().replace(/[’']s$/,'').replace(/[^a-z]/g,'');
const forms=k=>[k,k.replace(/s$/,''),k.replace(/es$/,''),k.replace(/ies$/,'y')];
const text=id=>M.missions.find(m=>m.id===id).stories.flatMap(st=>st.pages.flat()).join(' ');

test('chapters 19 to 22: seven quests each after Across the Wide Sea; new targets from words 1001-2000',()=>{
  const i=D.campaigns.findIndex(c=>c.id==='midnight-fair');assert.deepEqual(D.campaigns.slice(i-1,i+4).map(c=>c.id),['wide-sea',...NEW]);
  for(const id of NEW){const c=D.campaigns.find(c=>c.id===id);assert.equal(c.missions.length,7);assert.equal(c.needsStage,3);assert.equal(c.needsJet,2);}
  const targets=ms.flatMap(m=>m.targets);assert.equal(targets.length,224);assert.equal(new Set(targets).size,224);
  const second=new Set(Content.words.slice(1000).map(i=>i.w.toLowerCase())),earlier=D.missions.filter(m=>!NEW.includes(m.campaign)).flatMap(m=>m.targets||m.story?.targets||[]);
  for(const w of targets){assert.ok(second.has(w),'not in words 1001-2000: '+w);assert.ok(!earlier.includes(w),'already taught: '+w);assert.ok(!/'/.test(w),w);}
  let total=0;
  for(const m of ms){
    assert.equal(m.targets.length,8,m.id);assert.equal(m.voiceSet,'dark-wizard');assert.ok(m.mid.pages.length>=4&&m.story.pages.length>=5,m.id);
    assert.ok(m.mid.words>=250,m.id+' mid '+m.mid.words);assert.ok(m.story.words>=300,m.id+' end '+m.story.words);total+=m.mid.words+m.story.words;
    assert.equal(m.mid.questions.length,3);assert.equal(m.story.questions.length,4);
    const seen=words(m.stories.flatMap(st=>st.pages.flat()).join(' ')).map(readerKey);
    for(const t of m.targets)assert.ok(seen.filter(k=>forms(k).includes(t)).length>=2,m.id+': '+t);
    for(const st of m.stories)for(const q of st.questions){assert.equal(new Set(q.options.map(o=>o.label)).size,3,q.id);assert.equal(q.answer,'0');assert.ok(q.page>=1&&q.page<=st.pages.length,q.id);}
    for(const f of m.families)assert.ok(Content.creatures.some(e=>e.id===f),f);
  }
  assert.ok(total>=21000,String(total));
});
test('chapters 19 to 22: no word explanations in the text; every story checks one of its new words',()=>{
  for(const m of ms){for(const p of m.stories.flatMap(st=>st.pages.flat()))assert.ok(!/\b(is|are) (what|where|when) you\b|\bmeans\b|\bis a kind of\b/i.test(p),m.id+': '+p.slice(0,60));
    for(const st of m.stories){const checked=st.questions.filter(q=>q.word);assert.ok(checked.length>=1,m.id+' '+st.id);
      for(const q of checked){assert.equal(checks[q.id],q.word);assert.ok(m.targets.includes(q.word),q.id);assert.ok(words(st.pages.flat().join(' ')).map(readerKey).some(k=>forms(k).includes(q.word)),q.id);}}}
});
test('chapters 19 to 22: every word is known, taught, a name or a listed story word, and has a meaning',()=>{
  const curriculum=new Set(Content.words.map(i=>i.w.toLowerCase())),known=new Set([...S.names,...S.storyWords]),EXTRA=new Set(S.storyWords);
  const ok=k=>forms(k).some(f=>known.has(f)||curriculum.has(f));
  const fn=new Set('it was a and the by with to she you he is but at we him them an go in his they of i am too on that there from were can this are your have now be no one so her when my than for me not did all'.split(' '));
  for(const m of ms){m.targets.forEach(w=>known.add(w));for(const st of m.stories){
    const inText=new Set();for(const p of st.pages.flat())for(const w of words(p)){assert.ok(ok(key(w)),m.id+' '+st.id+': '+w);const k=readerKey(w);inText.add(k);if(!fn.has(k))assert.ok(D.glossary[k],m.id+': '+k);}
    for(const q of st.questions)for(const w of words(q.prompt+' '+q.options.map(o=>o.label).join(' ')))assert.ok(ok(key(w))||S.questionWords.includes(key(w)),m.id+' question: '+w);
    for(const w of st.stretch){assert.ok(inText.has(w),m.id+' '+w);assert.ok(!m.targets.includes(w),m.id+' target marked: '+w);}
    for(const w of inText)if(EXTRA.has(w)||EXTRA.has(w.replace(/s$/,'')))assert.ok(st.stretch.includes(w),m.id+' story word not marked: '+w);
    assert.ok(st.stretch.length/st.words<=0.05,m.id+' '+st.id+' '+st.stretch.length+'/'+st.words);
  }}
});
test('chapters 19 to 22 open one after the other and play through with word fights off',()=>{
  let s=C.migrate(C.fresh());s.assessment.done=true;s.settings.storyFights=false;Object.assign(s.dragon,{xp:125000,stage:3,evolutionSeen:3});s.rewards.jetBonus=45000;
  for(const m of D.missions)if(!NEW.includes(m.campaign))A.stats(s,m.id).completedAt=new Date(NOW).toISOString();
  assert.equal(A.unlocked(s,'mf-drop'),true);assert.equal(A.unlocked(s,'nf-joy'),false);
  let now=NOW;
  for(const m of ms){
    assert.equal(C.startMission(s,m.id,now),true,m.id);assert.equal(C.startMissionBattle(s,now),true);
    for(const which of [0,1]){
      assert.equal(A.story(s).which,which,m.id);const st=A.currentStory(s);
      for(let p=0;p<st.pages.length;p++)A.turnStoryPage(s,p);C.finishStoryReading(s,now+=60000,()=>0.3);
      for(const q of st.questions){A.chooseStory(s,'0',q.id);assert.equal(C.checkStory(s,now,q.id).correct,true);}
      if(which===0)assert.equal(C.startMissionBattle(s,now),true);
    }
    s=C.migrate(JSON.parse(JSON.stringify(s)));
  }
  for(const id of NEW)assert.equal(A.campaignComplete(s,id),true);
});
test('chapters 19 to 22: facts that later edits must keep',()=>{
  // Twelve nights: the race is on day 10, the fair leaves after the twelfth night; Artus gives his fear away the night before the race.
  assert.match(text('mf-wheel'),/ONLY TWELVE NIGHTS/);assert.match(text('mf-drop'),/In ten days/);
  // Only somebody who is afraid can open a mirror door; Mila and Artus say true things there and nothing happens.
  assert.match(text('mh-mila'),/Only a person who is afraid can open the doors/);
  // After Mila’s room somebody who is afraid has to say something before the group can go on: Jet and the three cakes.
  assert.match(text('mh-mila'),/I ate three cakes/);
  // The fears are next to their children on the island and are waved away; so the children have to go home with them.
  assert.match(text('af-horses'),/There are a lot of flies here/);
  // Why the grown-ups cannot stop the fair: it moves away from them.
  assert.match(text('mf-oren'),/It only wants children/);
  // The dark room has a hole without a bottom; Grandma is afraid for two. Artus feels it when his fear comes back.
  assert.match(text('mh-wall'),/afraid for two/);assert.match(text('af-cork'),/the hole that had no bottom/);
  // Vorn still holds the red stone from chapter 18.
  assert.match(text('af-cold'),/round red stone/);
  // Grandma walks because Bramble's ride over the Ice Mountain broke her wing.
  assert.match(text('nf-kitchen'),/You never fly/);
  // Artus promises to repeat the truth when he is afraid again, and does.
  assert.match(text('nf-leaves'),/tell you again when I am afraid/);assert.match(text('af-cork'),/Now I am afraid/);
  // Forty steps down, the bridge, forty steps up: Jet makes room at the end of chapter 19 and again at the end.
  for(const id of ['mf-bottle','af-fly'])assert.match(text(id),/moved over/);
});
test('chapters 19 to 22: every picture of the trial build is in the art queue, and the big moments have their own picture',()=>{
  const file=path.join(path.dirname(trial),'queue.json');execFileSync(process.execPath,[path.join(__dirname,'../docs/adventures/dark-wizard/make-ch19-22-queue.js'),file]);
  const q=JSON.parse(fs.readFileSync(file,'utf8')),ids=new Set(q.items.map(i=>i.id));assert.equal(ids.size,q.items.length);
  for(const m of ms)for(const x of ['a','b'])assert.ok(ids.has(m.id+'-'+x),m.id+'-'+x);
  const src=fs.readFileSync(path.join(__dirname,'../docs/adventures/dark-wizard/build-campaign.js'),'utf8'),later=[...src.slice(src.indexOf('const LATER'),src.indexOf('const pictures')).matchAll(/'([a-z]+-[a-z]+)': \{([^}]*)\}/g)];
  assert.ok(later.length>=7);for(const [,id,parts] of later)for(const [,part,from,letter] of parts.matchAll(/(mid|end): \[(\d+), '([cd])'\]/g)){
    assert.ok(ids.has(id+'-'+letter),id+'-'+letter);const m=ms.find(m=>m.id===id),st=part==='mid'?m.mid:m.story;assert.ok(+from>1&&+from<=st.pages.length,id+' '+part);}
});
test('chapters 19 to 22: the right answer is not given away by its length',()=>{
  for(const id of NEW){const qs=ms.filter(m=>m.campaign===id).flatMap(m=>m.stories).flatMap(st=>st.questions),longest=qs.filter(q=>{const n=q.options.map(o=>o.label.length);return n[0]>Math.max(n[1],n[2]);}).length;
    assert.ok(longest/qs.length<=0.4,id+' '+longest+'/'+qs.length);}
});
test('chapters 19 to 22: every word, meaning and question has its voice clip, with the text that is on the screen',()=>{
  const dir=path.join(__dirname,'../assets/adventures/dark-wizard'),clips={},same=(a,b)=>a.replace(/\s+/g,' ').trim()===b.replace(/\s+/g,' ').trim();
  for(const set of ['voice','voice-questions','voice-ch1112','voice-ch1314','voice-ch14-fix','voice-ch1516','voice-ch1516-fix','voice-ch1516-r2','voice-ch1516-r3','voice-ch1516-r4','voice-ch1675','voice-ch1718','voice-ch1618-fix','voice-ch1922'])
    Object.assign(clips,require(path.join(dir,set,'manifest.js')).clips);
  const clip=id=>{const c=clips['story:dark-wizard:'+id];assert.ok(c,'no clip: '+id);assert.ok(fs.existsSync(path.join(__dirname,'..',c.file)),c.file);return c.text;};
  const fn=new Set('a an and the to of in on at by is it was he she we you i they them him his her my me be am are were do did not no so but for from with this that there then too can will'.split(' '));
  const meaning=k=>M.senses[k]||(D.glossary[k]||[])[0];
  for(const m of ms)for(const st of m.stories){
    for(const q of st.questions)assert.ok(same(clip('q:'+q.id),q.prompt),q.id);
    for(const t of [...st.pages.flat(),...st.questions.flatMap(q=>[q.prompt,...q.options.map(o=>o.label)])])for(const token of t.split(/\s+/)){if(!/[A-Za-z]/.test(token))continue;
      clip('w:'+token.replace(/[^A-Za-z’']/g,'').replace(/’/g,"'").toLowerCase());const k=readerKey(token);if(meaning(k)&&!fn.has(k))assert.ok(same(clip('m:'+k),meaning(k)),'meaning: '+k);}
  }
});
test('chapters 19 to 22 are not in the released game',()=>{
  const src=fs.readFileSync(live,'utf8');for(const id of NEW)assert.ok(!src.includes('"id": "'+id+'"'),id);
});
