// Chapters 13 and 14, Jet and the Ninety-Nine Eggs and The Toy Maker (6 December 2026). They are unreleased until their
// pictures and Jet's first growth arrive, so a trial copy of the chapter 7-14 campaign is built and used in place of the live one.
const test=require('node:test'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process'),os=require('node:os'),path=require('node:path'),fs=require('node:fs');
const trial=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'blitz-ch13-')),'campaign.js');
execFileSync(process.execPath,[path.join(__dirname,'../docs/adventures/dark-wizard/build-campaign.js')],{env:{...process.env,BLITZ_OUT:trial,BLITZ_CHAPTERS:'7,8,9,10,11,12,13,14'}});
const live=require.resolve('../assets/adventures/dark-wizard/campaign.js');require(trial);require.cache[live]=require.cache[trial];
const roster21=require.resolve('../assets/enemies/approved-20261121/roster.js'),roster29=require.resolve('../assets/enemies/approved-20261129/roster.js');
require(roster29);require.cache[roster21]=require.cache[roster29];
const C=require('../game-core'),A=C.Adventure,D=A.Data,Content=require('../content'),M=require(trial);
const S=require('../docs/adventures/dark-wizard/story-source'),checks=require('../docs/adventures/dark-wizard/word-checks');
const NOW=Date.UTC(2026,11,7,1);
const NEW=['ninety-nine','toy-maker'],ms=M.missions.filter(m=>NEW.includes(m.campaign));
const words=t=>(t.match(/[A-Za-z]+(?:[’'][a-z]+)?/g)||[]);
const key=w=>w.toLowerCase().replace(/’/g,"'").replace(/'s$/,'');
const readerKey=w=>w.toLowerCase().replace(/[’']s$/,'').replace(/[^a-z]/g,'');
const forms=k=>[k,k.replace(/s$/,''),k.replace(/es$/,''),k.replace(/ies$/,'y')];

test('chapters 13 and 14: seven quests each after the Storm King, eight new targets per quest, longer stories',()=>{
  const i=D.campaigns.findIndex(c=>c.id==='ninety-nine');assert.equal(D.campaigns[i-1].id,'storm-king');assert.equal(D.campaigns[i+1].id,'toy-maker');
  for(const id of NEW){const c=D.campaigns.find(c=>c.id===id);assert.equal(c.missions.length,7);assert.equal(c.needsStage,3);}
  const targets=ms.flatMap(m=>m.targets);assert.equal(targets.length,112);assert.equal(new Set(targets).size,112);
  const earlier=D.missions.filter(m=>!NEW.includes(m.campaign)).flatMap(m=>m.targets||m.story?.targets||[]);
  for(const w of targets){assert.ok(Content.words.some(i=>i.w===w),w);assert.ok(!earlier.includes(w),'already taught: '+w);}
  let total=0;
  for(const m of ms){
    assert.equal(m.voiceSet,'dark-wizard');assert.deepEqual(m.stories,[m.mid,m.story]);
    assert.ok(m.mid.words>=250,m.id+' mid '+m.mid.words);assert.ok(m.story.words>=300,m.id+' end '+m.story.words);total+=m.mid.words+m.story.words;
    assert.equal(m.mid.questions.length,3);assert.equal(m.story.questions.length,4);
    // Each new word is met more than once in its quest, so the gold word is not a one-off.
    const text=m.stories.flatMap(st=>st.pages.flat()).join(' ');const seen=words(text).map(readerKey);
    for(const t of m.targets)assert.ok(seen.filter(k=>forms(k).includes(t)).length>=2,m.id+': '+t);
    for(const st of m.stories)for(const q of st.questions){assert.equal(q.options.length,3);assert.equal(q.answer,'0');assert.ok(q.page>=1&&q.page<=st.pages.length,q.id);}
  }
  assert.ok(total>=10000,String(total));
});
test('chapters 13 and 14: every story has a question that checks one of its new words',()=>{
  for(const m of ms)for(const st of m.stories){
    const checked=st.questions.filter(q=>q.word);assert.ok(checked.length>=1,m.id+' '+st.id);
    for(const q of checked){assert.equal(checks[q.id],q.word);assert.ok(m.targets.includes(q.word),q.id);
      assert.ok(words(st.pages.flat().join(' ')).map(readerKey).some(k=>forms(k).includes(q.word)),q.id+' word in the story');}
  }
  assert.equal(Object.keys(checks).filter(k=>ms.some(m=>k.startsWith(m.id+'-'))).length,ms.flatMap(m=>m.stories.flatMap(st=>st.questions)).filter(q=>q.word).length);
});
test('chapters 13 and 14: every word is a name, a target so far, a curriculum word or a listed story word',()=>{
  const curriculum=new Set(Content.words.map(i=>i.w.toLowerCase())),known=new Set([...S.names,...S.storyWords]);
  const ok=k=>forms(k).some(f=>known.has(f)||curriculum.has(f));
  for(const m of ms){m.targets.forEach(w=>known.add(w));for(const st of m.stories){
    for(const p of st.pages.flat())for(const w of words(p))assert.ok(ok(key(w)),m.id+' '+st.id+': '+w);
    for(const q of st.questions)for(const w of words(q.prompt+' '+q.options.map(o=>o.label).join(' ')))assert.ok(ok(key(w))||S.questionWords.includes(key(w)),m.id+' question: '+w);
  }}
});
test('chapters 13 and 14: stretch words are in the text, never the quest’s targets, story words always marked, few per page',()=>{
  const EXTRA=new Set(S.storyWords);
  for(const m of ms)for(const st of m.stories){
    const inText=new Set(st.pages.flat().flatMap(words).map(readerKey));
    for(const w of st.stretch){assert.ok(inText.has(w),m.id+' '+w);assert.ok(!m.targets.includes(w),m.id+' target marked: '+w);}
    for(const w of inText)if(EXTRA.has(w)||EXTRA.has(w.replace(/s$/,'')))assert.ok(st.stretch.includes(w),m.id+' story word not marked: '+w);
    assert.ok(st.stretch.length/st.words<=0.05,m.id+' '+st.id+' '+st.stretch.length+'/'+st.words);
  }
});
test('chapters 13 and 14: every story word can be heard and every content word has a simple meaning',()=>{
  const fn=new Set('it was a and the by with to she you he is but at we him them an go in his they of i am too on that there from were can this are your have now be no one so her when my than for me not did all'.split(' '));
  for(const m of ms)for(const p of m.stories.flatMap(st=>st.pages.flat()))for(const w of words(p)){const k=readerKey(w);if(fn.has(k))continue;assert.ok(D.glossary[k],m.id+': '+k);}
  for(const [w,[meaning,parts]] of Object.entries(M.glossary)){assert.ok(meaning.length>5,w);if(parts)assert.equal(parts.replace(/\|/g,'').toLowerCase(),w.replace(/'/g,''));}
});
test('chapters 13 and 14 play through with word fights off, and each first read keeps its gold words and taps',()=>{
  let s=C.migrate(C.fresh());s.assessment.done=true;s.settings.storyFights=false;Object.assign(s.dragon,{xp:80000,stage:3,evolutionSeen:3});
  for(const m of D.missions)if(!NEW.includes(m.campaign))A.stats(s,m.id).completedAt=new Date(NOW).toISOString();
  assert.equal(A.unlocked(s,'ne-home'),true);assert.equal(A.unlocked(s,'ne-book'),false);assert.equal(A.unlocked(s,'tm-clue'),false);
  let now=NOW;
  for(const m of ms){
    assert.equal(C.startMission(s,m.id,now),true,m.id);assert.equal(C.startMissionBattle(s,now),true);
    for(const which of [0,1]){
      assert.equal(A.story(s).which,which,m.id);const st=A.currentStory(s);
      C.noteStoryTap(s,m.targets[0],'sound',now);
      for(let p=0;p<st.pages.length;p++)A.turnStoryPage(s,p);C.finishStoryReading(s,now+=60000,()=>0.3);
      const e=A.stats(s,m.id).storyReadings.at(-1);
      const gold=e.newWords.filter(w=>w.kind==='new').map(w=>w.word),inText=st.pages.flat().flatMap(words).map(readerKey);
      for(const t of m.targets)assert.equal(gold.includes(t),inText.includes(t),m.id+' '+which+' '+t);
      for(const q of st.questions){A.chooseStory(s,'0',q.id);assert.equal(C.checkStory(s,now,q.id).correct,true);}
      if(which===0)assert.equal(C.startMissionBattle(s,now),true);
    }
    s=C.migrate(JSON.parse(JSON.stringify(s)));
  }
  for(const id of NEW)assert.equal(A.campaignComplete(s,id),true);
});
