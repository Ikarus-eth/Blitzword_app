// Chapters 16.75, 17 and 18 (21 December 2026): Who Takes the Blue Things? (a short case before Jet Grows Up), The School in
// the Clouds and Across the Wide Sea. Released 22 December 2026. A trial copy of the chapter 7-18
// campaign is built and used in place of the live one.
const test=require('node:test'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process'),os=require('node:os'),path=require('node:path'),fs=require('node:fs');
const trial=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'blitz-ch17-')),'campaign.js');
execFileSync(process.execPath,[path.join(__dirname,'../docs/adventures/dark-wizard/build-campaign.js')],{env:{...process.env,BLITZ_OUT:trial,BLITZ_CHAPTERS:'7,8,9,10,11,12,13,14,15,16,16.75,17,18'}});
const live=require.resolve('../assets/adventures/dark-wizard/campaign.js');require(trial);require.cache[live]=require.cache[trial];
const roster21=require.resolve('../assets/enemies/approved-20261121/roster.js'),roster29=require.resolve('../assets/enemies/approved-20261129/roster.js');
require(roster29);require.cache[roster21]=require.cache[roster29];
const C=require('../game-core'),A=C.Adventure,D=A.Data,Content=require('../content'),M=require(trial);
const S=require('../docs/adventures/dark-wizard/story-source'),checks=require('../docs/adventures/dark-wizard/word-checks');
const NOW=Date.UTC(2026,11,22,1);
const NEW=['blue-things','cloud-school','wide-sea'],BRIDGE='blue-things',ms=M.missions.filter(m=>NEW.includes(m.campaign));
// Like the reader: a hyphenated word (T-Rex, grey-green) is one word.
const words=t=>(t.match(/[A-Za-z]+(?:[-’'][A-Za-z]+)*/g)||[]);
const key=w=>w.toLowerCase().replace(/-/g,'').replace(/’/g,"'").replace(/'s$/,'');
const readerKey=w=>w.toLowerCase().replace(/[’']s$/,'').replace(/[^a-z]/g,'');
const flat=w=>w.replace(/'/g,'');
const forms=k=>[k,k.replace(/s$/,''),k.replace(/es$/,''),k.replace(/ies$/,'y')];

test('chapters 16.75, 17 and 18: six, seven and seven quests after the Song of the Whale; new targets from words 1001-2000',()=>{
  const i=D.campaigns.findIndex(c=>c.id===BRIDGE);assert.deepEqual(D.campaigns.slice(i-1,i+3).map(c=>c.id),['whale-song','blue-things','cloud-school','wide-sea']);
  for(const id of NEW){const c=D.campaigns.find(c=>c.id===id);assert.equal(c.missions.length,id===BRIDGE?6:7);assert.equal(c.needsStage,3);}
  assert.equal(D.campaigns.find(c=>c.id==='cloud-school').needsJet,2);assert.equal(D.campaigns.find(c=>c.id===BRIDGE).needsJet,undefined);
  const targets=ms.flatMap(m=>m.targets);assert.equal(targets.length,30+112);assert.equal(new Set(targets).size,142);
  const second=new Set(Content.words.slice(1000).map(i=>i.w.toLowerCase()));
  const earlier=D.missions.filter(m=>!NEW.includes(m.campaign)).flatMap(m=>m.targets||m.story?.targets||[]);
  for(const w of targets){assert.ok(second.has(w),'not in words 1001-2000: '+w);assert.ok(!earlier.includes(w),'already taught: '+w);}
  // A gold word must not share the reader's key with a common word (that's -> that, I'll -> ill, we're -> were).
  for(const w of targets)assert.ok(!/'/.test(w),w);
  let total=0;
  for(const m of ms){
    const short=m.campaign===BRIDGE;assert.equal(m.targets.length,short?5:8,m.id);
    assert.equal(m.voiceSet,'dark-wizard');assert.deepEqual(m.stories,[m.mid,m.story]);
    assert.ok(m.mid.words>=(short?170:250),m.id+' mid '+m.mid.words);assert.ok(m.story.words>=(short?220:300),m.id+' end '+m.story.words);total+=m.mid.words+m.story.words;
    assert.equal(m.mid.questions.length,3);assert.equal(m.story.questions.length,4);
    const seen=words(m.stories.flatMap(st=>st.pages.flat()).join(' ')).map(readerKey);
    for(const t of m.targets)assert.ok(seen.filter(k=>forms(k).includes(flat(t))).length>=2,m.id+': '+t);
    for(const st of m.stories)for(const q of st.questions){assert.equal(q.options.length,3);assert.equal(q.answer,'0');assert.ok(q.page>=1&&q.page<=st.pages.length,q.id);}
  }
  assert.ok(total>=13500,String(total));
});
test('chapters 16.75, 17 and 18: no word explanations in the text (rule of 13 December 2026)',()=>{
  for(const m of ms)for(const p of m.stories.flatMap(st=>st.pages.flat()))
    assert.ok(!/\b(is|are) (what|where|when) you\b|\bmeans\b|\bis a kind of\b/i.test(p),m.id+': '+p.slice(0,60));
});
test('chapters 16.75, 17 and 18: every story has a question that checks one of its new words',()=>{
  for(const m of ms)for(const st of m.stories){
    const checked=st.questions.filter(q=>q.word);assert.ok(checked.length>=1,m.id+' '+st.id);
    for(const q of checked){assert.equal(checks[q.id],q.word);assert.ok(m.targets.includes(q.word),q.id);
      assert.ok(words(st.pages.flat().join(' ')).map(readerKey).some(k=>forms(k).includes(flat(q.word))),q.id+' word in the story');}
  }
});
test('chapters 16.75, 17 and 18: every word is a name, a target so far, a curriculum word or a listed story word',()=>{
  const curriculum=new Set(Content.words.map(i=>i.w.toLowerCase())),known=new Set([...S.names,...S.storyWords]);
  const ok=k=>forms(k).some(f=>known.has(f)||curriculum.has(f));
  for(const m of ms){m.targets.forEach(w=>known.add(w));for(const st of m.stories){
    for(const p of st.pages.flat())for(const w of words(p))assert.ok(ok(key(w)),m.id+' '+st.id+': '+w);
    for(const q of st.questions)for(const w of words(q.prompt+' '+q.options.map(o=>o.label).join(' ')))assert.ok(ok(key(w))||S.questionWords.includes(key(w)),m.id+' question: '+w);
  }}
});
test('chapters 16.75, 17 and 18: stretch words are in the text, never the quest’s targets, story words always marked, few per page',()=>{
  const EXTRA=new Set(S.storyWords);
  for(const m of ms)for(const st of m.stories){
    const inText=new Set(st.pages.flat().flatMap(words).map(readerKey));
    for(const w of st.stretch){assert.ok(inText.has(w),m.id+' '+w);assert.ok(!m.targets.map(flat).includes(w),m.id+' target marked: '+w);}
    for(const w of inText)if(EXTRA.has(w)||EXTRA.has(w.replace(/s$/,'')))assert.ok(st.stretch.includes(w),m.id+' story word not marked: '+w);
    assert.ok(st.stretch.length/st.words<=0.05,m.id+' '+st.id+' '+st.stretch.length+'/'+st.words);
  }
});
test('chapters 16.75, 17 and 18: every story word can be heard and every content word has a simple meaning',()=>{
  const fn=new Set('it was a and the by with to she you he is but at we him them an go in his they of i am too on that there from were can this are your have now be no one so her when my than for me not did all'.split(' '));
  for(const m of ms)for(const p of m.stories.flatMap(st=>st.pages.flat()))for(const w of words(p)){const k=readerKey(w);if(fn.has(k))continue;assert.ok(D.glossary[k],m.id+': '+k);}
  for(const [w,[meaning,parts]] of Object.entries(M.glossary)){assert.ok(meaning.length>5,w);if(parts)assert.equal(parts.replace(/\|/g,'').toLowerCase(),w.replace(/'/g,''));}
});
test('chapters 16.75, 17 and 18 play through with word fights off, and each first read keeps its gold words and taps',()=>{
  let s=C.migrate(C.fresh());s.assessment.done=true;s.settings.storyFights=false;Object.assign(s.dragon,{xp:115000,stage:3,evolutionSeen:3});
  for(const m of D.missions)if(!NEW.includes(m.campaign))A.stats(s,m.id).completedAt=new Date(NOW).toISOString();
  s.rewards.jetBonus=45000;
  assert.equal(A.unlocked(s,'bt-cup'),true);assert.equal(A.unlocked(s,'bt-sunny'),false);assert.equal(A.unlocked(s,'sc-letter'),false);assert.equal(A.unlocked(s,'gs-book'),false);
  let now=NOW;
  for(const m of ms){
    assert.equal(C.startMission(s,m.id,now),true,m.id);assert.equal(C.startMissionBattle(s,now),true);
    for(const which of [0,1]){
      assert.equal(A.story(s).which,which,m.id);const st=A.currentStory(s);
      C.noteStoryTap(s,readerKey(m.targets[0]),'sound',now);
      for(let p=0;p<st.pages.length;p++)A.turnStoryPage(s,p);C.finishStoryReading(s,now+=60000,()=>0.3);
      const e=A.stats(s,m.id).storyReadings.at(-1);
      const gold=e.newWords.filter(w=>w.kind==='new').map(w=>w.word),inText=st.pages.flat().flatMap(words).map(readerKey);
      for(const t of m.targets)assert.equal(gold.includes(flat(t)),inText.includes(flat(t)),m.id+' '+which+' '+t);
      for(const q of st.questions){A.chooseStory(s,'0',q.id);assert.equal(C.checkStory(s,now,q.id).correct,true);}
      if(which===0)assert.equal(C.startMissionBattle(s,now),true);
    }
    s=C.migrate(JSON.parse(JSON.stringify(s)));
  }
  for(const id of NEW)assert.equal(A.campaignComplete(s,id),true);
});

test('chapter 17 waits for Jet Grows Up (Artus rides Jet); the order 16¾, Jet Grows Up, 17 is fixed, whatever the XP',()=>{
  const s=C.migrate(C.fresh());s.assessment.done=true;s.settings.storyFights=false;Object.assign(s.dragon,{xp:115000,stage:3,evolutionSeen:3});
  const jetGrow=D.campaigns.find(c=>c.growth&&D.byId[c.missions[0]]&&A.growthOf(c.missions[0])?.dragon==='jet');assert.ok(jetGrow,'Jet Grows Up is loaded');
  for(const m of D.missions)if(!NEW.includes(m.campaign)&&m.campaign!==jetGrow.id)A.stats(s,m.id).completedAt=new Date(NOW).toISOString();
  s.rewards.xpDays={'2026-12-21':{total:40100,boost:0}};
  assert.equal(A.unlocked(s,'bt-cup'),true);
  for(const m of ms.filter(m=>m.campaign===BRIDGE))A.stats(s,m.id).completedAt=new Date(NOW).toISOString();
  assert.equal(A.unlocked(s,'sc-letter'),false,'Big Jet, little chapter done: chapter 17 waits');
  assert.equal(A.unlocked(s,jetGrow.missions[0]),true,'little chapter done: Jet Grows Up opens, whatever the XP');
  // Halfway through the little chapter, even with far more XP: no Jet story yet, the little chapter goes on.
  for(const m of ms.filter(m=>m.campaign===BRIDGE).slice(4))delete A.of(s).missions[m.id];
  s.rewards.xpDays['2026-12-22']={total:20000,boost:0};
  assert.equal(A.unlocked(s,jetGrow.missions[0]),false);assert.equal(A.unlocked(s,'bt-tower'),true);
  for(const m of ms.filter(m=>m.campaign===BRIDGE))A.stats(s,m.id).completedAt=new Date(NOW).toISOString();
  s.rewards.xpDays={'2026-12-21':{total:20000,boost:0}};
  for(const id of jetGrow.missions)A.stats(s,id).completedAt=new Date(NOW).toISOString();s.rewards.jetBonus=25000;/* the story's top-up */
  assert.equal(A.unlocked(s,'sc-letter'),true,'Ride on Jet: chapter 17 opens');
});

test('chapters 16.75, 17 and 18: facts that the correction of 22 December 2026 settled',()=>{
  const text=id=>M.missions.find(m=>m.id===id).stories.flatMap(st=>st.pages.flat()).join(' ');
  // Grandma turned Max's grey coat into a bag in chapter 15; since then he wears brown.
  for(const m of ms)assert.ok(!/Max’s grey coat/.test(text(m.id)),m.id);
  // The school sinks: the clouds reach its bottom first, then its windows; the tops of the towers come last.
  const gone=text('sc-gone');assert.ok(gone.indexOf('right at the bottom of the school')<gone.indexOf('clouds all round the school'));assert.ok(!/tops of the towers were in the clouds/.test(gone));
  // Oren was the teacher of Max and Lady Gold, who were in one class.
  assert.match(text('sc-hall'),/Oren, my old teacher/);
  // Everybody is inside before the green cloud goes.
  assert.ok(text('sc-beast').indexOf('Everybody ran to the school')<text('sc-beast').indexOf('the big green cloud went away'));
  // Meanings that fit these chapters, only for this voice set.
  assert.ok(Object.keys(D.senses['dark-wizard']).every(k=>D.glossary[k]));assert.match(D.senses['dark-wizard'].max,/boy long ago/);
});
test('chapters 17 and 18: the right answer is not given away by its length (26 December 2026)',()=>{
  // It was the longest of the three in more than 80% of the questions; now at most 40% of a chapter.
  for(const id of ['cloud-school','wide-sea']){const qs=D.missions.filter(m=>m.campaign===id).flatMap(m=>[m.mid,m.story]).flatMap(st=>st.questions);
    const longest=qs.filter(q=>{const n=q.options.map(o=>o.label.length);return n[0]>Math.max(n[1],n[2]);}).length;assert.ok(longest/qs.length<=0.4,id+' '+longest+'/'+qs.length);}
});
