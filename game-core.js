(function(root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./content.js'),require('./adventure-core.js'));
  else root.BlitzCore = factory(root.BlitzContent,root.BlitzAdventure);
})(typeof globalThis !== 'undefined' ? globalThis : this, function(Content,Adventure) {
  'use strict';
  const DAY = 86400000;
  const GAPS = [1,3,7,14,30];
  const TARGET_MS = 10 * 60 * 1000;
  const XP_MULTIPLIER = 1.75, DAILY_XP = 20;
  const XP_REWARDS = Object.freeze({answer:3,speed:1,word:8,retention:4,accuracyHigh:10,accuracyGood:5,math:1,consistencyPerDay:10,consistencyMax:50});
  // Raw history kept in the save. Older entries roll into s.archive totals so the save stays small.
  const HISTORY_LIMITS = {answers:500,teaching:200,support:200,sessions:50,duels:30};
  const GAP_DAYS = [1,3,7,14,30];
  const byWord = Object.fromEntries([...Content.legacyWords,...Content.words].map(item => [item.w,item]));
  const iso = now => new Date(now).toISOString();
  const copy = value => JSON.parse(JSON.stringify(value));
  function fresh() {
    return {schemaVersion:2, xpRulesVersion:1, growthRulesVersion:2, chapterRulesVersion:1, revision:0, nextId:1,
      profile:{name:'',age:7,gender:'boy',heroClass:'Mage',heroIndex:0},
      assessment:{done:false,records:[],level:0,exposure:1800,lastAxis:'exposure',progress:null},
      learning:{supportedWords:[],teaching:[],supportExposures:[],words:{},sequence:0,recent:[],dailyPractice:{},speedPractice:null,challengePace:null},
      campaign:{wins:0,checkpointWins:0,enemyStrength:3,battleRecords:[]},
      dragon:{awards:{},stage:0,xp:null,name:'Pip',named:false,evolutionSeen:0,evolution:null},story:{clearedAreas:[],chapterComplete:false,completedChapters:[],mapPending:false,chapters:{},dailyChapters:{},scenes:{},scene:null},
      timing:{version:1,days:{},firstPracticeAt:null},
      math:{best:null,winStreak:0,round:null,records:[]},
      rewards:{shield:false,shields:0,readingWins:0,shieldEarnedAt:null,xpDays:{},speedHistory:{}},
      settings:{storiesEnabled:false,legacyEnabled:false,storyFights:false,selfPaced:false,speed:null,soundscape:true}, activity:'route', screen:'setup', battle:null,
      teaching:null, handoff:null, result:null, session:null, sessions:[], demoComplete:false, archive:archiveBase()};
  }
  // Word tables version 2 (11 December 2026, for 2,000 words): row values are also written compactly, losslessly.
  // ISO times become "~" + seconds (or "!" + ms) in base 36, "battle-N" becomes "@" + N, and an XP evidence pair
  // {sequence, battleId} becomes "%" + sequence + "." + battle number, a day "2026-03-22" becomes "=" + days, the error-position
  // counts {start,middle,end,vowel,consonant} become "&" + five numbers, and retention counts {"1":[a,b],...} become "$" + triples.
  // A large {word: 0 or 1} map (weekly parent evidence) becomes "*" + the words joined by | + "|" + their digits.
  // A real string starting with one of ~!@%^=&$* gets "^".
  const ISO=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/,DAYS=/^\d{4}-\d{2}-\d{2}$/,BATTLE=/^battle-(0|[1-9]\d{0,14})$/,B36=/^[0-9a-z]+$/,TAGS=/^[~!@%^=&$*]/;
  const POSITIONS=['start','middle','end','vowel','consonant'],count=n=>Number.isSafeInteger(n)&&n>=0,b36=n=>n.toString(36);
  const VALUE_PATHS=[['archive','duels'],['archive','parentEvidence'],['math','records']];
  function encodeValue(v){
    if(typeof v==='string'){
      if(ISO.test(v)){const ms=Date.parse(v);if(Number.isSafeInteger(ms)&&ms>=0&&new Date(ms).toISOString()===v)return ms%1000===0?'~'+(ms/1000).toString(36):'!'+ms.toString(36);}
      if(DAYS.test(v)){const ms=Date.parse(v+'T00:00:00.000Z');if(Number.isSafeInteger(ms)&&ms>=0&&ms%86400000===0&&new Date(ms).toISOString().slice(0,10)===v)return '='+b36(ms/86400000);}
      const b=BATTLE.exec(v);if(b&&Number.isSafeInteger(Number(b[1])))return '@'+Number(b[1]).toString(36);
      return TAGS.test(v)?'^'+v:v;
    }
    if(Array.isArray(v))return v.map(encodeValue);
    if(v&&typeof v==='object'){
      const keys=Object.keys(v),b=keys.length===2&&keys[0]==='sequence'&&keys[1]==='battleId'&&typeof v.battleId==='string'&&BATTLE.exec(v.battleId);
      if(b&&Number.isSafeInteger(v.sequence)&&v.sequence>=0&&Number.isSafeInteger(Number(b[1])))return '%'+v.sequence.toString(36)+'.'+Number(b[1]).toString(36);
      if(keys.length===5&&keys.every((k,i)=>k===POSITIONS[i]&&count(v[k])))return '&'+keys.map(k=>b36(v[k])).join('.');
      if(keys.length>=8&&keys.every(k=>k&&!k.includes('|')&&!['__proto__','constructor','prototype'].includes(k)&&(v[k]===0||v[k]===1)))return '*'+keys.join('|')+'|'+keys.map(k=>v[k]).join('');
      if(keys.length&&keys.every(k=>/^(0|[1-9]\d{0,8})$/.test(k)&&Array.isArray(v[k])&&v[k].length===2&&count(v[k][0])&&count(v[k][1])))return '$'+keys.map(k=>[Number(k),...v[k]].map(b36).join('.')).join(';');
      const out={};for(const k of keys)Object.defineProperty(out,k,{value:encodeValue(v[k]),enumerable:true,writable:true,configurable:true});return out;
    }
    return v;
  }
  function decodeValue(v){
    if(typeof v==='string'&&TAGS.test(v)){
      const tag=v[0],rest=v.slice(1),num=x=>{if(!B36.test(x))throw new Error('Invalid packed value');const n=parseInt(x,36);if(!Number.isSafeInteger(n))throw new Error('Invalid packed value');return n;};
      if(tag==='^')return rest;
      if(tag==='~')return new Date(num(rest)*1000).toISOString();
      if(tag==='!')return new Date(num(rest)).toISOString();
      if(tag==='@')return 'battle-'+num(rest);
      if(tag==='=')return new Date(num(rest)*86400000).toISOString().slice(0,10);
      if(tag==='&'){const n=rest.split('.');if(n.length!==5)throw new Error('Invalid packed value');return Object.fromEntries(POSITIONS.map((k,i)=>[k,num(n[i])]));}
      if(tag==='*'){const parts=rest.split('|'),bits=parts.pop()||'',out={};if(parts.length!==bits.length||!/^[01]+$/.test(bits))throw new Error('Invalid packed value');parts.forEach((k,i)=>{if(!k||['__proto__','constructor','prototype'].includes(k))throw new Error('Invalid packed value');out[k]=Number(bits[i]);});return out;}
      if(tag==='$'){const out={};for(const triple of rest.split(';')){const n=triple.split('.');if(n.length!==3)throw new Error('Invalid packed value');out[num(n[0])]=[num(n[1]),num(n[2])];}return out;}
      const parts=rest.split('.');if(parts.length!==2)throw new Error('Invalid packed value');return {sequence:num(parts[0]),battleId:'battle-'+num(parts[1])};
    }
    if(Array.isArray(v))return v.map(decodeValue);
    if(v&&typeof v==='object'){const out={};for(const k of Object.keys(v))Object.defineProperty(out,k,{value:decodeValue(v[k]),enumerable:true,writable:true,configurable:true});return out;}
    return v;
  }
  // Lossless row tables store repeated per-word field names once. In-memory
  // state and exported backups remain ordinary schema-2 objects.
  function packSave(state){
    const result=copy(unpackSave(state)),schemas=[],schemaIds=new Map();
    for(const [container,key] of [[result.learning,'words'],[result.learning,'dailyPractice'],[result.archive,'words']]){
      if(!container?.[key])continue;
      const rows={};
      for(const [word,record] of Object.entries(container[key])){
        const keys=Object.keys(record),signature=JSON.stringify(keys);
        if(!schemaIds.has(signature)){schemaIds.set(signature,schemas.length);schemas.push(keys);}
        rows[word]=[schemaIds.get(signature),...keys.map(k=>encodeValue(record[k]))];
      }
      container[key]=rows;
    }
    const arrays=[];
    for(const [parent,key] of [['campaign','battleRecords'],['learning','teaching'],['learning','supportExposures']]){
      const records=result[parent]?.[key];if(!Array.isArray(records)||!records.every(r=>r&&typeof r==='object'&&!Array.isArray(r)))continue;
      result[parent][key]=records.map(record=>{const keys=Object.keys(record),signature=JSON.stringify(keys);if(!schemaIds.has(signature)){schemaIds.set(signature,schemas.length);schemas.push(keys);}return [schemaIds.get(signature),...keys.map(k=>encodeValue(record[k]))];});arrays.push([parent,key]);
    }
    // Version 2 also packs these whole areas with the same lossless value rules.
    const values=[];
    for(const [parent,key] of VALUE_PATHS){if(result[parent]?.[key]!==undefined){result[parent][key]=encodeValue(result[parent][key]);values.push([parent,key]);}}
    result.schemaVersion=3;result.wordTables={version:2,schemas,arrays,values};return result;
  }
  function unpackSave(saved){
    if(!saved?.wordTables){if(saved?.schemaVersion>2)throw new Error('Unsupported save version');return saved;}
    if(saved.schemaVersion!==3||![1,2].includes(saved.wordTables.version)||!Array.isArray(saved.wordTables.schemas))throw new Error('Unsupported word tables');
    const result=copy(saved),schemas=result.wordTables.schemas,value=result.wordTables.version===2?decodeValue:v=>v;   // version 1 saves have plain values
    for(const [container,key] of [[result.learning,'words'],[result.learning,'dailyPractice'],[result.archive,'words']]){
      if(!container?.[key])continue;
      const words={};
      for(const [word,row] of Object.entries(container[key])){
        const keys=Array.isArray(row)&&schemas[row[0]];
        if(!Array.isArray(keys)||row.length!==keys.length+1||keys.some(k=>typeof k!=='string'||['__proto__','constructor','prototype'].includes(k)))throw new Error('Invalid word table');
        Object.defineProperty(words,word,{value:Object.fromEntries(keys.map((k,i)=>[k,value(row[i+1])])),enumerable:true,writable:true,configurable:true});
      }
      container[key]=words;
    }
    for(const path of result.wordTables.arrays||[]){
      if(!Array.isArray(path)||path.length!==2||!['campaign.battleRecords','learning.teaching','learning.supportExposures'].includes(path.join('.')))throw new Error('Invalid event table');
      const [parent,key]=path;if(!Array.isArray(result[parent]?.[key]))throw new Error('Invalid event table');
      result[parent][key]=result[parent][key].map(row=>{const keys=Array.isArray(row)&&schemas[row[0]];if(!Array.isArray(keys)||row.length!==keys.length+1||keys.some(k=>typeof k!=='string'||['__proto__','constructor','prototype'].includes(k)))throw new Error('Invalid event row');return Object.fromEntries(keys.map((k,i)=>[k,value(row[i+1])]));});
    }
    for(const path of result.wordTables.version===2?result.wordTables.values||[]:[]){
      if(!Array.isArray(path)||path.length!==2||!VALUE_PATHS.some(p=>p[0]===path[0]&&p[1]===path[1]))throw new Error('Invalid value table');
      const [parent,key]=path;if(result[parent]?.[key]===undefined)throw new Error('Invalid value table');result[parent][key]=decodeValue(result[parent][key]);
    }
    delete result.wordTables;result.schemaVersion=2;return result;
  }
  function migrate(old) {
    old=unpackSave(old);
    if (!old || typeof old !== 'object' || Array.isArray(old)) throw new Error('Invalid saved adventure');
    const base = fresh();
    const s = {...base,...copy(old)};
    for (const key of ['profile','assessment','learning','campaign','settings','dragon','story','timing','math','rewards']) s[key] = {...base[key],...s[key]};
    Adventure.init(s);
    s.rewards.shield=s.rewards.shield===true;Adventure.setShields(s,Adventure.heldShields(s));
    s.rewards.readingWins=Math.max(0,Math.min(3,Number(s.rewards.readingWins)||0));
    // Convert the pending UI only. Keep time, factors, accepted answers and old PRs.
    if(s.math.round){
      const r=s.math.round,q=r.question;
      r.areaId ||= s.battle?.areaId;
      if(!r.inputMode)r.previousInputMode='typed';
      r.inputMode='choice';
      if(q&&!q.options){q.options=mathChoices(q.a,q.b);if(q.phase==='answer'&&q.input){q.legacyInput=q.input;q.input='';}}
    }
    for (const [container,key] of [[s.assessment,'records'],[s.learning,'teaching'],[s.learning,'supportedWords'],[s.learning,'recent'],[s.campaign,'battleRecords'],[s,'sessions']]) {
      if (!Array.isArray(container[key])) throw new Error('Invalid saved records');
    }
    if (old.schemaVersion !== 2) {
      // Retain every v1 observation, checkpoint and profile. v1 never saved an active fight.
      s.learning.sequence = s.campaign.battleRecords.length;
      s.activity = 'route'; s.battle = null; s.result = null; s.teaching = null;
      s.schemaVersion = 2;
    }
    s.learning.words = s.learning.words || {};
    if(s.learning.speedPractice){
      const p=s.learning.speedPractice;
      if(!Array.isArray(p.recent))s.learning.speedPractice=null;
      else {p.recent=p.recent.filter(r=>r&&byWord[r.target]&&typeof r.correct==='boolean').slice(-20);p.sinceOffer=Math.max(0,Math.min(20,Number(p.sinceOffer)||0));}
    }
    s.learning.challengePace=cleanChallengePace(s.learning.challengePace);
    for (const item of Object.values(byWord)) {
      if (!s.learning.words[item.w]) {
        const evidence = s.assessment.records.filter(r => r.target === item.w);
        const oldHelp = s.learning.teaching.filter(r => r.target === item.w).at(-1);
        s.learning.words[item.w] = {familiar:evidence.some(r => r.correct && !r.supported),
          assessmentMiss:evidence.some(r => !r.correct), introducedAt:null, lastSeenAt:null,
          lastHelpAt:oldHelp ? oldHelp.at : null, lastSequence:-1, eligibleAfter:0,
          independentCorrect:0, practiceSuccesses:0, consecutiveMisses:0,
          reviewStage:-1, dueAt:0, observations:0};
      }
    }
    // Seed the new daily cap from retained independent answers before compaction.
    // Older per-word/per-day counts were not archived; never invent missing evidence.
    if(!old.learning?.dailyPractice||typeof old.learning.dailyPractice!=='object'||Array.isArray(old.learning.dailyPractice)){
      s.learning.dailyPractice={};
      for(const r of s.campaign.battleRecords)if(r.task==='battle'&&!r.supported&&r.correct===true&&byWord[r.target]&&Number.isFinite(Date.parse(r.at)))recordDailyCorrect(s,r.target,Date.parse(r.at));
    }
    // Previous timing counted foreground waiting. Preserve it as legacy, never verified play.
    if(s.session&&!s.session.timingVersion){s.session.legacyElapsedMs=s.session.elapsedMs||0;s.session.elapsedMs=0;s.session.timingVersion=1;}
    if(!Number.isFinite(s.dragon.xp)){
      const historical={};
      for(const record of s.campaign.battleRecords){
        if(record.task==='battle'&&record.correct===true&&record.supported===false&&typeof record.target==='string')historical[record.target]=Math.min(2,(historical[record.target]||0)+1);
      }
      for(const [word,count] of Object.entries(historical))s.dragon.awards[word]=Math.max(s.dragon.awards[word]||0,count);
      s.dragon.xp=Object.values(s.dragon.awards).reduce((sum,count)=>sum+Math.min(2,count)*5,0);
    }
    if(!s.timing.firstPracticeAt){
      const dates=s.campaign.battleRecords.filter(r=>r.task==='battle'&&Number.isFinite(Date.parse(r.at))).map(r=>r.at).sort();
      if(dates.length)s.timing.firstPracticeAt=dates[0];
    }
    if(s.story.chapterComplete&&!s.story.completedChapters.includes('chapter-1'))s.story.completedChapters.push('chapter-1');
    s.story.chapters ||= {};s.story.dailyChapters ||= {};s.story.scenes ||= {};s.rewards.xpDays ||= {};s.rewards.speedHistory ||= {};
    // Upgrade only unfinished stories. Completed confirmations remain historical, without invented answers.
    if(s.story.scene)ensureStoryReading(s.story.scene);
    if(s.battle&&s.battle.xpEarned===undefined){
      const reading=s.campaign.battleRecords.filter(r=>r.battleId===s.battle.id).reduce((n,r)=>n+(r.xpEarned||0),0);
      const math=s.math.round?.battleId===s.battle.id?s.math.round.correct:s.math.records.filter(r=>r.battleId===s.battle.id).reduce((n,r)=>n+(r.xpEarned??r.correct),0);
      s.battle.xpEarned=reading+math;if(s.result?.battleId===s.battle.id)s.result.xpEarned=s.battle.xpEarned;
    }
    s.dragon.name=cleanDragonName(s.dragon.name)||'Pip';s.dragon.named=s.dragon.named===true;
    if(old.xpRulesVersion!==1){
      // Preserve existing totals and already-earned forms; never reprice historical answers.
      for(const w of Object.values(s.learning.words))if(w.independentCorrect>=3){w.securedAt=w.lastSeenAt||iso(Date.now());w.wordXPClaimed=true;}
      s.xpRulesVersion=1;
    }
    if(old.chapterRulesVersion!==1){
      // Completed fields are grandfathered. Unattributable old minutes are not fabricated.
      s.chapterRulesVersion=1;
      for(const a of Content.areas){const wins=Math.max(0,Math.min(2,s.campaign.wins-(a.checkpoint-2)));if(wins&&!s.story.clearedAreas.includes(a.id))chapterState(s,a.id).wins=wins;}
    }
    // Existing earned forms remain earned. They can be replayed from the growth panel.
    if(!Number.isInteger(old.dragon?.evolutionSeen))s.dragon.evolutionSeen=s.dragon.stage;
    // Keep the origin of an already-earned form when its future XP threshold rises.
    // Historical XP, forms and pending evolution scenes are never repriced.
    if(!s.dragon.growthOrigin||s.dragon.growthOrigin.stage!==s.dragon.stage||!Number.isFinite(s.dragon.growthOrigin.xp)||s.dragon.growthOrigin.xp<0||s.dragon.growthOrigin.xp>Content.dragonStages[s.dragon.stage].xp){
      const previous=[0,3000,8900,13400][s.dragon.stage],current=Content.dragonStages[s.dragon.stage].xp;
      s.dragon.growthOrigin={stage:s.dragon.stage,xp:old.growthRulesVersion===2?current:Math.min(s.dragon.xp,previous)};
    }
    s.growthRulesVersion=2;
    archiveOf(s);compactHistory(s);
    syncProgress(s);
    return s;
  }
  // Totals for history rolled out of the raw lists; recent events retain individual detail.
  function archiveBase(){
    return {version:1,answers:{records:0,battle:0,independent:0,correct:0,helped:0},days:{},words:{},parentEvidence:{version:1,weeks:{},unknownWeeks:{}},teaching:{events:0},support:{events:0,kinds:{}},
      sessions:{count:0,answers:0,independent:0,correct:0,teaching:0,victories:0,elapsedMs:0,legacyMs:0},
      duels:{count:0,correct:0,wrong:0,xpEarned:0,columns:['at','score','correct','wrong','target','beaten'],list:[],facts:{}}};
  }
  function archiveOf(s){
    const base=archiveBase(),record=value=>value&&typeof value==='object'&&!Array.isArray(value),old=record(s.archive)?s.archive:{};
    const a={...base,...old};
    for(const key of ['answers','teaching','support','sessions','duels'])a[key]={...base[key],...(record(old[key])?old[key]:{})};
    for(const key of ['days','words'])if(!record(a[key]))a[key]={};
    if(!record(old.parentEvidence)){
      a.parentEvidence={version:1,weeks:{},unknownWeeks:{}};
      // Old daily totals cannot identify each word's first qualifying check of a week.
      for(const [day,d] of Object.entries(a.days))if((d.gapChecks||0)>0||(d.answers>0&&!Number.isFinite(d.gapChecks))){
        const time=Date.parse(day+'T12:00:00');if(Number.isFinite(time))a.parentEvidence.unknownWeeks[weekKey(time)]=true;
      }
    }
    if(!record(a.parentEvidence.weeks))a.parentEvidence.weeks={};if(!record(a.parentEvidence.unknownWeeks))a.parentEvidence.unknownWeeks={};
    if(!record(a.support.kinds))a.support.kinds={};if(!Array.isArray(a.duels.list))a.duels.list=[];if(!record(a.duels.facts))a.duels.facts={};
    return s.archive=a;
  }
  function archiveDay(a,at){
    const time=Date.parse(at),key=Number.isFinite(time)?dayKey(time):'unknown';
    return a.days[key] ||= {answers:0,independent:0,correct:0,helped:0,reviews:0,reviewsCorrect:0,gapChecks:0,gapCorrect:0,timed:0,responseMs:0,fast:0,teaching:0};
  }
  function archiveWord(a,word){
    return a.words[word] ||= {answers:0,independent:0,correct:0,helped:0,firstAt:null,lastAt:null,wrong:{},positions:{start:0,middle:0,end:0,vowel:0,consonant:0},
      timed:0,responseMs:0,minMs:null,maxMs:null,fast:0,reviews:[0,0],gaps:{},teaching:0,support:0};
  }
  function rollAnswer(a,r){
    a.answers.records++;
    if(r.task!=='battle'||typeof r.target!=='string')return;
    const independent=!r.supported,correct=independent&&r.correct===true,d=archiveDay(a,r.at),w=archiveWord(a,r.target),time=Date.parse(r.at),last=Date.parse(w.lastAt);
    a.answers.battle++;if(independent)a.answers.independent++;else a.answers.helped++;if(correct)a.answers.correct++;
    for(const t of [d,w]){t.answers++;if(independent)t.independent++;else t.helped++;if(correct)t.correct++;}
    if(r.retentionCheck){d.reviews++;w.reviews[0]++;if(correct){d.reviewsCorrect++;w.reviews[1]++;}}
    // First answer after at least a day away: retention by gap length (1, 3, 7, 14, 30+ days).
    if(Number.isFinite(time)&&Number.isFinite(last)&&time-last>=DAY){
      const bucket=w.gaps[GAP_DAYS.filter(n=>time-last>=n*DAY).at(-1)] ||= [0,0];bucket[0]++;d.gapChecks++;if(correct){bucket[1]++;d.gapCorrect++;}
    }
    rollParentEvidence(a,r,w,last);
    w.firstAt ||= r.at;w.lastAt=r.at;
    if(independent&&r.timingValid!==false&&Number.isFinite(r.responseMs)&&r.responseMs>0){
      for(const t of [d,w]){t.timed++;t.responseMs+=r.responseMs;}
      w.minMs=w.minMs===null?r.responseMs:Math.min(w.minMs,r.responseMs);w.maxMs=Math.max(w.maxMs??0,r.responseMs);
    }
    if(quickAnswer(r)){d.fast++;w.fast++;}
    if(independent&&r.correct===false&&typeof r.firstResponse==='string'&&r.firstResponse!=='?'){
      const target=r.target,chosen=r.firstResponse;w.wrong[chosen]=(w.wrong[chosen]||0)+1;
      for(let i=0;i<Math.max(target.length,chosen.length);i++)if(target[i]!==chosen[i]){
        w.positions[i===0?'start':i>=target.length-1?'end':'middle']++;w.positions[/[aeiou]/.test(target[i]??chosen[i])?'vowel':'consonant']++;
      }
    }
  }
  function rollTeaching(a,e){a.teaching.events++;archiveDay(a,e.at).teaching++;if(typeof e.target==='string')archiveWord(a,e.target).teaching++;}
  function rollSupport(a,x){a.support.events++;a.support.kinds[x.kind]=(a.support.kinds[x.kind]||0)+1;if(typeof x.target==='string')archiveWord(a,x.target).support++;}
  function rollSession(a,x){
    const t=a.sessions;t.count++;for(const key of ['answers','independent','correct','teaching','victories','elapsedMs'])t[key]+=Number(x[key])||0;
    t.legacyMs+=x.timingVersion?Number(x.legacyElapsedMs)||0:Number(x.elapsedMs)||0;
  }
  function rollDuel(a,m){
    const t=a.duels;t.count++;t.correct+=Number(m.correct)||0;t.wrong+=Number(m.wrong)||0;t.xpEarned+=Number(m.xpEarned??m.correct)||0;
    t.list.push([m.finishedAt||m.startedAt||null,m.score??null,Number(m.correct)||0,Number(m.wrong)||0,m.target??null,m.beaten?1:0]);
    for(const x of Array.isArray(m.answers)?m.answers:[])if(Number.isFinite(x.a)&&Number.isFinite(x.b)){
      const fact=t.facts[Math.min(x.a,x.b)+'x'+Math.max(x.a,x.b)] ||= [0,0];fact[0]++;if(x.correct)fact[1]++;
    }
  }
  // Keep the newest raw entries; roll the oldest into the archive in order. Lists keep their identity.
  function compactHistory(s){
    const roll=(list,limit,into)=>{if(!Array.isArray(list)||list.length<=limit)return;const a=archiveOf(s);for(const item of list.splice(0,list.length-limit))into(a,item);};
    roll(s.campaign.battleRecords,HISTORY_LIMITS.answers,rollAnswer);roll(s.learning.teaching,HISTORY_LIMITS.teaching,rollTeaching);
    roll(s.learning.supportExposures,HISTORY_LIMITS.support,rollSupport);roll(s.sessions,HISTORY_LIMITS.sessions,rollSession);roll(s.math.records,HISTORY_LIMITS.duels,rollDuel);
    return s;
  }
  // Every answer ever given, including those rolled into the archive.
  function answerCount(s){return (s.archive?.answers?.records||0)+s.campaign.battleRecords.length;}
  function id(s, prefix) { return prefix + '-' + s.nextId++; }
  function shuffle(options, random=Math.random) {
    const a = [...options];
    for (let i=a.length-1;i>0;i--) { const j=Math.floor(random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
    return a;
  }
  function beginSession(s, now) {
    if (s.session && !s.session.completedAt) return s.session;
    s.session = {id:id(s,'session'),startedAt:iso(now),elapsedMs:0,targetMs:TARGET_MS,timingVersion:1,
      newWords:[],answers:0,independent:0,correct:0,teaching:0,victories:0,completedAt:null};
    return s.session;
  }
  function completeSession(s, now) {
    if (!s.session || s.session.completedAt) return;
    s.session.completedAt = iso(now);
    s.sessions.push(copy(s.session));compactHistory(s);
    s.activity = 'summary';
  }
  function dayKey(now){const d=new Date(now);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
  function weekKey(now){const d=new Date(now);d.setDate(d.getDate()-(d.getDay()+6)%7);return dayKey(d.getTime());}
  function rollParentEvidence(a,r,w,last){
    if(!Content.words.some(item=>item.w===r.target)||r.timingValid===false||r.supportReasons?.includes('interrupted-exposure'))return;
    const time=Date.parse(r.at);if(!Number.isFinite(time))return;
    const week=r.retentionWeek||weekKey(time),e=a.parentEvidence;
    const gap=r.retentionGapMs;
    if(!Object.hasOwn(r,'retentionGapMs')){
      // Answer timestamps alone cannot rule out intervening demo/assessment exposure
      // or time spent away with an already shown question. Do not invent a gap snapshot.
      if((Number.isFinite(last)&&time-last>=DAY)||r.previouslyEncountered)e.unknownWeeks[week]=true;
      return;
    }
    if(!Number.isFinite(gap)||gap<DAY)return;
    const correct=r.correct===true&&!r.supported,words=e.weeks[week] ||= {};
    // First check per word per local Monday–Sunday week: retries cannot repair the score.
    if(!Object.hasOwn(words,r.target))words[r.target]=correct?1:0;
    if(correct&&gap>=7*DAY)w.kept7At ||= r.at;
    if(correct&&gap>=30*DAY)w.kept30At ||= r.at;
  }
  function dailyCorrect(s,target,now){const d=s.learning.dailyPractice[target];return d?.day===dayKey(now)?d.correct:0;}
  function recordDailyCorrect(s,target,now){
    // One latest local date per word, capped at three: bounded independently of raw history.
    s.learning.dailyPractice[target]={day:dayKey(now),correct:Math.min(3,dailyCorrect(s,target,now)+1)};
  }
  function eligibleTime(s,key){const d=s.timing.days[key]||{};return (d.practice||0)+(d.math||0)+(s.expedition?.riddleDays?.[key]||0);}
  function bonusProgress(s,now=Date.now()){
    const activeMs=eligibleTime(s,dayKey(now));
    // Count local calendar days, including across daylight-saving changes. A gap
    // does not erase the other qualifying days in this seven-day window.
    let previousDays=0;const date=new Date(now);
    for(let ago=1;ago<=6;ago++){
      const key=dayKey(new Date(date.getFullYear(),date.getMonth(),date.getDate()-ago,12).getTime());
      if(eligibleTime(s,key)>=TARGET_MS)previousDays++;
    }
    return {activeMs,active:activeMs>=TARGET_MS,multiplier:activeMs>=TARGET_MS?XP_MULTIPLIER:1,remainingMs:Math.max(0,TARGET_MS-activeMs),chapters:s.story.dailyChapters?.[dayKey(now)]||0,
      practiceDays:previousDays+(activeMs>=TARGET_MS?1:0),consistencyXP:Math.min(XP_REWARDS.consistencyMax,previousDays*XP_REWARDS.consistencyPerDay),consistencyEarned:s.rewards.xpDays[dayKey(now)]?.consistency||0};
  }
  // While Pip waits for his growth story, ordinary XP stops at the hold (44,000); the story's own XP stops one
  // short of the next form, and only its last right answer (`final`) takes Pip there (12 November 2026).
  function xpRoom(s,kind,final){
    const G=Adventure.pipGate(s);if(!G||G.holdXP==null)return Infinity;
    const cap=kind==='growth'?(final?Infinity:Content.dragonStages[G.stage].xp-1):G.holdXP;
    return Math.max(0,cap-(s.dragon.xp||0));
  }
  function awardXP(s,base,kind,now,{boost=false,trackBattle=true,final=false}={}){
    let extra=boost&&bonusProgress(s,now).active?Math.round(base*XP_MULTIPLIER)-base:0,amount=base+extra;
    const room=xpRoom(s,kind,final);if(amount>room){amount=room;extra=Math.max(0,Math.min(extra,amount-base));base=amount-extra;}
    const story=kind==='growth'&&final?Adventure.growthOf(Adventure.of(s).current?.missionId):null;
    if(story&&story.dragon!=='jet')amount=Math.max(amount,Content.dragonStages[story.stage].xp-(s.dragon.xp||0));
    s.dragon.xp+=amount;
    const day=s.rewards.xpDays[dayKey(now)] ||= {total:0,boost:0};day.total+=amount;day.boost+=extra;day[kind]=(day[kind]||0)+base;
    // Jet's growth story (7 December 2026): its last right answer tops Jet up to his new form, like Pip's stories.
    if(story?.dragon==='jet'&&Content.jet){const need=Content.jet.stages[story.stage].xp-Adventure.jetRawXP(s);if(need>0)s.rewards.jetBonus=(s.rewards.jetBonus||0)+need;}
    if(trackBattle&&s.battle&&!s.battle.demo)s.battle.xpEarned=(s.battle.xpEarned||0)+amount;
    return amount;
  }
  function cleanDragonName(name){return typeof name==='string'?Array.from(name.replace(/[\u0000-\u001f\u007f<>]/g,'').replace(/\s+/g,' ').trim()).slice(0,18).join(''):'';}
  function nameDragon(s,name){if(s.dragon.stage<1)return false;const clean=cleanDragonName(name);if(!clean)return false;s.dragon.name=clean;s.dragon.named=true;return true;}
  function beginEvolution(s,{replay=false}={}){
    if(s.dragon.evolution)return s.dragon.evolution;
    if(s.battle&&!s.battle.resolved||s.math.round&&s.math.round.status!=='result')return null;
    const stage=replay?s.dragon.stage:s.dragon.evolutionSeen+1;
    if(stage<1||stage>s.dragon.stage)return null;
    return s.dragon.evolution={stage,phase:'intro',replay,returnTo:s.screen==='campaignMap'?'map':'activity'};
  }
  function advanceEvolution(s){
    const scene=s.dragon.evolution;if(!scene)return false;
    const phases=['intro','charge','reveal','read'],i=phases.indexOf(scene.phase);
    if(i<0||i===phases.length-1)return false;
    scene.phase=phases[i+1];return true;
  }
  function finishEvolution(s){
    const scene=s.dragon.evolution;if(!scene||scene.phase!=='read')return null;
    if(!scene.replay)s.dragon.evolutionSeen=Math.max(s.dragon.evolutionSeen,scene.stage);
    s.dragon.evolution=null;return scene;
  }
  function chapterState(s,areaId){return s.story.chapters[areaId] ||= {activeMs:0,wins:0,duels:0,attempts:0,correct:0};}
  function activeChapterState(s){return s.battle?.missionId?Adventure.stats(s,s.battle.missionId):s.battle?.reviewId?s.story.review: s.battle?.areaId?chapterState(s,s.battle.areaId):null;}
  function completeReviewChapter(s,now){
    const p=s.story.review;if(!s.battle?.reviewId||!p||p.completedAt||!s.battle.resolved||p.activeMs<TARGET_MS||p.wins<3||p.duels<1||s.math.round&&s.math.round.status!=='result')return;
    p.completedAt=iso(now);s.story.dailyChapters[dayKey(now)]=(s.story.dailyChapters[dayKey(now)]||0)+1;
    const accuracy=p.attempts?p.correct/p.attempts:0;p.accuracyXP=p.attempts>=10?(accuracy>=.9?XP_REWARDS.accuracyHigh:accuracy>=.8?XP_REWARDS.accuracyGood:0):0;
    if(p.accuracyXP)awardXP(s,p.accuracyXP,'accuracy',now);
    if(s.result){s.result.reviewJustComplete=true;s.result.xpEarned=s.battle.xpEarned||0;}
  }
  function readingXP(s,q,rec,w,now){
    // Speed XP rewards the pace the child chose. Automatic familiar-word speed-ups make reading
    // harder but do not change the approved XP calibration.
    const paceMs=Number.isFinite(q.chosenExposureMs)?q.chosenExposureMs:q.exposureMs;
    const key=String(paceMs),history=s.rewards.speedHistory[key] ||= [];
    if(!rec.supported){history.push(rec.correct);if(history.length>20)history.shift();}
    if(!rec.correct||rec.supported)return 0;
    const fast=!!w.securedAt&&paceMs!==null&&paceMs<=950&&rec.timingValid&&history.length===20&&history.filter(Boolean).length>=18;
    let xp=awardXP(s,XP_REWARDS.answer+(fast?XP_REWARDS.speed:0),'answers',now,{boost:true});rec.speedXP=fast?XP_REWARDS.speed:0;
    if(!w.wordXPClaimed){
      const trail=w.xpEvidence ||= [];
      if(!trail.length||s.learning.sequence-trail.at(-1).sequence>=3)trail.push({sequence:s.learning.sequence,battleId:s.battle.id});
      if(trail.length>3)trail.shift();
      if(trail.length===3&&new Set(trail.map(x=>x.battleId)).size>=2){w.wordXPClaimed=true;w.securedAt=iso(now);xp+=awardXP(s,XP_REWARDS.word,'words',now);rec.newWordXP=XP_REWARDS.word;}
    }else if(!w.retentionXPClaimed&&rec.retentionCheck&&now-Date.parse(w.securedAt)>=DAY&&(!w.lastHelpAt||now-Date.parse(w.lastHelpAt)>=DAY)){
      w.retentionXPClaimed=true;xp+=awardXP(s,XP_REWARDS.retention,'retention',now);rec.retentionXP=XP_REWARDS.retention;
    }
    return xp;
  }
  function awardDaily(s,now){
    const bonus=bonusProgress(s,now);
    if(!bonus.active||s.rewards.xpDays[dayKey(now)]?.daily)return;
    awardXP(s,DAILY_XP,'daily',now,{trackBattle:false});
    if(bonus.consistencyXP)awardXP(s,bonus.consistencyXP,'consistency',now,{trackBattle:false});
  }
  function recordRiddleTime(s,ms,now=Date.now()){
    const parts=Adventure.recordRiddleTime(s,ms,now);
    for(const part of parts)awardDaily(s,part.end-1);
    if(parts.length)syncProgress(s,now);
    return parts.reduce((sum,p)=>sum+p.ms,0);
  }
  function checkRiddle(s,now=Date.now(),options={}){
    const result=Adventure.check(s,now,options);
    if(result?.correct){
      const p=Adventure.of(s).current.puzzle,r=Adventure.stats(s).riddles[p.id];
      if(!result.assisted&&r.visits===1){
        awardDaily(s,now);
        p.xpEarned=awardXP(s,50,'riddles',now,{boost:true,trackBattle:false});r.xpEarned=p.xpEarned;
        syncProgress(s,now);
      }
    }
    return result;
  }
  // Story quests: reading a chapter to its last page earns 100 XP the first time; each question
  // answered (after any look-back) earns 50 XP once.
  function growthStory(s){return Adventure.isGrowth(Adventure.of(s).current?.missionId);}
  const STORY_FIRST_TRY_XP=50,STORY_RETRY_XP=10,STORY_CAREFUL_XP=50;
  function finishStoryReading(s,now=Date.now(),random=Math.random){
    const result=Adventure.finishReading(s,now,random);
    if(result?.first){awardDaily(s,now);const grow=growthStory(s);result.xpEarned=awardXP(s,100,grow?'growth':'riddles',now,{boost:!grow,trackBattle:false});Adventure.story(s).readXP=result.xpEarned;syncProgress(s,now);}
    return result;
  }
  function checkStory(s,now=Date.now(),expected){
    // Flying Jet (26 December 2026): the last right answer of chapter 22 opens his last form.
    const form=Adventure.jetFormAfter(Adventure.current(s)?.campaign),formOpen=form>0&&Adventure.jetFormOpen(s,form);
    const grow=growthStory(s),result=Adventure.checkStory(s,now,expected);
    // Reading safeguards (6 December 2026): 50 XP when right the first time, 10 after a look-back; a story part with every
    // question right the first time earns a 50 XP careful-reader bonus. Growth stories keep 50 XP for every answer.
    if(result?.correct&&result.firstSolve){awardDaily(s,now);const final=grow&&Adventure.growthRead(s);
      result.xpEarned=awardXP(s,grow||result.firstTry?STORY_FIRST_TRY_XP:STORY_RETRY_XP,grow?'growth':'riddles',now,{boost:!grow,trackBattle:false,final});if(final){result.grows=true;if(Adventure.growthOf(Adventure.of(s).current?.missionId)?.dragon==='jet')result.grower='jet';}
      Adventure.stats(s).storyQuestions[result.id].xpEarned=result.xpEarned;
      if(!grow&&result.careful&&!Adventure.of(s).current?.replay){result.bonusXp=awardXP(s,STORY_CAREFUL_XP,'riddles',now,{boost:true,trackBattle:false});}
      // Like Jet Grows Up, the story tops Jet up to his new form if he has less XP.
      if(form>0&&!formOpen&&Adventure.jetFormOpen(s,form)){const need=Content.jet.stages[form].xp-Adventure.jetRawXP(s);if(need>0)s.rewards.jetBonus=(s.rewards.jetBonus||0)+need;result.jetForm=form;}
      syncProgress(s,now);}
    return result;
  }
  // A tap on a story word is listening support: curriculum words are noted like other support, so their
  // review schedule notices the help, and later story fights practise the tapped words.
  function noteStoryTap(s,word,kind='sound',now=Date.now()){
    const key=Adventure.noteStoryTap(s,word,kind);
    if(key&&kind==='sound'&&byWord[key]&&s.learning.words[key])noteSupport(s,key,'story-tap',now);
    return key;
  }
  function checkMap(s,now=Date.now(),expected){
    const result=Adventure.checkMap(s,now,expected);
    if(result?.correct&&result.firstSolve){awardDaily(s,now);const earned=awardXP(s,50,'riddles',now,{boost:true,trackBattle:false});Adventure.stats(s).mapQuestions[result.id].xpEarned=earned;result.xpEarned=earned;syncProgress(s,now);}
    return result;
  }
  function grantParentXP(s,now=Date.now()){
    if(s.screen!=='parentDashboard')return 0;
    const amount=awardXP(s,1000,'parent',now,{trackBattle:false});syncProgress(s,now);return amount;
  }
  function recordTime(s,ms,category,now){
    if(!Number.isFinite(ms)||ms<=0||!['practice','math','assessment','demo','idle'].includes(category))return;
    let cursor=now-ms;
    while(cursor<now){
      const d=new Date(cursor),next=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1).getTime(),end=Math.min(now,next);
      const day=s.timing.days[dayKey(cursor)] ||= {practice:0,math:0,assessment:0,demo:0,idle:0};
      day[category]=(day[category]||0)+end-cursor;
      if(['practice','math'].includes(category))awardDaily(s,end-1);
      cursor=end;
    }
    if(category==='practice'||category==='math'){
      if(!s.timing.firstPracticeAt)s.timing.firstPracticeAt=iso(now-ms);
      if(s.session&&!s.session.completedAt)s.session.elapsedMs+=ms;
      if(s.battle&&!s.battle.demo&&!s.battle.finalEncounter&&(s.battle.missionId||s.battle.reviewId||!s.story.clearedAreas.includes(s.battle.areaId)))activeChapterState(s).activeMs+=ms;
    }
    syncProgress(s,now);
  }
  function addActiveTime(s,ms,now=Date.now()){
    if(s.session&&!s.session.completedAt&&['battle','teaching'].includes(s.activity)&&!s.battle?.demo)recordTime(s,ms,'practice',now);
  }
  function parentProgress(s,now=Date.now()){
    const totals={practice:0,math:0,assessment:0,demo:0,idle:0};
    for(const day of Object.values(s.timing.days))for(const key of Object.keys(totals))totals[key]+=day[key]||0;
    const sessions=new Map(s.sessions.map(x=>[x.id,x]));if(s.session)sessions.set(s.session.id,s.session);
    const past=s.archive?.answers||{},legacyMs=(s.archive?.sessions?.legacyMs||0)+[...sessions.values()].reduce((sum,x)=>sum+(x.timingVersion?x.legacyElapsedMs||0:x.elapsedMs||0),0);
    const records=s.campaign.battleRecords.filter(r=>r.task==='battle'),independent=records.filter(r=>!r.supported);
    return {totals,activeMs:totals.practice+totals.math+totals.assessment+totals.demo,today:s.timing.days[dayKey(now)]||{practice:0,math:0,assessment:0,demo:0,idle:0},legacyMs,
      days:Object.entries(s.timing.days).sort((a,b)=>b[0].localeCompare(a[0])),answers:(past.battle||0)+records.length,independent:(past.independent||0)+independent.length,correct:(past.correct||0)+independent.filter(r=>r.correct).length,
      wordSpeeds:wordSpeeds(s),
      storyChecks:Content.areas.filter(a=>s.story.scenes[a.id]).map(a=>({areaId:a.id,...s.story.scenes[a.id]})),
      introduced:Content.words.filter(x=>s.learning.words[x.w]?.introducedAt).length,practiced:Content.words.filter(x=>s.learning.words[x.w]?.practiceSuccesses>=2).length};
  }
  // Story adventures (reading riddles) keep their own save. Parents reads its time, never writes it.
  const RIDDLE_KEY='blitzword_story_pilot_v2';
  // Turtle Race keeps its own save; its time.days use the same shape as story riddle time.
  const RACE_KEY='blitzword_turtle_race_v1';
  function riddleTime(text,now=Date.now()){
    const empty={available:false,days:{},totalMs:0,todayMs:0,idleMs:0,unreadable:false};
    if(text===null||text===undefined)return empty;
    let saved;try{saved=JSON.parse(text);}catch{return {...empty,unreadable:true};}
    const time=saved&&typeof saved==='object'&&saved.time&&typeof saved.time==='object'?saved.time:null;
    if(!time)return {...empty,available:!!saved};
    const days={},source=time.days&&typeof time.days==='object'?time.days:{};
    for(const [key,ms] of Object.entries(source))if(/^\d{4}-\d{2}-\d{2}$/.test(key)&&Number.isSafeInteger(ms)&&ms>0)days[key]=Math.min(DAY,ms);
    const totalMs=Object.values(days).reduce((a,b)=>a+b,0);
    return {available:true,days,totalMs,todayMs:days[dayKey(now)]||0,idleMs:Number.isSafeInteger(time.idleMs)&&time.idleMs>0?time.idleMs:0,unreadable:false};
  }
  function quickAnswer(r){
    return r.task==='battle'&&r.correct===true&&!r.supported&&r.timingValid!==false&&
      Number.isFinite(r.exposureMs)&&r.exposureMs>0&&r.exposureMs<=950&&
      Number.isFinite(r.responseMs)&&r.responseMs>0&&r.responseMs<1500;
  }
  // Use the existing raw + archived evidence: the marker survives compaction and old saves.
  // It records a past quick answer, not mastery, and never exempts a word from review.
  function wordSpeeds(s){
    const seen=new Set(),counts=new Map(Content.words.map(({w})=>[w,{word:w,quickAnswers:s.archive?.words?.[w]?.fast||0}]));
    for(const r of s.campaign.battleRecords)if(r.task==='battle'&&counts.has(r.target)){seen.add(r.target);if(quickAnswer(r))counts.get(r.target).quickAnswers++;}
    return [...counts.values()].filter(r=>seen.has(r.word)||r.quickAnswers||s.learning.words[r.word]?.introducedAt||s.learning.words[r.word]?.observations||s.archive?.words?.[r.word]?.answers)
      .map(r=>({...r,quick:r.quickAnswers>0}));
  }
  const WORD_STATUS={new:'New',learning:'Learning',secured:'Secured',kept7:'Kept after 7 days',kept30:'Kept after 30 days'};
  function parentLearning(s,now=Date.now()){
    // Project the raw tail through the same reducers as compaction, without touching the save.
    const a=archiveOf({archive:copy(s.archive||archiveBase())});
    for(const r of s.campaign.battleRecords)rollAnswer(a,r);
    for(const r of s.learning.teaching)rollTeaching(a,r);
    for(const r of s.learning.supportExposures)rollSupport(a,r);
    const words=Content.words.map(item=>{
      const word=item.w,w=s.learning.words[word]||{},t=archiveWord(a,word),assessment=s.assessment.records.filter(r=>r.target===word);
      const seen=!!(w.introducedAt||w.observations||t.answers||t.teaching||t.support||assessment.length);
      const status=t.kept30At?'kept30':t.kept7At?'kept7':w.securedAt||w.wordXPClaimed?'secured':seen?'learning':'new';
      return {word,status,label:WORD_STATUS[status],quick:t.fast>0,quickAnswers:t.fast,answers:t.answers,independent:t.independent,correct:t.correct,helped:t.helped,
        teaching:t.teaching,support:t.support,wrong:copy(t.wrong),positions:copy(t.positions),timed:t.timed,averageMs:t.timed?t.responseMs/t.timed:null,minMs:t.minMs,maxMs:t.maxMs,
        introducedAt:w.introducedAt||null,firstAt:t.firstAt,securedAt:w.securedAt||null,kept7At:t.kept7At||null,kept30At:t.kept30At||null,lastAt:t.lastAt||w.lastSeenAt,
        dueAt:w.reviewStage>=0&&Number.isFinite(w.dueAt)?w.dueAt:null,reviewStage:w.reviewStage,archivedAnswers:s.archive?.words?.[word]?.answers||0,
        archivedTeaching:s.archive?.words?.[word]?.teaching||0,archivedSupport:s.archive?.words?.[word]?.support||0,assessmentAnswers:assessment.length};
    });
    const counts=Object.fromEntries(Object.keys(WORD_STATUS).map(key=>[key,words.filter(w=>w.status===key).length]));
    const mixups=words.flatMap(w=>Object.entries(w.wrong).map(([chosen,count])=>({word:w.word,chosen,count}))).sort((a,b)=>b.count-a.count||a.word.localeCompare(b.word)||a.chosen.localeCompare(b.chosen));
    const positions={start:0,middle:0,end:0,vowel:0,consonant:0};for(const w of words)for(const key of Object.keys(positions))positions[key]+=w.positions[key]||0;
    const slowest=words.filter(w=>w.timed>0).map(w=>({word:w.word,averageMs:w.averageMs,timed:w.timed})).sort((a,b)=>b.averageMs-a.averageMs||a.word.localeCompare(b.word));
    const weeks=[];const start=new Date(weekKey(now)+'T12:00:00');
    for(let i=0;i<12;i++){
      const date=new Date(start);date.setDate(start.getDate()-i*7);const key=dayKey(date.getTime()),checks=Object.values(a.parentEvidence.weeks[key]||{});
      const correct=checks.filter(v=>v===1).length,unknown=!!a.parentEvidence.unknownWeeks[key];
      weeks.push({week:key,words:checks.length,correct,unknown,rate:checks.length&&!unknown?correct/checks.length:null});
    }
    return {words,counts,mixups,positions,slowest,weeks,archivedAnswers:s.archive?.answers?.battle||0};
  }
  function parentWordHistory(s,word){
    if(!Content.words.some(item=>item.w===word))return [];
    const events=[];
    for(const r of [...s.campaign.battleRecords,...s.assessment.records])if(r.target===word)events.push({at:r.at,kind:r.task==='battle'?'Practice':r.task==='demoBattle'?'Demo':'Reading check',
      outcome:r.supported?'Helped / practice':r.correct===true?'Correct':'Incorrect',chosen:r.firstResponse||null,responseMs:!r.supported&&r.timingValid!==false&&Number.isFinite(r.responseMs)&&r.responseMs>0?r.responseMs:null,gapMs:r.retentionGapMs??null});
    for(const r of s.learning.teaching)if(r.target===word)events.push({at:r.at,kind:'Teaching',outcome:r.replay?'Replayed example':'Example',responseMs:null});
    for(const r of s.learning.supportExposures)if(r.target===word)events.push({at:r.at,kind:'Help',outcome:r.kind||'Help',responseMs:null});
    return events.sort((a,b)=>(Date.parse(b.at)||0)-(Date.parse(a.at)||0));
  }
  function isSessionDue(s) { return !!s.session && !s.session.completedAt && s.session.elapsedMs >= s.session.targetMs; }
  function getQuestion(s) { return s.activity === 'assessment' ? s.assessment.progress?.question : s.battle?.question; }
  // Rotating wrong answers (point 2). A drawn set must stop first-letter, last-letter and length guessing,
  // give no one-letter giveaway, and never leave the target as the plain "middle" option.
  function editDistance(a,b){ // insert, delete, substitute, or swap two neighbouring letters: one edit each
    const d=Array.from({length:a.length+1},(_,i)=>Array.from({length:b.length+1},(_,j)=>i===0?j:j===0?i:0));
    for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){
      d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
      if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);
    }
    return d[a.length][b.length];
  }
  // Align whole words for correction. Prefer substitutions on ties so a swapped
  // pair stays in two adjacent columns; a missing/extra letter gets an empty slot.
  function correctionLetters(chosen,target){
    const d=Array.from({length:chosen.length+1},()=>Array(target.length+1).fill(0));
    for(let i=chosen.length;i>=0;i--)for(let j=target.length;j>=0;j--){
      if(i===chosen.length)d[i][j]=target.length-j;
      else if(j===target.length)d[i][j]=chosen.length-i;
      else d[i][j]=Math.min(d[i+1][j+1]+(chosen[i]===target[j]?0:1),d[i+1][j]+1,d[i][j+1]+1);
    }
    const cells=[];let i=0,j=0;
    while(i<chosen.length||j<target.length){
      let a='',b='';
      if(i<chosen.length&&j<target.length&&d[i][j]===d[i+1][j+1]+(chosen[i]===target[j]?0:1)){a=chosen[i++];b=target[j++];}
      else if(i<chosen.length&&d[i][j]===d[i+1][j]+1)a=chosen[i++];
      else b=target[j++];
      cells.push({chosen:a,target:b,different:a!==b});
    }
    return cells;
  }
  // Chance that picking the option most like the other three finds the target (ties split evenly).
  function middleGuess(options,target){
    const totals=options.map(o=>options.reduce((n,p)=>n+editDistance(o,p),0)),low=Math.min(...totals),tied=options.filter((o,i)=>totals[i]===low);
    return tied.includes(target)?1/tied.length:0;
  }
  // The target's first letter, last letter, both together and length each match at least two of the four options.
  function shapeClues(options,target){
    const count=fn=>options.filter(fn).length,first=target[0],last=target.at(-1);
    return count(o=>o[0]===first)>=2&&count(o=>o.at(-1)===last)>=2&&count(o=>o[0]===first&&o.at(-1)===last)>=2&&count(o=>o.length===target.length)>=2;
  }
  function oneLetterGiveaway(options,target){
    const others=options.filter(o=>o!==target);
    return [...target].some((letter,i)=>!others.some(o=>o[i]===letter));
  }
  function fairChoice(options,target){
    if(target.length===1)return options.every(o=>o.length===1)&&middleGuess(options,target)<=.5;
    return shapeClues(options,target)&&!oneLetterGiveaway(options,target)&&middleGuess(options,target)<=.5;
  }
  const choiceCache=new Map();
  // Draw from the fairest sets (middle guess at most one in three) when a word has two or more, otherwise from every fair set.
  function choiceSets(item){
    if(!Array.isArray(item.pool))return null;
    const key=item.w+'|'+item.pool.join(' ');
    if(choiceCache.has(key))return choiceCache.get(key);
    const all=[],p=item.pool;
    for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)for(let k=j+1;k<p.length;k++){
      const set=[p[i],p[j],p[k]],options=[item.w,...set];
      if(fairChoice(options,item.w))all.push({set,guess:middleGuess(options,item.w)});
    }
    const best=all.filter(x=>x.guess<=1/3+1e-9),sets=best.length>=2?best:all;
    choiceCache.set(key,sets);return sets;
  }
  function chooseOptions(item,random=Math.random){
    const sets=choiceSets(item);
    if(!sets||!sets.length)return shuffle(item.d,random);
    const pick=sets[Math.min(sets.length-1,Math.floor(random()*sets.length))];
    return shuffle([item.w,...pick.set],random);
  }
  function makeQuestion(s,item,now,random,extra={}) {
    return {id:id(s,'answer'),target:item.w,options:chooseOptions(item,random),phase:'ready',
      exposureMs:practiceExposure(s),wordViewedMs:0,responseMs:0,
      supportReasons:[],answeredAt:null,correct:null,needsTeaching:false,...extra};
  }
  const SPEEDS=[{id:'crawl',name:'Crawl',ms:null},{id:'walk',name:'Walk',ms:1800},{id:'stride',name:'Stride',ms:1500},{id:'jog',name:'Jog',ms:1200},{id:'run',name:'Run',ms:950},{id:'ride',name:'Ride',ms:600},{id:'fly',name:'Fly',ms:350}];
  function speedChoices(s){
    return SPEEDS.map(mode=>({...mode,locked:['ride','fly'].includes(mode.id)&&(s.dragon.stage<3||!s.story.chapterComplete||s.entitlements?.expansion!==true)}));
  }
  function practiceExposure(s){
    if(s.settings.selfPaced)return null;
    const selected=speedChoices(s).find(mode=>mode.id===s.settings.speed&&!mode.locked);
    return selected?selected.ms:s.assessment.exposure;
  }
  function chooseSpeed(s,speed){
    // null returns to the reading-check calibration (the older self-paced checkbox).
    const choice=speed===null?{id:null}:speedChoices(s).find(mode=>mode.id===speed&&!mode.locked);
    if(!choice)return false;
    const before=practiceExposure(s);
    s.settings.speed=speed;s.settings.selfPaced=speed==='crawl';
    if(before!==practiceExposure(s))s.learning.speedPractice={exposureMs:practiceExposure(s),recent:[],sinceOffer:0};
    if(s.result?.speedSuggestion?.status==='pending')s.result.speedSuggestion.status='dismissed';
    // The saved question keeps its original exposure. A choice applies to new questions only.
    return true;
  }
  function recordSpeedPractice(s,r){
    const exposureMs=practiceExposure(s);
    // New evidence only: old answers do not reliably say whether the word was familiar then.
    if(!s.learning.speedPractice||s.learning.speedPractice.exposureMs!==exposureMs)s.learning.speedPractice={exposureMs,recent:[],sinceOffer:0};
    if(r.task!=='battle'||r.supported||!r.timingValid||!r.familiarBefore||r.exposureMs!==exposureMs)return;
    const p=s.learning.speedPractice;
    p.recent.push({target:r.target,correct:r.correct});p.recent=p.recent.slice(-20);p.sinceOffer=Math.min(20,p.sinceOffer+1);
  }
  function speedSuggestion(s){
    const p=s.learning.speedPractice,ms=practiceExposure(s);
    if(!p||p.exposureMs!==ms||p.recent.length<20||p.sinceOffer<20)return null;
    const correct=p.recent.filter(r=>r.correct).length;
    const direction=correct<16?'slower':correct>18?'faster':null;
    if(!direction)return null;
    if(direction==='slower'){
      const misses={};for(const r of p.recent)if(!r.correct)misses[r.target]=(misses[r.target]||0)+1;
      // When one or two words explain most errors, keep correction/teaching first.
      if(Object.values(misses).sort((a,b)=>b-a).slice(0,2).reduce((a,b)=>a+b,0)>=(20-correct)*.6)return null;
    }
    const modes=speedChoices(s).filter(mode=>!mode.locked),duration=mode=>mode.ms??Infinity;
    const current=ms??Infinity;
    const choice=direction==='faster'?modes.find(mode=>duration(mode)<current):modes.filter(mode=>duration(mode)>current).at(-1);
    return choice?{fromMs:ms,to:choice.id,name:choice.name,direction,correct,total:20,status:'pending'}:null;
  }
  function respondSpeedSuggestion(s,accept){
    const offer=s.result?.speedSuggestion;
    if(s.activity!=='result'||!s.battle?.resolved||!offer||offer.status!=='pending'||offer.fromMs!==practiceExposure(s))return false;
    if(accept&&!chooseSpeed(s,offer.to))return false;
    offer.status=accept?'accepted':'declined';return true;
  }
  // This is a tuning band, not a claim that an exact error rate proves learning.
  // 2 October 2026: the family reported the 80–90% band was still too easy; 75–85% keeps a
  // 32-HP battle with ten hearts winnable (about 30% defeat risk at 80% accuracy).
  const ADAPTIVE_RULES=Object.freeze({low:.75,high:.85,window:20,minSample:10});
  // Exposure is the second difficulty axis. Familiar words (two or more unaided correct answers)
  // flash one ladder step faster for each challenge step; new and still-unfinished words keep the
  // chosen pace. Steps rise only after sustained success above the band and fall after support.
  const CHALLENGE_PACE=Object.freeze({ladder:[1800,1500,1200,950,800,650,500],stepUpAfter:10,stepDownAfter:5});
  function cleanChallengePace(value){
    if(!value||typeof value!=='object')return null;
    const whole=(v,max)=>Number.isSafeInteger(v)?Math.max(0,Math.min(max,v)):0;
    return {steps:whole(value.steps,CHALLENGE_PACE.ladder.length-1),since:whole(value.since,1000)};
  }
  function challengeExposure(base,steps){
    if(base===null||base===undefined||!steps)return base;
    const ladder=CHALLENGE_PACE.ladder;let start=-1;
    // Start from the ladder position at or slower than the current pace, then step faster.
    for(let i=0;i<ladder.length;i++)if(ladder[i]>=base)start=i;
    return Math.min(base,ladder[Math.min(ladder.length-1,start+steps)]);
  }
  function familiarWord(word){return !!word&&(!!word.familiar||(word.independentCorrect||0)>=2);}
  function updateChallengePace(s){
    const pace=s.learning.challengePace||={steps:0,since:0},challenge=adaptiveChallenge(s);
    pace.since=Math.min(1000,pace.since+1);
    if(challenge.mode==='stretch'&&pace.since>=CHALLENGE_PACE.stepUpAfter&&pace.steps<CHALLENGE_PACE.ladder.length-1){pace.steps++;pace.since=0;}
    else if(challenge.mode==='support'&&pace.since>=CHALLENGE_PACE.stepDownAfter&&pace.steps>0){pace.steps--;pace.since=0;}
  }
  function challengePaceSummary(s){
    const steps=s.learning.challengePace?.steps||0,base=practiceExposure(s);
    return {steps,baseMs:base,familiarMs:challengeExposure(base,steps),selfPaced:base===null};
  }
  function adaptiveChallenge(s) {
    const records=s.campaign.battleRecords.filter(r=>r.task==='battle'&&r.timingValid!==false&&
      typeof r.correct==='boolean'&&(!r.supported||r.supportReasons?.includes('help-request'))).slice(-ADAPTIVE_RULES.window);
    const success=r=>r.correct&&!r.supported;
    const correct=records.filter(success).length,total=records.length,accuracy=total?correct/total:null;
    // A short run of struggle slows introductions promptly; a single miss never does.
    const recent=records.slice(-5),struggling=recent.length===5&&recent.filter(success).length<=2;
    const mode=struggling||total>=ADAPTIVE_RULES.minSample&&accuracy<ADAPTIVE_RULES.low?'support':
      total>=ADAPTIVE_RULES.minSample&&accuracy>ADAPTIVE_RULES.high?'stretch':'steady';
    return {mode,correct,total,accuracy,activeLimit:mode==='support'?2:mode==='stretch'?6:4,
      low:ADAPTIVE_RULES.low,high:ADAPTIVE_RULES.high};
  }
  // Open words: introduced in practice but not yet secured (the Parents dashboard calls them "Learning").
  // New words wait while this many are open; the game then finishes open words first (28 October 2026).
  const OPEN_WORD_CAP=15;
  const openWord=w=>!!w?.introducedAt&&!w.familiar&&!w.securedAt&&!w.wordXPClaimed;
  function openWords(s){return Content.words.filter(item=>openWord(s.learning.words[item.w])).length;}
  function selectPracticeWord(s,now) {
    const L=s.learning,recent=L.recent.slice(-2),challenge=adaptiveChallenge(s);
    const eligible=item=>!recent.includes(item.w)&&L.sequence>=L.words[item.w].eligibleAfter;
    const leastRecent=(a,b)=>L.words[a.w].lastSequence-L.words[b.w].lastSequence;
    const pick=(item,practiceKind)=>({item,practiceKind,challengeMode:challenge.mode});
    // Learning can move ahead of the story. All candidates retain reviewed choices and teaching.
    const introduced=Content.words.filter(item=>L.words[item.w].introducedAt);
    const unfinished=introduced.filter(item=>L.words[item.w].practiceSuccesses<2);
    const available=introduced.filter(eligible).sort(leastRecent);
    const due=available.filter(item=>L.words[item.w].reviewStage>=0&&L.words[item.w].dueAt<=now);
    const repair=available.find(item=>L.words[item.w].practiceSuccesses<2&&
      L.words[item.w].lastHelpAt&&L.words[item.w].dueAt<=now);
    if(repair)return pick(repair,'repair');
    // Reserve at least one in three turns for actual due reviews, including words learned ahead.
    if(due.length&&L.sequence%3===2)return pick(due[0],'review');
    // Story quests pre-teach the next chapter's words (2 November 2026): in two turns of three (one in two
    // while struggling) the fight shows one of them. Unseen ones open even when the open-word cap is reached,
    // but no more than three (two while struggling) are unfinished at once.
    const focus=(Adventure.focusWords?.(s)||[]).map(w=>byWord[w]).filter(item=>item&&L.words[item.w]);
    if(focus.length&&(challenge.mode==='support'?L.sequence%2===0:L.sequence%3!==2)){
      const ready=focus.filter(eligible),fresh=ready.filter(item=>!L.words[item.w].introducedAt);
      const learning=focus.filter(item=>L.words[item.w].introducedAt&&L.words[item.w].practiceSuccesses<2).length;
      if(fresh.length&&learning<(challenge.mode==='support'?2:3))return pick(fresh[0],'story-new');
      const seen=ready.filter(item=>L.words[item.w].introducedAt)
        .sort((a,b)=>(L.words[a.w].practiceSuccesses>=2)-(L.words[b.w].practiceSuccesses>=2)||leastRecent(a,b));
      if(seen.length)return pick(seen[0],'story');
    }
    const practice=available.filter(item=>L.words[item.w].practiceSuccesses<2);
    const unseen=Content.words.find(item=>!L.words[item.w].introducedAt&&eligible(item));
    const capped=introduced.filter(item=>openWord(L.words[item.w])).length>=OPEN_WORD_CAP;
    const introduce=()=>unseen&&!capped&&unfinished.length<challenge.activeLimit;
    // Above the band, open new words more often; below it, finish the small active set first.
    const newTurn=challenge.mode==='stretch'?L.sequence%3!==2:challenge.mode==='support'?L.sequence%6===0:L.sequence%2===0;
    if(introduce()&&newTurn)return pick(unseen,'new');
    if(practice.length)return pick(practice[0],'practice');
    if(capped){
      // Too many open words: one turn in three finishes an open word (the one with most evidence, earliest
      // in the curriculum), one is a due review, and one is an easier secured word so battles stay winnable.
      const order=Object.fromEntries(Content.words.map((item,i)=>[item.w,i]));
      // First the words this answer could secure now (spaced, and not all earlier evidence from this battle).
      const ready=w=>{const t=w.xpEvidence||[];return t.length>=2&&L.sequence-t.at(-1).sequence>=3&&new Set([...t.slice(-2).map(x=>x.battleId),s.battle?.id]).size>=2;};
      const finish=available.filter(item=>openWord(L.words[item.w]))
        .sort((a,b)=>ready(L.words[b.w])-ready(L.words[a.w])||(L.words[b.w].xpEvidence?.length||0)-(L.words[a.w].xpEvidence?.length||0)||order[a.w]-order[b.w]);
      const easy=available.filter(item=>!openWord(L.words[item.w]))
        .sort((a,b)=>dailyCorrect(s,a.w,now)-dailyCorrect(s,b.w,now)||leastRecent(a,b));
      if(L.sequence%3===1&&easy.length)return pick(easy[0],'easy');
      if(finish.length)return pick(finish[0],'finish');
      if(easy.length)return pick(easy[0],'easy');
    }
    if(introduce()&&(challenge.mode!=='support'||!unfinished.length))return pick(unseen,'new');
    if(due.length)return pick(due[0],'review');
    // Recovery and finite-curriculum fallback only: never select easy not-due words ahead of new work.
    // Prefer those not yet checked today and never shorten exposure to manufacture errors.
    const comfort=available.filter(item=>L.words[item.w].practiceSuccesses>=2)
      .sort((a,b)=>dailyCorrect(s,a.w,now)-dailyCorrect(s,b.w,now)||leastRecent(a,b));
    if(comfort.length)return pick(comfort[0],'comfort');
    // At the start, two words cannot supply two DISTINCT intervening answers after help.
    if(unseen&&!capped)return pick(unseen,'spacing');
    // Capped: spacing never opens another word; reuse the least recent introduced word instead.
    const spaced=capped?introduced.filter(item=>!recent.includes(item.w)).sort(leastRecent):[];
    if(spaced.length)return pick(spaced[0],openWord(L.words[spaced[0].w])?'finish':'easy');
    if(available.length)return pick(available[0],'practice');
    throw new Error('No eligible reviewed word');
  }
  function enemyChoices(s,health=s.campaign.enemyStrength||3) {
    const recent=(s.campaign.enemyHistory||[]).slice(-2).map(entry=>entry.enemyId);
    // Old saves had only Thornling. Avoid it immediately after their saved encounter too.
    if(s.battle)recent.push(s.battle.enemyId||'thornling');
    const roster=Content.enemiesForHealth(Math.max(3,health));
    const recentFamilies=recent.map(id=>Content.enemyAt(id).family);
    const fresh=roster.filter(enemy=>!recent.includes(enemy.id)&&!recentFamilies.includes(enemy.family));
    const different=roster.filter(enemy=>enemy.family!==Content.enemyAt(s.battle?.enemyId).family);
    const choices=fresh.length?fresh:different.length?different:roster;
    const history=(s.campaign.enemyHistory||[]).map(entry=>entry.enemyId);
    const families=history.map(id=>Content.enemyAt(id).family);
    const visits=s.campaign.enemyVisits||{},familyVisits=family=>Object.entries(visits).reduce((sum,[id,n])=>sum+(Content.enemyAt(id).family===family?n:0),0);
    return choices.sort((a,b)=>familyVisits(a.family)-familyVisits(b.family)||families.lastIndexOf(a.family)-families.lastIndexOf(b.family)||
      (visits[a.id]||0)-(visits[b.id]||0)||history.lastIndexOf(a.id)-history.lastIndexOf(b.id));
  }
  function enemyScale(health) { return .78 + .65*(1-Math.exp(-(Math.max(3,health)-3)/5)); }
  function currentChapter(s){return Content.chapters.find(chapter=>!s.story.completedChapters.includes(chapter.id))||Content.chapters.at(-1);}
  function chapterLocation(s,areaId=null){
    const campaign=areaId?Content.chapters.find(c=>c.id===Content.areas.find(a=>a.id===areaId)?.chapterId):currentChapter(s);
    const areas=Content.areas.filter(a=>a.chapterId===campaign.id);
    const area=areas.find(a=>a.id===areaId)||areas.find(a=>!s.story.clearedAreas.includes(a.id))||areas.at(-1);
    return {campaign,area,campaignNumber:Content.chapters.indexOf(campaign)+1,chapterNumber:areas.indexOf(area)+1,total:areas.length,cleared:areas.filter(a=>s.story.clearedAreas.includes(a.id)).length};
  }
  function ensureStoryReading(scene,random=Math.random){
    if(scene.reading)return scene.reading;
    const content=Content.chapterStories[scene.areaId],check=content?.check;
    if(!check)return null;
    // Snapshot the sentence and order once; reopening a save must never redraw the pair.
    return scene.reading={version:1,sentence:content.sentence,untaughtWord:check.untaughtWord,
      options:shuffle([check.match,check.other],random),match:check.match,
      firstChoice:null,correct:null,answeredAt:null,listenedSentence:!!scene.helped,listenedWords:[],pictureUnavailable:false};
  }
  function beginChapterStory(s,now){
    if(s.battle?.missionId)return false;
    if(s.story.scene){ensureStoryReading(s.story.scene);s.activity='chapterStory';return true;}
    const b=s.battle,area=Content.areas.find(a=>a.id===b?.areaId),index=Content.areas.indexOf(area);
    // The initial guided battle keeps its approved short introduction. Never interrupt a saved question.
    if(!b||b.demo||b.finalEncounter||b.reviewId||b.resolved||b.question||b.turn||index<=0||!s.story.clearedAreas.includes(Content.areas[index-1].id)||s.story.scenes[area.id]||s.story.clearedAreas.includes(area.id))return false;
    s.story.scene={areaId:area.id,battleId:b.id,phase:'intro',introHeard:false,helped:false,startedAt:iso(now)};
    ensureStoryReading(s.story.scene);s.activity='chapterStory';return true;
  }
  function noteStoryHelp(s,kind){
    const scene=s.story.scene,q=scene?.reading;
    if(s.activity!=='chapterStory'||scene?.phase!=='read'||!q)return false;
    if(kind==='sentence')q.listenedSentence=true;
    else if(kind===q.untaughtWord){if(!q.listenedWords.includes(kind))q.listenedWords.push(kind);}
    else return false;
    scene.helped=true;return true;
  }
  function saveStoryResult(s,scene,now,completed=false){
    const q=scene.reading;
    return s.story.scenes[scene.areaId]={readingVersion:q.version,sentence:q.sentence,options:[...q.options],
      match:q.match,firstChoice:q.firstChoice,correct:q.correct,answeredAt:q.answeredAt,
      helped:!!scene.helped,listenedSentence:q.listenedSentence,listenedWords:[...q.listenedWords],
      pictureUnavailable:q.pictureUnavailable,completedAt:completed?iso(now):null};
  }
  function answerChapterStory(s,picture,now){
    const scene=s.story.scene,q=scene?.reading;
    if(s.activity!=='chapterStory'||scene?.phase!=='read'||!q||q.answeredAt||!q.options.includes(picture))return null;
    q.firstChoice=picture;q.correct=picture===q.match;q.answeredAt=iso(now);scene.phase='feedback';
    return saveStoryResult(s,scene,now);
  }
  function storyPictureFailed(s,now){
    const scene=s.story.scene,q=scene?.reading;
    if(s.activity!=='chapterStory'||scene?.phase!=='read'||!q)return false;
    // An unavailable pair is not a wrong answer. Continue without inventing a result.
    q.pictureUnavailable=true;scene.phase='feedback';saveStoryResult(s,scene,now);return true;
  }
  function advanceChapterStory(s,now){
    const scene=s.story.scene;if(!scene||s.activity!=='chapterStory')return false;
    if(scene.phase==='intro'){if(!scene.introHeard)return false;ensureStoryReading(scene);scene.phase='read';return true;}
    if(scene.phase!=='feedback'||!scene.reading||!scene.reading.answeredAt&&!scene.reading.pictureUnavailable)return false;
    saveStoryResult(s,scene,now,true);s.story.scene=null;s.activity='battle';return true;
  }
  function chapterProgress(s) {
    const chapter=currentChapter(s);
    return {found:chapter.words.filter(word=>s.learning.words[word]?.introducedAt).length,
      goal:chapter.words.length,checkpoint:s.campaign.checkpointWins/2,
      nextCheckpoint:s.campaign.wins-s.campaign.checkpointWins};
  }
  function areaProgress(s,area) {
    const total=area.words.length,p=chapterState(s,area.id),complete=s.story.clearedAreas.includes(area.id);
    return {introduced:area.words.filter(word=>s.learning.words[word]?.introducedAt).length,
      reliable:area.words.filter(word=>(s.learning.words[word]?.practiceSuccesses||0)>=2).length,
      required:Math.ceil(total*.8),total,wins:p.wins,secured:p.wins>=3,activeMs:p.activeMs,duels:p.duels,
      complete,remainingMs:Math.max(0,TARGET_MS-p.activeMs)};
  }
  function dragonProgress(s,now=Date.now()){
    const xp=s.dragon.xp||0,stage=s.dragon.stage,next=Content.dragonStages[stage+1]||null;
    const start=s.dragon.growthOrigin?.stage===stage?s.dragon.growthOrigin.xp:Content.dragonStages[stage].xp,fraction=next?Math.max(0,Math.min(1,(xp-start)/(next.xp-start))):1;
    const steps=next?Math.min(9,Math.floor(Math.max(0,xp-start)/((next.xp-start)/10))):10,nextStepXP=next?start+(next.xp-start)*(steps+1)/10:null;
    const activeMs=Object.values(s.timing.days).reduce((sum,d)=>sum+(d.practice||0)+(d.math||0),0);
    return {xp,stage,current:Content.dragonStages[stage],next,remaining:next?Math.max(0,next.xp-xp):0,activeMs,
      minutesRemaining:0,daysRemaining:0,elapsedDays:0,
      fraction,startXP:start,steps,nextStepXP,stepRemaining:next?Math.ceil(Math.max(0,nextStepXP-xp)):0,
      growthStory:Adventure.growthDue(s)&&Adventure.gate(s)?.dragon!=='jet',
      // Enough XP for the next form, but its story gate is not open yet (Pip Learns to Fly waits for chapter 9).
      storyWait:next&&xp>=next.xp&&!Adventure.growthDue(s)&&Adventure.pipGate(s)?.stage===stage+1?Adventure.pipGate(s).wait||null:null};
  }
  // Jet's growth (7 December 2026): his own XP from 5 December, his forms and his story gate.
  function jetProgress(s){
    const J=Content.jet;if(!J)return null;
    const xp=Adventure.jetXP(s),stage=Adventure.jetStage(s),current=J.stages[stage],next=J.stages[stage+1]||null;
    // `def`: the story gate as decided (content); `g`: the same gate with its story loaded in this build.
    const def=(Content.growths||[]).find(g=>g.dragon==='jet'&&g.stage===stage+1)||null,g=Adventure.GROWTHS.find(g=>g.dragon==='jet'&&g.stage===stage+1)||null;
    const due=!!g&&Adventure.gate(s)===g&&Adventure.growthDue(s);
    return {xp,stage,current,next,start:current.xp,remaining:next?Math.max(0,next.xp-xp):0,
      fraction:next?Math.max(0,Math.min(1,(xp-current.xp)/(next.xp-current.xp))):1,growthStory:due,storyAt:def?.holdXP??null,storyWait:def?.wait||next?.wait||null,later:!!next&&!def&&!next.wait};
  }
  function syncProgress(s,now=Date.now()){
    for (let i=0;i<Content.areas.length&&s.expedition?.context!=='mission';i++){
      const area=Content.areas[i],p=areaProgress(s,area),previous=i===0||s.story.clearedAreas.includes(Content.areas[i-1].id);
      const c=Content.chapters.findIndex(chapter=>chapter.id===area.chapterId),campaignOpen=c===0||s.story.completedChapters.includes(Content.chapters[c-1].id);
      const betweenBattles=!s.battle||s.battle.resolved||s.battle.areaId!==area.id;
      const duelPending=s.math.round?.areaId===area.id&&s.math.round.status!=='result';
      if(area.available&&campaignOpen&&previous&&p.total>0&&p.introduced===p.total&&p.reliable>=p.required&&p.secured&&p.activeMs>=TARGET_MS&&p.duels>=1&&betweenBattles&&!duelPending&&!p.complete){
        s.story.clearedAreas.push(area.id);const progress=chapterState(s,area.id);progress.completedAt=iso(now);
        s.story.dailyChapters[dayKey(now)]=(s.story.dailyChapters[dayKey(now)]||0)+1;
        const accuracy=progress.attempts?progress.correct/progress.attempts:0;
        progress.accuracyXP=progress.attempts>=10?(accuracy>=.9?XP_REWARDS.accuracyHigh:accuracy>=.8?XP_REWARDS.accuracyGood:0):0;
        if(progress.accuracyXP)awardXP(s,progress.accuracyXP,'accuracy',now);
        if(s.result&&s.battle?.areaId===area.id){s.result.fieldJustComplete=area.id;s.result.xpEarned=s.battle.xpEarned||0;}
      }
    }
    if(s.expedition?.context!=='mission')completeReviewChapter(s,now);
    for(let stage=s.dragon.stage+1;stage<Content.dragonStages.length;stage++){
      const gate=Adventure.gateAt(stage);if(gate&&!Adventure.campaignComplete(s,gate.campaign))break;
      if(s.dragon.xp>=Content.dragonStages[stage].xp){s.dragon.stage=stage;s.dragon.growthOrigin={stage,xp:Content.dragonStages[stage].xp};}else break;
    }
  }
  function storyProgress(s){
    const chapter=currentChapter(s),areas=Content.areas.filter(area=>area.chapterId===chapter.id);
    const cleared=areas.filter(area=>s.story.clearedAreas.includes(area.id)).length;
    return {chapter,chapterNumber:Content.chapters.indexOf(chapter)+1,cleared,total:areas.length,complete:s.story.completedChapters.length===Content.chapters.length,
      areas:areas.map((area,i)=>({...area,...areaProgress(s,area),
        status:s.story.clearedAreas.includes(area.id)?'cleared':!area.available?'future':i===0||s.story.clearedAreas.includes(areas[i-1].id)?'current':'locked'}))};
  }
  function startBattle(s,now,{demo=false,strength=null,enemyId=null,fromAssessment=false,mission=null}={}) {
    if (!demo) beginSession(s,now);
    const story=storyProgress(s),chapter=story.chapter;
    const finalEncounter=!mission&&!demo&&!s.story.completedChapters.includes(chapter.id)&&story.areas.every(area=>area.status==='cleared');
    const health=demo?5:Math.max(finalEncounter?6:3,strength || s.campaign.enemyStrength || 3);
    const available=enemyChoices(s,health);
    // Explicit legacy base IDs remain valid for old integrations; normal choices use variants.
    const chosen=demo?'thornling':available.find(enemy=>enemy.id===enemyId)?.id||
      Content.enemiesForHealth(health).find(enemy=>enemy.id===enemyId)?.id||
      Content.creatures.find(enemy=>enemy.id===enemyId)?.id||
      Content.newEnemyVariants.find(enemy=>enemy.id===enemyId)?.id||available[0].id;
    const heroMaxHealth=demo?3:mission?Adventure.of(s).current.maxHearts:Math.max(3,Math.ceil(health/4)+2);
    s.battle={id:id(s,'battle'),demo,heroHealth:heroMaxHealth,heroMaxHealth,enemyHealth:health,maxHealth:health,
      enemyId:chosen,introPending:!demo,fromAssessment,finalEncounter,chapterId:chapter.id,areaId:story.areas.find(a=>a.status==='current')?.id||story.areas.at(-1).id,xpStart:s.dragon.xp,
      firstMistakeFree:demo,turn:0,question:null,resolved:false,xpEarned:0,helpCounts:{},requiredAnswers:[]};
    if(mission){
      s.battle.heroHealth=Adventure.of(s).current.hearts;
      s.battle.missionId=mission.missionId;s.battle.missionStep=mission.step;s.battle.champion=mission.champion;
      s.battle.areaId=Adventure.Data.byId[mission.missionId].area;s.battle.newDiscovery=Adventure.reveal(s,mission.family,now);
    }
    if(!mission&&!demo&&story.complete){
      if(!s.story.review||s.story.review.completedAt)s.story.review={id:id(s,'reviewChapter'),activeMs:0,wins:0,duels:0,attempts:0,correct:0};
      s.battle.reviewId=s.story.review.id;
    }
    if(!s.campaign.enemyHistory)s.campaign.enemyHistory=[];
    s.campaign.enemyHistory.push({battleId:s.battle.id,enemyId:chosen});
    s.campaign.enemyHistory=s.campaign.enemyHistory.slice(-12);
    // Bounded by the curated catalog; prevents families past the 12-entry history
    // window from being starved by the deterministic least-recent selection.
    if(!demo&&Content.enemyVariants.some(e=>e.id===chosen)){
      s.campaign.enemyVisits||={};s.campaign.enemyVisits[chosen]=(s.campaign.enemyVisits[chosen]||0)+1;
    }
    s.result=null; s.activity='battle';
  }
  function startMission(s,missionId,now){return Adventure.begin(s,missionId,now);}
  function startMissionBattle(s,now){
    const e=Adventure.of(s),c=e.current;
    if(e.context!=='mission'||!c||!['intro','retry'].includes(c.phase))return false;
    // Word fights switched off (4 December 2026): go straight to the next story instead.
    if(Adventure.fightsSkipped(s))return Adventure.skipToStory(s,now);
    if(c.phase==='retry'){Adventure.retry(s);if(c.phase==='puzzle')return true;}
    const plan=Adventure.fight(s);c.phase='battle';
    startBattle(s,now,{strength:plan.health,enemyId:plan.family,mission:plan});return true;
  }
  // Battle-local obligations survive saves independently of compacted answer history.
  function battleHelpState(s) {
    const b=s.battle;
    if(!b || b.demo)return;
    if(!b.helpCounts || !Array.isArray(b.requiredAnswers)){
      b.helpCounts={};b.requiredAnswers=[];
      for(const r of s.campaign.battleRecords.filter(r=>r.battleId===b.id)){
        if(r.firstResponse==='?'){
          b.helpCounts[r.target]=Math.min(2,(b.helpCounts[r.target]||0)+1);
          if(b.helpCounts[r.target]===2&&!b.requiredAnswers.includes(r.target))b.requiredAnswers.push(r.target);
        }else b.requiredAnswers=b.requiredAnswers.filter(word=>word!==r.target);
      }
    }
    return b;
  }
  function canRequestBattleHelp(s) {
    const b=battleHelpState(s);
    return !b || (b.helpCounts[b.question?.target]||0)<2;
  }
  function prepareBattle(s,now,random=Math.random) {
    const b=s.battle;
    if (!b || b.resolved) return;
    if (b.question && !b.question.answeredAt) return b.question;
    if (b.question) b.question.phase='done';
    if (b.heroHealth<=0 || b.enemyHealth<=0) { resolveBattle(s,now); return; }
    battleHelpState(s);
    const required=b.requiredAnswers?.find(target=>s.learning.sequence>=s.learning.words[target].eligibleAfter&&!s.learning.recent.slice(-2).includes(target));
    const selection=required ? {item:byWord[required],practiceKind:'required-answer',challengeMode:adaptiveChallenge(s).mode} : b.demo ? {item:byWord[Content.demoWords[b.turn % Content.demoWords.length]]} : selectPracticeWord(s,now);
    const {item,practiceKind,challengeMode}=selection;
    const word=s.learning.words[item.w];
    const isNew=!word.introducedAt;
    if (!b.demo && isNew) {
      word.introducedAt=iso(now);
      if (!word.familiar && !s.session.newWords.includes(item.w)) s.session.newWords.push(item.w);
    }
    const guided=b.demo && b.turn===0;
    let exposureMs=b.demo?null:practiceExposure(s);
    const chosenMs=exposureMs;
    if(!b.demo&&!isNew&&familiarWord(word))exposureMs=challengeExposure(exposureMs,s.learning.challengePace?.steps||0);
    b.question=makeQuestion(s,item,now,random,{exposureMs,...(practiceKind?{practiceKind,challengeMode}:{}),
      ...(exposureMs!==chosenMs?{chosenExposureMs:chosenMs}:{}),
      isNew,guided,supportReasons:guided?['guided-example']:[],retentionDue:word.reviewStage>=0 && word.dueAt<=now});
    // Snapshot the gap before showing the word. Time away with a pending question is not retention.
    const previous=word.lastSeenAt||s.campaign.battleRecords.filter(r=>r.target===item.w).at(-1)?.at||s.archive?.words?.[item.w]?.lastAt;
    const last=Math.max(...[previous,word.lastHelpAt,...s.assessment.records.filter(r=>r.target===item.w).map(r=>r.at)].map(Date.parse).filter(Number.isFinite));
    b.question.retentionGapMs=Number.isFinite(last)&&now>=last?now-last:null;
    b.turn++;
    return b.question;
  }
  function observation(s,q,opt,now,task) {
    const word=s.learning.words[q.target];
    return {id:q.id,task,language:'en',...(q.practiceKind?{practiceKind:q.practiceKind,challengeMode:q.challengeMode}:{}),target:q.target,alternatives:[...q.options],firstResponse:opt,
      correct:opt===q.target,exposureMs:q.exposureMs,...(Number.isFinite(q.chosenExposureMs)?{chosenExposureMs:q.chosenExposureMs}:{}),observedExposureMs:Math.round(q.wordViewedMs),
      responseMs:Math.round(q.responseMs),supported:q.supportReasons.length>0,
      familiarBefore:!!word?.familiar||(word?.independentCorrect||0)>=2,
      retentionGapMs:q.retentionGapMs??null,retentionWeek:weekKey(now),
      supportReasons:[...q.supportReasons],timingValid:!q.supportReasons.includes('interrupted-exposure'),
      previouslyEncountered:!!word?.lastSeenAt || s.assessment.records.some(r=>r.target===q.target) || s.campaign.battleRecords.some(r=>r.target===q.target) || !!s.archive?.words?.[q.target],
      lastHelpAt:word?.lastHelpAt || null,
      sinceHelpMs:word?.lastHelpAt ? Math.max(0,now-Date.parse(word.lastHelpAt)) : null,
      lastTeachingAt:word?.lastTeachingAt || null,
      sinceTeachingMs:word?.lastTeachingAt ? Math.max(0,now-Date.parse(word.lastTeachingAt)) : null,
      retentionCheck:!!q.retentionDue,at:iso(now)};
  }
  function answerBattle(s,opt,now) {
    const b=s.battle,q=b?.question;
    if (!q || q.answeredAt || q.phase!=='choices' || (opt!=='?'&&!q.options.includes(opt))) return null;
    if(opt==='?'&&!canRequestBattleHelp(s))return null;
    if(!b.demo){
      battleHelpState(s);
      if(opt==='?'){
        b.helpCounts[q.target]=Math.min(2,(b.helpCounts[q.target]||0)+1);
        if(b.helpCounts[q.target]===2&&!b.requiredAnswers.includes(q.target))b.requiredAnswers.push(q.target);
      }else b.requiredAnswers=b.requiredAnswers.filter(target=>target!==q.target);
    }
    if(opt==='?'&&!q.supportReasons.includes('help-request'))q.supportReasons.push('help-request');
    const rec=observation(s,q,opt,now,b.demo?'demoBattle':'battle');
    if(!b.demo)recordSpeedPractice(s,rec);
    if(!b.demo&&!rec.supported&&rec.correct)recordDailyCorrect(s,q.target,now);
    rec.battleId=b.id; rec.sessionId=b.demo?null:s.session.id;
    rec.heroHealthBefore=b.heroHealth; rec.enemyHealthBefore=b.enemyHealth;
    q.correct=rec.correct; q.firstResponse=opt; q.answeredAt=rec.at; q.phase=rec.correct?'feedback':'correction';
    q.freeMistake=!rec.correct && !rec.supported && b.firstMistakeFree;
    if (!rec.supported) {
      if (rec.correct) b.enemyHealth=Math.max(b.requiredAnswers?.length?1:0,b.enemyHealth-1);
      else if (b.firstMistakeFree) b.firstMistakeFree=false;
      // The guardian on screen blocks first: the newest shield friend, then the first, then the quest companion (12 November 2026).
      else if(!b.demo&&s.rewards.shield){q.supportSaved=Adventure.guardian(s)?.family||s.rewards.supportFamily||null;q.shieldsLeft=Adventure.setShields(s,Adventure.heldShields(s)-1);q.shieldUsed=true;rec.shieldUsed=true;rec.supportSaved=q.supportSaved;}
      else if(b.missionId&&(q.companionSaved=Adventure.protect(s))){q.shieldUsed=true;rec.shieldUsed=true;rec.companionSaved=q.companionSaved;}
      else b.heroHealth--;
    }
    if(b.missionId){Adventure.syncHearts(s);Adventure.earnSupport(s,rec,quickAnswer(rec));}
    rec.healthChanged=!rec.supported && !q.freeMistake && !q.shieldUsed;
    s.campaign.battleRecords.push(rec);compactHistory(s);
    if(!b.demo&&rec.timingValid&&(!rec.supported||rec.supportReasons.includes('help-request')))updateChallengePace(s);
    const L=s.learning,w=L.words[q.target];
    L.sequence++; L.recent.push(q.target); L.recent=L.recent.slice(-6);
    w.observations++; w.lastSeenAt=rec.at; w.lastSequence=L.sequence;
    if (!rec.supported) {
      if (rec.correct) {
        w.independentCorrect++; w.practiceSuccesses++; w.consecutiveMisses=0;
        if (w.practiceSuccesses>=2 && w.reviewStage<0) { w.reviewStage=0; w.dueAt=now+DAY; }
        else if (w.reviewStage>=0 && now>=w.dueAt && (!w.lastHelpAt || now-Date.parse(w.lastHelpAt)>=DAY)) {
          w.reviewStage=Math.min(GAPS.length-1,w.reviewStage+1); w.dueAt=now+GAPS[w.reviewStage]*DAY;
        } else if (w.reviewStage<0) w.dueAt=now+15000;
        else if (now>=w.dueAt) w.dueAt=Date.parse(w.lastHelpAt)+DAY;
      } else {
        w.consecutiveMisses++; w.practiceSuccesses=0;w.xpEvidence=[];
        w.reviewStage=Math.max(-1,w.reviewStage-1); w.dueAt=now+60000;
        w.eligibleAfter=L.sequence+2;
      }
    }
    if(!b.demo&&q.supportReasons.includes('help-request')&&rec.timingValid){
      // Asking for help is evidence to revisit this word, never an independent miss.
      w.practiceSuccesses=0;w.dueAt=now+60000;w.xpEvidence=[];
    }
    // Help and interrupted answers use the same teaching rule without becoming
    // independent misses. A first miss on an already introduced word stays brief.
    q.needsTeaching=!rec.correct && !!(q.isNew || w.consecutiveMisses>=2 || q.retentionDue);
    if (!b.demo) {
      s.session.answers++;
      if (!rec.supported) { s.session.independent++; if (rec.correct) s.session.correct++; }
    }
    q.xpEarned=0;
    if(!b.demo){
      const p=activeChapterState(s);if(!rec.supported){p.attempts++;if(rec.correct)p.correct++;}
      q.xpEarned=readingXP(s,q,rec,w,now);
    }
    const stageBefore=s.dragon.stage;syncProgress(s,now);q.grewTo=s.dragon.stage>stageBefore?s.dragon.stage:null;
    rec.xpEarned=q.xpEarned;
    if (!rec.correct) noteSupport(s,q.target,'correction',now);
    return rec;
  }
  function noteSupport(s,target,kind,now) {
    s.learning.supportExposures.push({id:id(s,'support'),target,kind,at:iso(now)});compactHistory(s);
    const w=s.learning.words[target];
    if(w){w.lastHelpAt=iso(now);w.eligibleAfter=s.learning.sequence+2;}
  }
  function startTeaching(s,target,returnTo,now,{replay=false}={}) {
    if (!byWord[target]) throw new Error('No reviewed teaching card');
    const event={id:id(s,'teaching'),target,at:iso(now),guided:returnTo==='demo',replay,task:'teaching',language:'en'};
    s.learning.teaching.push(event);compactHistory(s);
    if (!s.learning.supportedWords.includes(target)) s.learning.supportedWords.push(target);
    const w=s.learning.words[target];
    w.lastHelpAt=event.at; w.lastTeachingAt=event.at; w.eligibleAfter=s.learning.sequence+2;
    if (s.session && !s.session.completedAt && returnTo!=='demo') s.session.teaching++;
    s.teaching={target,returnTo}; s.activity='teaching';
    if (s.battle?.question) s.battle.question.needsTeaching=false;
  }
  function leaveTeaching(s,now) {
    if (!s.teaching) return;
    const target=s.teaching.returnTo;
    s.learning.words[s.teaching.target].lastHelpAt=iso(now);
    s.learning.words[s.teaching.target].lastTeachingAt=iso(now);
    const event=s.learning.teaching.at(-1);if(event&&event.target===s.teaching.target)event.completedAt=iso(now);
    s.teaching=null;
    if (target==='demo') startBattle(s,now,{demo:true});
    else s.activity='battle';
  }
  function resolveBattle(s,now) {
    const b=s.battle;
    if (!b || b.resolved || (b.heroHealth>0&&b.enemyHealth>0)) return;
    b.resolved=true;
    if (b.demo) { s.demoComplete=true; s.handoff={victory:b.enemyHealth<=0};s.battle=null;s.activity='handoff';return; }
    const victory=b.enemyHealth<=0;
    if(b.missionId){
      Adventure.syncHearts(s);
      if(!Adventure.won(s,victory,now))return;
      if(victory)s.session.victories++;
      s.result={victory,strength:b.maxHealth,battleId:b.id,enemyId:b.enemyId,xpEarned:b.xpEarned||0,missionId:b.missionId,newDiscovery:!!b.newDiscovery};
      s.activity='result';syncProgress(s,now);return;
    }
    s.math.winStreak=victory?s.math.winStreak+1:0;
    s.rewards.readingWins=victory?Math.min(3,s.rewards.readingWins+1):0;
    if (victory) { s.campaign.wins++; s.session.victories++; if (s.campaign.wins%2===0) s.campaign.checkpointWins=s.campaign.wins; }
    else s.campaign.wins=s.campaign.checkpointWins;
    if(victory&&!b.finalEncounter)activeChapterState(s).wins++;
    // The future final encounter must be explicitly designated and all areas ready.
    const chapter=Content.chapters.find(c=>c.id===(b.chapterId||'chapter-1'));
    const chapterReady=chapter.words.every(word=>s.learning.words[word]?.introducedAt)&&chapter.words.filter(word=>(s.learning.words[word]?.practiceSuccesses||0)>=2).length>=Math.ceil(chapter.words.length*.8);
    const chapterJustComplete=victory&&b.finalEncounter&&chapterReady&&Content.areas.filter(a=>a.chapterId===chapter.id).every(area=>s.story.clearedAreas.includes(area.id))&&!s.story.completedChapters.includes(chapter.id);
    if(chapterJustComplete){s.story.completedChapters.push(chapter.id);if(chapter.id==='chapter-1')s.story.chapterComplete=true;s.story.mapPending=true;syncProgress(s);}
    const xpEarned=b.xpEarned??s.campaign.battleRecords.filter(r=>r.battleId===b.id).reduce((sum,r)=>sum+(r.xpEarned||0),0);
    s.result={victory,strength:b.maxHealth,battleId:b.id,enemyId:b.enemyId||'thornling',chapterComplete:s.story.chapterComplete,chapterJustComplete,xpEarned}; s.activity='result';
    const suggestion=speedSuggestion(s);
    if(suggestion){s.result.speedSuggestion=suggestion;s.learning.speedPractice.sinceOffer=0;}
    const field=activeChapterState(s);
    if(victory&&(s.math.winStreak%3===0||(!b.finalEncounter&&field.wins>=3&&field.wins%3===0&&field.duels===0))){
      s.math.round={id:id(s,'math'),battleId:b.id,areaId:b.areaId,enemyId:b.enemyId||'thornling',status:'intro',inputMode:'choice',shieldEligible:s.rewards.readingWins>=3,bestAtStart:s.math.best,target:Math.max(1,(s.math.best||0)-2),elapsedMs:0,correct:0,score:0,wrong:0,scoringVersion:2,answers:[],question:null,bag:[],recent:[]};
      s.activity='mathIntro';
    }else if (isSessionDue(s)) {completeSession(s,now);s.activity='result';}
    syncProgress(s,now);if(s.result)s.result.xpEarned=b.xpEarned??xpEarned;
  }
  function startMath(s,now){
    const r=s.math.round;if(!r||r.status!=='intro')return false;
    r.scoringVersion=2;r.score=0;r.wrong=0;
    beginSession(s,now);r.status='playing';r.startedAt=iso(now);r.xpStart=s.dragon.xp;s.activity='mathChallenge';prepareMath(s);return true;
  }
  function mathChoices(a,b,random=Math.random){
    const answer=a*b;
    const neighbours=[a*(b-1),a*(b+1),(a-1)*b,(a+1)*b,answer-1,answer+1,answer-10,answer+10,answer-2,answer+2];
    const wrong=[...new Set(neighbours)].filter(n=>n>=1&&n<=100&&n!==answer);
    return shuffle([answer,...shuffle(wrong,random).slice(0,3)],random);
  }
  function prepareMath(s,random=Math.random){
    const r=s.math.round;if(!r||r.status!=='playing'||r.elapsedMs>=60000)return null;
    if(r.question?.phase==='answer'){if(!r.question.options)r.question.options=mathChoices(r.question.a,r.question.b,random);return r.question;}
    if(!r.bag.length)r.bag=shuffle(Array.from({length:100},(_,i)=>[Math.floor(i/10)+1,i%10+1]),random);
    let index=r.bag.findIndex(([a,b])=>!r.recent.includes([Math.min(a,b),Math.max(a,b)].join('x')));if(index<0)index=0;
    const [a,b]=r.bag.splice(index,1)[0];r.recent.push([Math.min(a,b),Math.max(a,b)].join('x'));r.recent=r.recent.slice(-2);
    r.question={id:id(s,'product'),a,b,options:mathChoices(a,b,random),input:'',phase:'answer',correct:null};return r.question;
  }
  function answerMath(s,value,now){
    const r=s.math.round,q=r?.question;
    if(!r||r.status!=='playing'||r.elapsedMs>=60000||!q||q.phase!=='answer'||!/^\d{1,3}$/.test(String(value))||!q.options?.includes(Number(value)))return null;
    const rec={id:q.id,task:'multiplication',inputMode:'choice',alternatives:[...q.options],a:q.a,b:q.b,response:Number(value),correct:Number(value)===q.a*q.b,elapsedMs:r.elapsedMs,at:iso(now)};
    q.phase='feedback';q.correct=rec.correct;q.input=String(value);r.answers.push(rec);
    if(rec.correct){r.correct++;rec.xpEarned=awardXP(s,XP_REWARDS.math,'math',now,{boost:true});syncProgress(s,now);}
    if(r.scoringVersion===2){rec.points=rec.correct?1:-1;r.score+=rec.points;if(!rec.correct)r.wrong++;}
    return rec;
  }
  function mathScore(r){return r.scoringVersion===2?r.score:r.correct;}
  function tickMath(s,ms,now){
    const r=s.math.round;if(!r||r.status!=='playing'||!Number.isFinite(ms)||ms<=0)return false;
    r.elapsedMs=Math.min(60000,r.elapsedMs+ms);
    if(r.elapsedMs>=60000){finishMath(s,now);return true;}return false;
  }
  function finishMath(s,now){
    const r=s.math.round;if(!r||r.status!=='playing'||r.elapsedMs<60000)return false;
    const score=mathScore(r);
    r.status='result';r.finishedAt=iso(now);r.beaten=score>=r.target;r.newBest=s.math.best===null||score>s.math.best;
    s.math.best=Math.max(s.math.best??score,score);
    r.shieldEarned=!!(r.beaten&&r.shieldEligible&&s.rewards.readingWins>=3&&Adventure.heldShields(s)<Adventure.MAX_SHIELDS);
    if(r.shieldEarned){r.shieldsHeld=Adventure.setShields(s,Adventure.heldShields(s)+1);s.rewards.shieldEarnedAt=iso(now);}
    s.rewards.readingWins=0;
    if(r.areaId)activeChapterState(s).duels++;
    syncProgress(s,now);r.xpEarned=s.dragon.xp-(r.xpStart??s.dragon.xp-r.correct);
    if(s.result&&s.battle)s.result.xpEarned=s.battle.xpEarned??s.result.xpEarned;
    s.math.records.push({id:r.id,battleId:r.battleId,enemyId:r.enemyId,target:r.target,score,correct:r.correct,wrong:r.wrong||0,inputMode:r.inputMode,scoringVersion:r.scoringVersion||1,bestBefore:r.bestAtStart,bestAfter:s.math.best,beaten:r.beaten,shieldEarned:r.shieldEarned,xpEarned:r.xpEarned,startedAt:r.startedAt,finishedAt:r.finishedAt,elapsedMs:r.elapsedMs,answers:copy(r.answers)});compactHistory(s);
    s.activity='mathResult';return true;
  }
  function leaveMath(s,now){
    const r=s.math.round;if(!r||!['intro','result'].includes(r.status))return false;
    if(r.status==='intro')s.rewards.readingWins=0;
    s.math.round=null;s.activity='result';if(isSessionDue(s)){completeSession(s,now);s.activity='result';}return true;
  }
  function leaveHandoff(s,now){
    if(!s.handoff)return false;
    s.handoff=null;
    if(s.assessment.done)startBattle(s,now);else startAssessment(s,now);
    return true;
  }
  function startAssessment(s,now) {
    if (s.assessment.done) return false;
    if (!s.assessment.progress) s.assessment.progress={asked:[],level:0,exposure:1800,block:[],records:[],started:now,axis:'difficulty',question:null};
    s.activity='assessment'; return true;
  }
  function shouldStopAssessment(a) {
    if(a.records.length>=25)return true;
    const records=a.records.filter(r=>!r.supported),n=records.length;if(n<8)return false;
    const errors=records.filter(r=>!r.correct).length,acc=(n-errors)/n;
    return errors>=5 || (n>=10&&acc<.6) || (n>=12&&acc<.72) || (n>=16&&acc<.88) || (n>=20&&a.level>=3&&acc>=.88);
  }
  function adaptAssessment(a) {
    const b=a.block.splice(0),acc=b.filter(r=>r.correct).length/b.length,avg=b.reduce((sum,r)=>sum+r.responseMs,0)/b.length;
    const steps=[2200,1800,1500,1200,950];let idx=steps.indexOf(a.exposure);if(idx<0)idx=1;
    if(acc>=.75){if(a.axis==='difficulty'&&a.level<Content.assessmentPools.length-1){a.level++;a.axis='exposure'}else if(acc===1&&avg<3400&&idx<steps.length-1){a.exposure=steps[idx+1];a.axis='difficulty'}}
    else if(acc<=.5){if(idx>0){a.exposure=steps[idx-1];a.axis='difficulty'}else if(a.level>0){a.level--;a.axis='exposure'}}
  }
  function prepareAssessment(s,now,random=Math.random) {
    const a=s.assessment.progress;
    if (!a) return;
    if (a.question && !a.question.answeredAt) return a.question;
    if (a.block.length>=4) adaptAssessment(a);
    if (shouldStopAssessment(a)) {
      s.assessment.done=true;s.assessment.records=copy(a.records);s.assessment.level=a.level;
      s.assessment.exposure=a.exposure;s.assessment.completedAt=iso(now);s.assessment.progress=null;
      for (const item of Content.words) {
        const seen=s.assessment.records.filter(r=>r.target===item.w);
        s.learning.words[item.w].familiar=seen.some(r=>r.correct&&!r.supported);
        s.learning.words[item.w].assessmentMiss=seen.some(r=>!r.correct);
      }
      startBattle(s,now,{fromAssessment:true}); return;
    }
    let level=a.level,item;
    for(let guard=0;guard<6;guard++){
      const available=Content.assessmentPools[level].filter(x=>!a.asked.includes(x.w));
      if(available.length){item=available[Math.floor(random()*available.length)];break;}
      level=Math.min(Content.assessmentPools.length-1,level+1);a.level=level;
    }
    item=item || Content.assessmentPools.flat().find(x=>!a.asked.includes(x.w)) || Content.assessmentPools.at(-1)[0];
    a.asked.push(item.w);
    a.question=makeQuestion(s,item,now,random,{exposureMs:a.exposure});
    return a.question;
  }
  function answerAssessment(s,opt,now) {
    const a=s.assessment.progress,q=a?.question;
    if (!q || q.answeredAt || q.phase!=='choices' || (opt!=='?'&&!q.options.includes(opt))) return null;
    const rec=observation(s,q,opt,now,'assessment');
    q.answeredAt=rec.at;q.correct=rec.correct;q.phase='feedback';
    a.records.push(rec);
    // Interrupted exposure is retained as an observation, not calibration evidence.
    if (!rec.supported) a.block.push(rec);
    return rec;
  }
  function interruptQuestion(s) {
    const q=getQuestion(s);
    if (q && !q.answeredAt && ['word','mask','fix'].includes(q.phase)) {
      if (q.phase!=='fix' && !q.supportReasons.includes('interrupted-exposure')) q.supportReasons.push('interrupted-exposure');
      q.phase='ready';
    }
  }
  const heldShields=s=>Adventure.heldShields(s);
  return {jetProgress,heldShields,MAX_SHIELDS:Adventure.MAX_SHIELDS,packSave,unpackSave,Adventure,recordRiddleTime,checkRiddle,checkMap,finishStoryReading,checkStory,noteStoryTap,grantParentXP,startMission,startMissionBattle,fresh,migrate,copy,byWord,TARGET_MS,DAY,GAPS,XP_MULTIPLIER,DAILY_XP,XP_REWARDS,bonusProgress,nameDragon,beginEvolution,advanceEvolution,finishEvolution,chapterState,activeChapterState,beginSession,completeSession,addActiveTime,isSessionDue,
    getQuestion,startBattle,prepareBattle,answerBattle,canRequestBattleHelp,startTeaching,leaveTeaching,noteSupport,resolveBattle,
    startAssessment,leaveHandoff,prepareAssessment,answerAssessment,interruptQuestion,shouldStopAssessment,
    enemyChoices,enemyScale,chapterProgress,areaProgress,dragonProgress,storyProgress,currentChapter,chapterLocation,beginChapterStory,advanceChapterStory,answerChapterStory,noteStoryHelp,storyPictureFailed,recordTime,parentProgress,dayKey,
    startMath,prepareMath,answerMath,tickMath,finishMath,leaveMath,mathScore,speedChoices,practiceExposure,chooseSpeed,speedSuggestion,respondSpeedSuggestion,wordSpeeds,quickAnswer,
    HISTORY_LIMITS,GAP_DAYS,compactHistory,answerCount,editDistance,correctionLetters,middleGuess,shapeClues,oneLetterGiveaway,fairChoice,choiceSets,chooseOptions,
    OPEN_WORD_CAP,openWords,    WORD_STATUS,parentLearning,parentWordHistory,weekKey,ADAPTIVE_RULES,adaptiveChallenge,
    CHALLENGE_PACE,challengeExposure,challengePaceSummary,RIDDLE_KEY,RACE_KEY,riddleTime};
});
