(() => {
'use strict';
const Core=BlitzCore, Content=BlitzContent, {AdventureStore,KEY,BACKUP_LIMIT,backupFile,readBackup,backupSummary}=BlitzStorage;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const classes=['Mage','Knight','Archer'];
// Temporary roster restriction; saved hero preferences remain available for a later release.
const MALE_MAGE_ONLY=true;
const activeHeroClass=()=>classes[heroIndex()%3];
const playClock=new BlitzEngagement.Clock();let windowFocused=true,parentAnswer=null;
const sound=BlitzSound.create({AudioContext:window.AudioContext||window.webkitAudioContext,fetchAudio:window.fetch?.bind(window)});
const maleHeroSheet='assets/rowanfire-boys-2026-09-21.png';
const heroAssets=[maleHeroSheet,maleHeroSheet,maleHeroSheet,'assets/hero4.webp','assets/hero5.webp','assets/hero6.webp'];
const malePortraitCrops=[{x:183,y:145},{x:636,y:145},{x:1099,y:145}];
const narrator=BlitzAudio.narrator({synth:window.speechSynthesis,Utterance:window.SpeechSynthesisUtterance,AudioContext:window.AudioContext||window.webkitAudioContext,fetchAudio:window.fetch?.bind(window),clips:{...(window.BlitzNarration?.clips||{}),...(window.BlitzStoryVoice?.clips||{})}});
let progressSync=null;
let store,state,paused=true,playing=false,blocked=false,lastTick=performance.now(),timer=null,epoch=0;
const spriteCrops=[{x:0,y:0,w:384,h:538},{x:384,y:0,w:426,h:538},{x:780,y:0,w:374,h:538},{x:1154,y:0,w:382,h:538},{x:0,y:538,w:384,h:486},{x:384,y:538,w:384,h:486},{x:768,y:630,w:384,h:370},{x:1152,y:650,w:384,h:350}];
let spriteSerial=0;
let selectedMapArea=null;
let storyControls=null;
let parentReport=null,parentWordReturn=null;
const adventures=window.BlitzAdventureUI.create({Core,Content,state:()=>state,save,show,home,enter,cancelWork,
  paintEnemy,paintPip,paintJet,jetProgress:()=>Core.jetProgress(state),paintHero,heroIndex,dragonText:text=>dragonText(text),speak,growth:()=>openGrowth(),evolve:()=>maybeEvolution(),
  parents:()=>openParentGate(),speed:()=>openSpeed(),legacy:legacyAdventure,launch:launchMission,wimmelbild:openWimmelbild,turtleRace:()=>{if(!blocked&&suspendAdventureUI())location.assign('assets/turtle-race/');},stories:()=>{if(!blocked&&state.settings.storiesEnabled===true&&suspendAdventureUI())location.assign('assets/story-pilot/');},
  suspend:suspendAdventureUI,active:()=>!paused&&!blocked&&playing});
function suspendAdventureUI(){
  if(playing&&!paused)confirmActivity();account();Core.interruptQuestion(state);cancelWork();paused=true;playing=false;
  playClock.discard();drainExcluded();$('#pausePanel').hidden=true;return save();
}
function launchMission(id){
  if(blocked||!suspendAdventureUI())return;
  if(Core.startMission(state,id,Date.now())){
    if(state.session?.completedAt)Core.beginSession(state,Date.now());
    const c=Core.Adventure.of(state).current;
    if(state.activity==='summary'||state.activity==='route')state.activity=c.phase==='battle'?(state.teaching?'teaching':'battle'):['spoils','retry'].includes(c.phase)?'result':'mission';
    if(save())enter();
  }
}
function openWimmelbild(){
  if(blocked||state.settings.storiesEnabled!==true||!suspendAdventureUI())return;
  location.assign('assets/wimmelbild/');
}
function legacyAdventure(){
  if(blocked||state.settings.legacyEnabled!==true)return;adventures.timeTap();if(!suspendAdventureUI())return;Core.Adventure.switchTo(state,'legacy');
  Core.Adventure.of(state).preferLegacy=true;if(save())home();
}
const COMBAT_MS=1200;
// Learning and damage are committed on answer; only the health presentation waits.
const IMPACT_MS=Math.round(COMBAT_MS*.55);
let impactTimer=null,pendingHealth=null;
const shieldIcon='<svg viewBox="0 0 40 44" aria-hidden="true"><path d="M20 3L35 9V23Q34 33 20 41Q6 33 5 23V9Z"/><path d="M20 10V32M12 20H28"/></svg>';
// Up to two shields can be held; a second one shows as ×2 (4 November 2026).
const shieldBadge=n=>n>1?'<b class="shieldCount" aria-hidden="true">×'+n+'</b>':'';
const shieldWords=n=>n>1?n+' shields':'one shield';
// Separate the original staff and gripping hand; retain the approved artwork.
const mageRig={
  0:{pivot:[112,234],tip:[107,102],path:'M24 25H175V193L139 209L132 263L159 538H129L110 273L87 253L78 218L93 195L25 190Z',repair:'M110 273L132 263L159 538H129Z'},
  3:{pivot:[1430,230],tip:[1453,100],path:'M1413 25H1520V179L1460 211L1450 248L1378 532H1361L1420 250L1410 239L1415 213L1433 183L1413 169Z',repair:'M1420 250L1450 248L1378 532H1361Z'}
};
function paintSprite(element,index) {
  delete element.dataset.motionActor;
  const crop=spriteCrops[index],clip='sprite-crop-'+(++spriteSerial);
  const shape=index===1?'<polygon points="384,0 780,0 780,350 765,394 810,525 384,538"/>':index===2?'<polygon points="820,0 1154,0 1154,538 820,538 810,486 790,440 780,360"/>':`<rect x="${crop.x}" y="${crop.y}" width="${crop.w}" height="${crop.h}"/>`;
  element.dataset.sprite=String(index);element.style.backgroundImage='none';
  element.innerHTML=`<svg viewBox="${crop.x} ${crop.y} ${crop.w} ${crop.h}" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" aria-hidden="true" style="display:block;overflow:hidden"><defs><clipPath id="${clip}">${shape}</clipPath></defs><image href="assets/forest-characters.webp" width="1536" height="1024" clip-path="url(#${clip})"/></svg>`;
  if(element.id==='battleHeroImg'&&mageRig[index]){
    const rig=mageRig[index],[px,py]=rig.pivot;
    const body=`M${crop.x} ${crop.y}h${crop.w}v${crop.h}h-${crop.w}Z ${rig.path}`;
    const repair=rig.repair?`<defs><clipPath id="${clip}-repair"><path d="${rig.repair}"/></clipPath></defs><image href="assets/forest-characters.webp" x="24" width="1536" height="1024" clip-path="url(#${clip}-repair)"/>`:'';
    element.innerHTML=`<svg viewBox="${crop.x} ${crop.y} ${crop.w} ${crop.h}" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" aria-hidden="true" style="display:block;overflow:visible"><defs><clipPath id="${clip}-body"><path d="${body}" clip-rule="evenodd"/></clipPath><clipPath id="${clip}-arm"><path d="${rig.path}"/></clipPath></defs>${repair}<image href="assets/forest-characters.webp" width="1536" height="1024" clip-path="url(#${clip}-body)"/><g transform="translate(${px} ${py})"><g class="staffArm"><g transform="translate(${-px} ${-py})"><image href="assets/forest-characters.webp" width="1536" height="1024" clip-path="url(#${clip}-arm)"/></g></g></g></svg>`;
  }
}
// From the Pip Grows Up evolution (45,000 XP), the mage hero rides Pip in fights: one painted rider replaces
// the separate hero and Pip, and every right answer is a team attack (12 November 2026).
const RIDER={src:'assets/battle-rider/rider.webp',staff:[.92,.075],mouth:[.965,.47],ratio:777/617};
function shownStage(){return Math.min(state.dragon.stage,state.dragon.evolutionSeen??state.dragon.stage);}
function riding(index=heroIndex()){return index===0&&shownStage()>=(Content.growth?.stage??Infinity);}
// Flying Pip (70,000 XP, after Pip Learns to Fly, 30 November 2026): the rider hovers over the ground in every
// fight, and a fight against a flying creature in a quest is a sky battle with its own sky picture.
function flying(index=heroIndex()){return riding(index)&&shownStage()>=(Content.flight?.stage??Infinity);}
function riderDesign(){return flying()&&Content.flight?.rider||RIDER;}
function skyBattle(b=state.battle){return !!(b?.missionId&&!b.demo&&flying()&&Content.flight?.families.includes(Content.enemyAt(b.enemyId)?.family||b.enemyId));}
function skyArt(b=state.battle){const list=Content.flight.skies,key=String(b.missionId)+':'+String(b.step??0);let h=0;for(const ch of key)h=(h*31+ch.charCodeAt(0))>>>0;return list[h%list.length];}
function paintRider(element){
  delete element.dataset.motionActor;element.dataset.rider='1';element.style.backgroundImage='none';
  const design=riderDesign(),img=element.querySelector('.riderArt');
  if(!img||img.getAttribute('src')!==design.src)element.innerHTML='<img class="riderArt" src="'+design.src+'" alt="" draggable="false" decoding="async">';
  element.style.setProperty('--rider-ratio',String(design.ratio));
  element.setAttribute('role','img');element.setAttribute('aria-label',dragonText(flying()?'Artus flying on Pip':'Artus riding Pip'));
}
function paintHero(element,index) {
  if(element.id==='battleHeroImg'){const battle=$('#battle');battle.classList.toggle('riding',riding(index));battle.classList.toggle('flying',flying(index));battle.classList.toggle('skyBattle',skyBattle());if(riding(index)){paintRider(element);return;}}
  delete element.dataset.rider;
  delete element.dataset.motionActor;
  if(index===0&&element.classList.contains('sceneSprite')&&window.BlitzMotion?.render('mage')){
    element.dataset.motionActor='mage';element.style.backgroundImage='none';element.innerHTML=window.BlitzMotion.render('mage');element.setAttribute('aria-label','Mage hero');
    if(element.id==='battleHeroImg')window.BlitzMotion.warm('mage');return;
  }
  if(element.classList.contains('sceneSprite')){paintSprite(element,index);element.setAttribute('aria-label',classes[index%3]+' hero');return;}

  element.classList.add('heroPortrait');element.setAttribute('role','img');
  element.setAttribute('aria-label',classes[index%3]+' hero');element.dataset.heroIndex=String(index);
  element.style.backgroundImage=`url("${heroAssets[index]}")`;
  if(index<3){const crop=malePortraitCrops[index];element.style.backgroundSize='480% 320%';element.style.backgroundPosition=`${100*crop.x/(1536-320)}% ${100*crop.y/(1024-320)}%`;}
  else {element.style.backgroundSize='cover';element.style.backgroundPosition='center';}
}
function heroIndex(){return MALE_MAGE_ONLY?0:(state.profile.gender==='boy'?0:3)+classes.indexOf(state.profile.heroClass);}
function paintEnemy(element,enemyId,health=3,remaining=health){
  const enemy=Content.enemyAt(enemyId);
  const count=enemy.count||1,stage=enemy.stage||'adult';
  const motionKey=window.BlitzMotion?.enemyKey(enemy),motionArt=motionKey&&window.BlitzMotion.render(motionKey,{stage});
  const rig=motionArt||window.BlitzEnemyArt?.render(enemy.family||enemy.id,{stage});
  delete element.dataset.motionActor;delete element.dataset.motionStage;
  if(motionArt)element.dataset.motionStage=stage;
  if(motionArt&&count===1)element.dataset.motionActor=motionKey;
  if(motionArt&&element.id==='enemyFace')window.BlitzMotion.warm(motionKey);
  element.classList.toggle('enemyGroup',count>1);element.dataset.count=String(count);
  element.dataset.enemy=enemy.id;element.dataset.faces=Content.artFacing(enemy.family||enemy.id);element.style.setProperty('--enemy-scale',Core.enemyScale(health));
  element.style.setProperty('--enemy-aspect',rig?1:enemy.crop?enemy.crop[2]/enemy.crop[3]:spriteCrops[enemy.sprite??7].w/spriteCrops[enemy.sprite??7].h);
  element.setAttribute('role','img');element.setAttribute('aria-label',enemy.name);
  if(rig){element.style.backgroundImage='none';element.innerHTML=count===1?rig:
    Content.enemyMembers(enemyId,health,remaining).map((member,i)=>`<span class="enemyMember${member.health?'':' retired'}" data-member="${i}" data-health="${member.health}"><span class="memberMotion"${motionArt?` data-motion-actor="${motionKey}" data-motion-stage="${stage}"`:""}>${motionArt|| (i?window.BlitzEnemyArt.render(enemy.family,{stage}):rig)}</span></span>`).join('');}
  else if(enemy.sprite!==undefined)paintSprite(element,enemy.sprite);
  else {element.style.backgroundImage='none';element.innerHTML=`<svg viewBox="${enemy.crop.join(' ')}" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" aria-hidden="true" style="display:block;overflow:hidden"><image href="assets/forest-opponents.png" width="1536" height="1024"/></svg>`;}
}
function healthSymbols(element,health){
  element.textContent=health<=8?'♥'.repeat(health):'♥ × '+health;
  element.setAttribute('aria-label',health+' hearts');
}
// Jet's pictures (7 December 2026): one painting per form, drawn whole like Flying Pip.
function paintJet(element,stage=Core.jetProgress(state)?.stage??0){
  const design=Content.jet?.stages[stage];if(!design)return;element.style.backgroundImage='none';element.dataset.jet=String(stage);
  element.hidden=false;element.innerHTML=`<img class="pipStageArt jetStageArt" src="${design.src}" alt="" aria-hidden="true" draggable="false" decoding="async" style="display:block;width:100%;height:100%;object-fit:contain">`;
  // A form whose picture is not made yet (Ride on Jet until the art queue is done) is simply not shown.
  element.querySelector('img').onerror=()=>{element.hidden=true;};
}
function paintPip(element,stage=Math.min(state.dragon.stage,state.dragon.evolutionSeen??state.dragon.stage)){
  const design=Content.dragonStages[stage];element.style.setProperty('--pip-scale',design.scale);element.dataset.growth=String(stage);
  delete element.dataset.motionActor;
  if(stage===0&&element.classList.contains('battlePip')&&window.BlitzMotion?.render('pip')){element.style.backgroundImage='none';element.innerHTML=window.BlitzMotion.render('pip');element.dataset.motionActor='pip';window.BlitzMotion.warm('pip');}
  else if(stage===0)paintSprite(element,6);
  else if(design.src){element.style.backgroundImage='none';element.innerHTML=`<img class="pipStageArt" src="${design.src}" alt="" aria-hidden="true" draggable="false" decoding="async" style="display:block;width:100%;height:100%;object-fit:contain;object-position:center bottom">`;}
  else{
    const [x,y,width,height]=design.crop,clip='pip-crop-'+(++spriteSerial);
    // The SVG viewport can be taller than its viewBox; clip the atlas itself too.
    element.style.backgroundImage='none';element.innerHTML=`<svg viewBox="${design.crop.join(' ')}" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" aria-hidden="true" style="display:block;overflow:hidden"><defs><clipPath id="${clip}" clipPathUnits="userSpaceOnUse"><rect x="${x}" y="${y}" width="${width}" height="${height}"/></clipPath></defs><image href="assets/pip-growth.png" width="1536" height="1024" clip-path="url(#${clip})"/></svg>`;
  }
  element.setAttribute('role','img');element.setAttribute('aria-label',dragonText(design.name));
}
const xpText=n=>String(Math.floor(n||0));
const dragonText=text=>text.replace(/\bPip\b/g,()=>state.dragon.name||'Pip');
function updateDragonLabels(){
  $('.dragonHeading span').textContent=state.dragon.name||'Pip';
  for(const [id,label] of [['dragonPanel','See Pip’s growth'],['resultGrowth','See Pip’s growth'],['dragonProgress','Progress towards Pip’s next stage'],['resultGrowthBar','Pip XP towards next growth'],['dragonStages','Pip’s growth stages'],['growthClose','Close Pip’s growth']])$('#'+id).setAttribute('aria-label',dragonText(label));
}
function updateDailyXP(){
  if(!state)return;const p=Core.bonusProgress(state,Date.now()),label='XP boost';
  const badge=$('#xpBonusBadge');badge.textContent=label;badge.hidden=!p.active||!['battle','result','mathIntro','mathChallenge','mathResult','summary','mission'].includes(state.screen);
  badge.setAttribute('aria-label','Extra XP on correct answers for the rest of today');
  $('#mapDailyGoal').textContent='Chapter finished today ✓';$('#mapDailyGoal').hidden=!p.chapters;
  $('#mapDailySummary').hidden=!(p.chapters||p.active||p.consistencyEarned);
  $('#mapDailySummary').dataset.boost=String(p.active);
  $('#mapBonus').hidden=!p.active;$('#mapBonus').textContent=label;
  const consistency=$('#mapConsistency');consistency.hidden=!p.consistencyEarned;consistency.textContent='Returning bonus +'+xpText(p.consistencyEarned)+' XP';
}
function openNaming(){if(state.dragon.stage<1)return;$('#growthPanel').hidden=true;$('#dragonNameInput').value=state.dragon.name||'Pip';$('#dragonNameMessage').textContent='';$('#dragonNamePanel').hidden=false;$('#dragonNameInput').focus();}
function maybeOfferName(){if(!state.dragon.evolution&&state.dragon.evolutionSeen>=1&&state.dragon.stage>=1&&!state.dragon.named&&!state.dragon.namingPromptSeen){state.dragon.namingPromptSeen=true;if(save())openNaming();}}
function growthCaption(p){
  if(p.growthStory)return dragonText('Pip is glowing! Read his story to grow');
  if(!p.next)return dragonText('Pip can fly');
  return Math.ceil(p.remaining)+' XP to '+dragonText(p.next.name);
}
function growthStepCaption(p){if(p.growthStory)return dragonText('Read Pip’s story to help him '+(Core.Adventure.gate(state)?.verb||'grow'));if(p.storyWait)return dragonText(p.storyWait);return p.next?xpText(p.stepRemaining)+' XP to step '+(p.steps+1)+' of 10':dragonText('Pip can fly');}
function renderChapter(element,compact=false){
  if(state.battle?.missionId){adventures.renderProgress(element,compact);return;}
  element.classList.remove('questProgress','compactQuest');
  const p=Core.chapterLocation(state,state.battle?.areaId);element.replaceChildren();
  const title=document.createElement('span');title.className='chapterLabel';title.textContent='Campaign '+p.campaignNumber+' · Chapter '+p.chapterNumber;
  const count=document.createElement('span');count.className='chapterCount';count.textContent=p.cleared+' / '+p.total+(compact?'':' chapters');
  const track=document.createElement('span');track.className='chapterTrack';track.setAttribute('role','progressbar');track.setAttribute('aria-label','Campaign '+p.campaignNumber+', '+p.campaign.name+': '+p.cleared+' of '+p.total+' chapters completed. Chapter '+p.chapterNumber+', '+p.area.name);track.setAttribute('aria-valuemin','0');track.setAttribute('aria-valuemax',String(p.total));track.setAttribute('aria-valuenow',String(p.cleared));
  const fill=document.createElement('span');fill.style.width=(100*p.cleared/p.total)+'%';track.append(fill);element.append(title,count,track);
}
function renderMap(deferEvolution=false){
  show('campaignMap');$('#pausePanel').hidden=true;
  renderSpeedLauncher();
  const progress=Core.storyProgress(state),growth=Core.dragonProgress(state);
  const terrain=$('.mapTerrain'),art=Content.campaignBackgrounds[progress.chapter.id]||Content.campaignBackgrounds['chapter-1'];
  terrain.style.backgroundImage=`url("${art.src}")`;
  terrain.style.backgroundSize='cover';terrain.style.backgroundPosition='center';
  $('#mapTitle').textContent=dragonText(progress.chapter.name);terrain.setAttribute('aria-label','Campaign '+progress.chapterNumber+' map');
  $('#chapterSelect').replaceChildren();Content.chapters.forEach((chapter,i)=>{
    const chip=document.createElement('span');chip.className='chapterBead'+(chapter.id===progress.chapter.id?' current':'')+(state.story.completedChapters.includes(chapter.id)?' complete':'');chip.textContent=String(i+1);chip.setAttribute('aria-label','Campaign '+(i+1)+(state.story.completedChapters.includes(chapter.id)?' complete':chapter.id===progress.chapter.id?' current':' locked'));$('#chapterSelect').append(chip);
  });
  $('#chapterCelebration').hidden=!state.story.mapPending;$('#chapterCelebration').textContent=progress.complete?'All done!':'New path!';
  const current=progress.areas.find(area=>area.status==='current')||progress.areas.filter(area=>area.available).at(-1);
  const location=Core.chapterLocation(state,current.id);terrain.setAttribute('aria-label','Campaign '+location.campaignNumber+', '+dragonText(location.campaign.name)+' map. Chapter '+location.chapterNumber+', '+current.name);
  selectedMapArea=selectedMapArea||current.id;
  const selected=progress.areas.find(area=>area.id===selectedMapArea)||current;
  const nodes=$('#mapNodes');nodes.replaceChildren();
  progress.areas.forEach((area,i)=>{
    const button=document.createElement('button');button.className='mapNode '+area.status+(area.id===selected.id?' selected':'');
    const destination=area.id===current.id;
    button.style.left=`clamp(90px,${area.x}%,calc(100% - 90px))`;button.style.top=area.y+'%';button.dataset.area=area.id;
    button.setAttribute('aria-label','Chapter '+(i+1)+', '+area.name+', '+(area.status==='future'?'coming soon':area.status==='cleared'?'explored':area.status==='current'?'current destination':'locked'));
    if(destination){button.id='mapContinue';button.classList.add('mapEntry');button.setAttribute('aria-label','Continue to chapter '+(i+1)+', '+area.name);}
    else button.setAttribute('aria-pressed',String(area.id===selected.id));
    const marker=document.createElement('span');marker.className='mapMarker';marker.textContent=area.status==='cleared'?'✓':String(i+1);
    const label=document.createElement('span');label.className='mapNodeName';label.textContent=area.name;
    if(destination){const arrow=document.createElement('span');arrow.className='mapEntryArrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='›';label.append(arrow);}
    const status=document.createElement('small');status.textContent=area.status==='cleared'?'Explored':'Locked';
    button.append(marker,label,status);button.onclick=destination?continueMap:()=>{selectedMapArea=area.id;renderMap();$('#mapNodes [data-area="'+area.id+'"]').focus?.();};nodes.append(button);
  });
  const hero=$('#mapTraveller');paintHero(hero,heroIndex());hero.setAttribute('aria-label','Your hero: '+classes[heroIndex()%3]);hero.style.left=`clamp(40px,calc(${current.x}% - var(--map-hero-offset,9%)),calc(100% - 54px))`;hero.style.top=`clamp(var(--map-hero-top,82px),calc(${current.y-3}% + var(--map-hero-shift,0px)),calc(100% - 100px))`;
  $('#mapStory').textContent=progress.cleared+' / '+progress.total+' chapters';
  $('#mapStory').setAttribute('aria-label','Campaign '+location.campaignNumber+': '+progress.cleared+' of '+progress.total+' chapters completed');
  paintPip($('#mapPip'));$('#dragonStage').textContent=dragonText(growth.current.name);$('#dragonXP').textContent=xpText(growth.xp)+' XP';
  $('#dragonNext').textContent=growth.growthStory?dragonText('Pip is glowing!'):growth.next?growth.steps+' / 10 growth steps':'Ready to fly';$('#mapGrowthSummary').textContent='';
  const fraction=growth.fraction;const bar=$('#dragonProgress');bar.querySelector('span').style.width=(100*fraction)+'%';bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');bar.setAttribute('aria-valuenow',String(Math.floor(100*fraction)));bar.setAttribute('aria-valuetext','XP towards growth. '+growthCaption(growth));
  bar.classList.add('steppedGrowth');bar.setAttribute('aria-valuetext',growthStepCaption(growth)+'. '+growthCaption(growth));
  $('#dragonTapHint').textContent=dragonText(growth.next?'XP · Tap Pip':'Tap Pip');
  {const n=Core.heldShields(state);$('#mapShield').hidden=!n;$('#mapShield').innerHTML=shieldIcon+shieldBadge(n);$('#mapShield').setAttribute('aria-label',n>1?'Two shields ready: they protect the next two hits':'One shield ready: protects the next hit');}
  const stages=$('#dragonStages');stages.replaceChildren();Content.dragonStages.forEach((stage,i)=>{
    const item=document.createElement('li');item.className=i===growth.stage?'current':i<growth.stage?'earned':'future';
    const art=document.createElement('span');art.className='stagePortrait';paintPip(art,i);
    const label=document.createElement('span');label.textContent=stage.name.replace(' Pip','');const xp=document.createElement('small');xp.textContent=i<=growth.stage?'✓':stage.xp+' XP';
    item.append(art,label,xp);stages.append(item);
  });updateDailyXP();save();if(!deferEvolution&&!maybeEvolution())maybeOfferName();
}
function clearCombat(){
  window.BlitzMotion?.cancelAll();
  clearTimeout(impactTimer);impactTimer=null;
  if(pendingHealth){pendingHealth=null;if(state?.battle)renderHealth();}
  $('#resultRetreat').classList.remove('retreatMoving');
  $('#defeatScene').hidden=true;$('#defeatScene').classList.remove('escaping');sound.cancelEffects();
  $('#heroHearts').classList.remove('shieldBlocked');
  $('#combatEffects').className='combatEffects';$('#combatEffects .castBeam')?.remove();for(const fx of $$('#combatEffects .riderFx'))fx.remove();$('#battle').classList.remove('blazeShake');
  $('#battleHeroImg').classList.remove('attack','mageCast','riderCast','heroHit','heroDefeated');
  $('#enemyFace').classList.remove('enemyHit','enemyAttack','enemyDefeated');
  for(const el of $$('#enemyFace .memberMotion'))el.classList.remove('enemyHit','enemyAttack','enemyDefeated');
  for(const el of $$('#enemyFace .retiring'))el.classList.remove('retiring');
  $('#battle .battlePip').classList.remove('pipAssist','pipCelebrate','pipDodge','pipFinisher');
  $('#battleCompanion').classList.remove('protecting');
}
function cancelWork(){window.BlitzFeedback.close();$('.quickWordReward')?.remove();adventures.stopTiming();clearTimeout(storyControls?.loadTimer);clearTimeout(timer);timer=null;epoch++;narrator.cancel();clearCombat();$('#evolution').classList.add('motionPaused');sound.configure({narrating:false});}
function later(fn,ms){const token=epoch;clearTimeout(timer);timer=setTimeout(()=>{if(!paused&&!blocked&&token===epoch)fn();},ms);}
function activityCategory(){
  if(!state||paused||blocked||!playing||window.BlitzFeedback.isOpen()||state.screen==='evolution')return null;
  if(state.activity==='mathChallenge'&&state.screen==='mathChallenge'&&state.math.round?.status==='playing')return 'math';
  if(state.activity==='battle'&&state.screen==='battle'&&!state.battle.introPending&&state.battle.question)return state.battle.demo?'demo':'practice';
  if(state.activity==='teaching'&&state.screen==='teaching')return state.teaching?.returnTo==='demo'||state.battle?.demo?'demo':'practice';
  if(state.activity==='assessment'&&state.screen==='assessment'&&state.assessment.instructionsSeen&&state.assessment.progress?.question)return 'assessment';
  return null;
}
function drainExcluded(){const ms=playClock.takeExcluded();if(state&&ms)Core.recordTime(state,ms,'idle',Date.now());}
function account(){
  syncSound();
  if(state){adventures.timeTap();if(state.screen==='mission')updateDailyXP();}
  const now=performance.now();lastTick=now;if(!state)return;
  const category=activityCategory(),delta=playClock.sample({mono:now,wall:Date.now(),category,visible:!document.hidden,focused:windowFocused});
  drainExcluded();
  if(category==='math'){
    if(Core.tickMath(state,delta,Date.now())){playClock.discard();drainExcluded();cancelWork();renderMath();}
    else updateMathHud();
  }
  const q=Core.getQuestion(state);
  if(category&&category!=='math'&&q&&!q.answeredAt){if(q.phase==='word')q.wordViewedMs+=delta;if(q.phase==='choices')q.responseMs+=delta;}
  if((category||state.activity==='chapterStory')&&playClock.expired&&!document.hidden&&windowFocused)pause('idle');
  updateReadingClock();
}
function confirmActivity(){
  account();if(paused||blocked)return false;
  if(state.screen==='mission'){playClock.reset(performance.now());updateDailyXP();return true;}
  if(playClock.expired)return false;
  for(const part of playClock.confirm(performance.now()))Core.recordTime(state,part.ms,part.category,part.end);
  drainExcluded();updateDailyXP();return true;
}
function formatTime(ms){const seconds=Math.floor(ms/1000);return Math.floor(seconds/60)+' min '+String(seconds%60).padStart(2,'0')+' sec';}
// Active play today: the same sum as the Parents "Active play today" card (battles, teaching, number duels,
// placement checks, quest riddles and story quests, plus first-time Turtle Race time from its own save).
function activeTodayMs(raceMs,now=Date.now()){
  const day=Core.dayKey(now),d=state.timing.days[day]||{};
  return (d.practice||0)+(d.math||0)+(d.assessment||0)+(d.demo||0)+(state.expedition?.riddleDays?.[day]||0)+raceMs;
}
// The race save cannot change while this page is open, so it is read once per day or on return to the tab.
let raceTodayCache=null,readingShown={day:null,ms:0};
function raceTodayMs(now=Date.now()){
  const day=Core.dayKey(now);
  if(raceTodayCache?.day!==day){let text=null;try{text=window.localStorage.getItem(Core.RACE_KEY);}catch{}const race=Core.riddleTime(text,now);raceTodayCache={day,ms:race.unreadable?0:race.todayMs};}
  return raceTodayCache.ms;
}
const READING_CLOCK_SCREENS=['adventureHub','mission','creatureBook','route','campaignMap','teaching','assessment','battle','chapterStory','handoff','result','mathIntro','mathChallenge','mathResult','summary'];
function clockText(ms){const total=Math.floor(ms/1000),h=Math.floor(total/3600),m=Math.floor(total%3600/60),sec=String(total%60).padStart(2,'0');return h?h+':'+String(m).padStart(2,'0')+':'+sec:m+':'+sec;}
// Shows confirmed time plus the provisional time of the current question, so it ticks while he reads.
// Provisional time can still be discarded after 30 s idle; the display never steps back within a day.
function updateReadingClock(){
  const clock=$('#readingClock');if(!clock||!state)return;
  clock.hidden=!state.profile?.name||!READING_CLOCK_SCREENS.includes(state.screen);$('#app').classList.toggle('readingClockOn',!clock.hidden);if(clock.hidden)return;
  const now=Date.now(),day=Core.dayKey(now),pending=playClock.expired?0:playClock.pending.reduce((sum,x)=>sum+x.ms,0);
  const ms=Math.max(activeTodayMs(raceTodayMs(now),now)+pending,readingShown.day===day?readingShown.ms:0);readingShown={day,ms};
  const text=clockText(ms);if(clock.dataset.text===text)return;clock.dataset.text=text;
  clock.querySelector('.readingClockTime').textContent=text;
  const minutes=Math.floor(ms/60000);clock.setAttribute('aria-label','Reading time today: '+minutes+' minute'+(minutes===1?'':'s'));
}
function numberInWords(value){
  const small=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
  const tens=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
  if(value<20)return small[value];
  if(value<100)return tens[Math.floor(value/10)]+(value%10?'-'+small[value%10]:'');
  return small[Math.floor(value/100)]+' hundred'+(value%100?' and '+numberInWords(value%100):'');
}
function openParentGate(){
  home();const first=300+Math.floor(Math.random()*700),second=40+Math.floor(Math.random()*210);parentAnswer=first-second;
  $('#parentQuestion').textContent='What is '+numberInWords(first)+' minus '+numberInWords(second)+'?';
  $('#parentAnswer').value='';$('#parentGateMessage').textContent='';$('#parentGate').hidden=false;$('#parentAnswer').focus();
}
function renderParent(){
  $('#parentStoriesEnabled').checked=state.settings.storiesEnabled===true;
  $('#parentLegacyEnabled').checked=state.settings.legacyEnabled===true;
  $('#parentStoryFights').checked=state.settings.storyFights===true;
  const p=Core.parentProgress(state,Date.now()),g=Core.dragonProgress(state);show('parentDashboard');
  // Turtle Race reading time (its own device-local save) counts as active play; it never earns the daily boost.
  let raceText=null;try{raceText=window.localStorage.getItem(Core.RACE_KEY);}catch{}
  const race=Core.riddleTime(raceText,Date.now());
  raceTodayCache={day:Core.dayKey(Date.now()),ms:race.unreadable?0:race.todayMs};$('#parentToday').textContent=formatTime(activeTodayMs(race.todayMs));
  $('#parentTotal').textContent=formatTime(p.activeMs+Core.Adventure.report(state).riddleMs+race.totalMs);
  $('#parentRace').textContent=race.unreadable?'Unreadable':formatTime(race.totalMs);
  $('#parentRaceToday').textContent=race.unreadable?'The Turtle Race save could not be read; it was left unchanged.':'Today: '+formatTime(race.todayMs);$('#parentPractice').textContent=formatTime(p.totals.practice+p.totals.math+Core.Adventure.report(state).riddleMs);
  $('#parentMath').textContent=formatTime(p.totals.math)+' multiplication · PR: '+(state.math.best===null?'not set':state.math.best+' points in 60 seconds')+'.';
  $('#parentIdle').textContent=formatTime(p.totals.idle);$('#parentLegacy').textContent=formatTime(p.legacyMs);
  $('#parentGrowth').textContent=dragonText(g.current.name)+' · '+xpText(g.xp)+' XP. '+growthCaption(g)+'.';
  const bonus=Core.bonusProgress(state,Date.now());$('#parentConsistency').textContent=bonus.practiceDays+' practice days in the last 7 days (at least 10 active minutes each). '+(bonus.consistencyEarned?'Returning bonus today: +'+xpText(bonus.consistencyEarned)+' XP.':bonus.active?'Daily reward earned. Returning bonuses apply on future practice days.':bonus.consistencyXP?'Reach 10 active minutes today for +'+xpText(bonus.consistencyXP)+' returning XP, alongside the daily reward.':'Return on another day for a small consistency bonus.');
  $('#parentLearning').textContent=p.introduced+' / '+Content.words.length+' words introduced · '+p.practiced+' practiced twice · '+p.correct+' / '+p.independent+' unaided answers correct.';
  const challenge=Core.adaptiveChallenge(state);
  const pace=Core.challengePaceSummary(state),band=Math.round(challenge.low*100)+'–'+Math.round(challenge.high*100)+'%';
  const paceText=pace.selfPaced?'Crawl is untimed, so familiar words are not sped up.':pace.steps?'Familiar words now flash for '+(pace.familiarMs/1000).toFixed(2)+' s ('+pace.steps+' step'+(pace.steps===1?'':'s')+' faster than the chosen '+(pace.baseMs/1000).toFixed(2)+' s); new words keep the chosen pace.':'Familiar words flash at the chosen pace ('+(pace.baseMs/1000).toFixed(2)+' s).';
  $('#parentChallenge').textContent='Automatic word challenge · aiming for '+band+' unaided success. '+(challenge.total?challenge.correct+' / '+challenge.total+' recent checks ('+Math.round(challenge.accuracy*100)+'%). ':'Collecting first checks. ')+({support:'Fewer new words; more support and practice.',steady:'Balancing new words and practice.',stretch:'Moving into new words sooner.'}[challenge.mode])+' '+(Core.openWords(state)>=Core.OPEN_WORD_CAP?'New words are paused: '+Core.openWords(state)+' words are still being learned, and new words return below '+Core.OPEN_WORD_CAP+'. ':'Up to '+Core.OPEN_WORD_CAP+' words are learned at a time (now '+Core.openWords(state)+'). ')+paceText+' Help requests count as not yet known; interrupted displays are excluded. Delayed recall is tracked separately.';
  renderParentLearning();
  const checked=p.storyChecks.filter(r=>typeof r.correct==='boolean'),matched=checked.filter(r=>r.correct).length;
  $('#parentStorySummary').textContent=checked.length?matched+' / '+checked.length+' first choices matched · '+checked.filter(r=>r.helped).length+' used listening.':'No picture choices recorded yet.';
  const stories=$('#parentStories');stories.replaceChildren();
  for(const record of p.storyChecks){
    const place=Core.chapterLocation(state,record.areaId),row=document.createElement('tr');
    const result=record.pictureUnavailable?'Pictures unavailable':record.correct===true?'Matched':record.correct===false?'Other picture':'Earlier confirmation; no picture check';
    const help=record.readingVersion?[record.listenedSentence?'Sentence':null,...(record.listenedWords||[]).map(word=>'Word: '+word)].filter(Boolean).join('; ')||'None':record.helped?'Listen used (earlier version)':'None recorded';
    for(const value of [place.campaignNumber+'.'+place.chapterNumber+' '+place.area.name,record.sentence?dragonText(record.sentence):'Earlier sentence',result,help]){const cell=document.createElement('td');cell.textContent=value;row.append(cell);}
    stories.append(row);
  }
  let riddleText=null;try{riddleText=window.localStorage.getItem(Core.RIDDLE_KEY);}catch{}
  const riddles=Core.riddleTime(riddleText,Date.now()),missions=Core.Adventure.report(state);
  $('#parentMissions').textContent=missions.completed+' / '+Core.Adventure.Data.missions.length+' missions complete · '+missions.seen+' / '+Content.creatures.length+' creatures discovered · '+missions.studied+' secrets learned · '+missions.champions+' guardian stamps. '+missions.correct+' / '+missions.firsts+' first riddle answers correct; '+missions.helped+' first answers used a clue or listening.';
  riddles.totalMs+=missions.riddleMs;riddles.todayMs+=missions.days[Core.dayKey(Date.now())]||0;
  for(const [day,ms] of Object.entries(missions.days))riddles.days[day]=(riddles.days[day]||0)+ms;
  $('#parentRiddles').textContent=riddles.unreadable?'Unreadable':formatTime(riddles.totalMs);
  $('#parentRiddlesToday').textContent=riddles.unreadable?'The story save could not be read; it was left unchanged.':'Today: '+formatTime(riddles.todayMs);
  const timing=new Map(p.days),dates=[...new Set([...timing.keys(),...Object.keys(riddles.days),...Object.keys(race.days)])].sort((a,b)=>b.localeCompare(a));
  const body=$('#parentDays');body.replaceChildren();
  for(const date of dates.slice(0,30)){
    const d={practice:0,math:0,assessment:0,demo:0,idle:0,...(timing.get(date)||{})};
    const row=document.createElement('tr');for(const value of [date,formatTime(d.practice),formatTime(riddles.days[date]||0),formatTime(race.days[date]||0),formatTime(d.math||0),formatTime(d.assessment+d.demo),formatTime(d.idle)]){const cell=document.createElement('td');cell.textContent=value;row.append(cell);}body.append(row);
  }
  $('#parentEmpty').hidden=dates.length>0;populateSoundSettings();$('#backupStatus').textContent='';renderSyncStatus();save();
}
function parentRow(body,values){
  const row=document.createElement('tr');for(const value of values){const cell=document.createElement('td');cell.textContent=value;row.append(cell);}body.append(row);return row;
}
function parentSeconds(ms){return Number.isFinite(ms)?(ms/1000).toFixed(1)+' s':'—';}
function parentDate(at){const d=new Date(at);return at&&Number.isFinite(d.getTime())?d.toLocaleString():'Not recorded';}
function renderParentLearning(){
  parentReport=Core.parentLearning(state,Date.now());$('#parentWordDetail').hidden=true;
  $('#parentQuickSummary').textContent=parentReport.words.filter(w=>w.quick).length+' / '+parentReport.words.filter(w=>w.status!=='new').length+' encountered words have a quick answer recorded.';
  const legend=$('#parentWordLegend');legend.replaceChildren();
  for(const [key,label] of Object.entries(Core.WORD_STATUS)){const item=document.createElement('span');item.className='wordStatus '+key;item.textContent=label+' · '+parentReport.counts[key];legend.append(item);}
  renderParentWordMap();
  const weeks=$('#parentWeeks');weeks.replaceChildren();
  for(const week of parentReport.weeks)parentRow(weeks,[week.week,week.unknown?'Unavailable':week.words?week.correct+' / '+week.words:'No checks',week.rate===null?'—':Math.round(week.rate*100)+'%']);
  $('#parentRetentionNote').textContent=parentReport.weeks.some(w=>w.unknown)?'Some older weeks lack the detail needed to identify the first check of each word. They are marked unavailable; their saved totals are preserved.':'No checks means there is no qualifying evidence for that week, not a score of zero. Earlier archived detail may be unavailable.';
  const mixups=$('#parentMixups');mixups.replaceChildren();
  for(const mixup of parentReport.mixups.slice(0,10))parentRow(mixups,[mixup.word+' → '+mixup.chosen,mixup.count]);
  $('#parentMixupsEmpty').textContent=parentReport.mixups.length?'Top '+Math.min(10,parentReport.mixups.length)+(parentReport.mixups.length===1?' pair':' pairs')+', including archived answers.':'No unaided wrong choices recorded.';
  const slow=$('#parentSlow');slow.replaceChildren();
  for(const word of parentReport.slowest.slice(0,10))parentRow(slow,[word.word,parentSeconds(word.averageMs),word.timed]);
  $('#parentSlowEmpty').textContent=parentReport.slowest.length?'Top '+Math.min(10,parentReport.slowest.length)+' words, including archived timings.':'No valid unaided response times recorded.';
  const positions=$('#parentErrorPositions');positions.replaceChildren();
  for(const [key,label] of [['start','Start'],['middle','Middle'],['end','End'],['vowel','Vowels'],['consonant','Consonants']]){
    const item=document.createElement('div'),number=document.createElement('strong'),name=document.createElement('span');number.textContent=parentReport.positions[key];name.textContent=label;item.append(number,name);positions.append(item);
  }
}
function renderParentWordMap(){
  if(!parentReport)return;
  const search=$('#parentWordSearch').value.trim().toLowerCase(),filter=$('#parentWordFilter').value;
  const words=parentReport.words.filter(w=>w.word.toLowerCase().includes(search)&&(filter==='all'||filter==='quick'&&w.quick||w.status===filter));
  $('#parentWordCount').textContent=words.length+' / '+Content.words.length+' words shown. Tap a word for its history.';
  const map=$('#parentWordMap');map.replaceChildren();
  const groups=Content.chapters.map((c,i)=>({...c,label:'Campaign '+(i+1)+' · '+dragonText(c.name)}));
  const lastBatch=Math.max(...Content.words.map(w=>w.batch||0));   // 1-8: words 201-1000; 9-18: words 1001-2000 (10 December 2026)
  for(let batch=1;batch<=lastBatch;batch++)groups.push({label:'More words · '+batch,words:Content.words.filter(w=>w.batch===batch).map(w=>w.w)});
  for(const chapter of groups){
    const groupWords=words.filter(w=>chapter.words.includes(w.word));if(!groupWords.length)continue;
    const group=document.createElement('section'),heading=document.createElement('h3'),grid=document.createElement('div');group.className='wordMapGroup';grid.className='wordMapGrid';heading.textContent=chapter.label;
    for(const word of groupWords){
      const button=document.createElement('button'),name=document.createElement('span'),status=document.createElement('small');
      button.className='parentWord wordStatus '+word.status;button.dataset.word=word.word;button.dataset.status=word.status;button.dataset.quick=String(word.quick);
      button.setAttribute('aria-label',word.word+', '+word.label+(word.quick?', quick answer recorded':'')+', show history');
      name.textContent=word.word;status.textContent=word.status==='kept7'?'7 days':word.status==='kept30'?'30 days':word.label;button.append(name,status);
      if(word.quick){const quick=document.createElement('span');quick.className='wordQuick';quick.textContent='⚡';quick.setAttribute('aria-hidden','true');button.append(quick);}
      button.onclick=()=>openParentWord(word,button);grid.append(button);
    }
    group.append(heading,grid);map.append(group);
  }
}
function openParentWord(word,button){
  parentWordReturn=button;$('#parentWordTitle').textContent=word.word+' · '+word.label;
  $('#parentWordSummary').textContent=word.correct+' / '+word.independent+' unaided practice answers correct · '+word.helped+' helped · '+word.teaching+' teaching visits · '+word.support+' help events · '+word.quickAnswers+' quick '+(word.quickAnswers===1?'answer. ':'answers. ')+(word.timed?'Average response '+parentSeconds(word.averageMs)+' from '+word.timed+' timed '+(word.timed===1?'answer.':'answers.'):'No valid response timing yet.');
  const mixups=Object.entries(word.wrong).sort((a,b)=>b[1]-a[1]);$('#parentWordDifficulties').hidden=!mixups.length;
  $('#parentWordDifficulties').textContent=mixups.length?'Mix-ups: '+mixups.map(([chosen,count])=>chosen+' ('+count+')').join(', ')+'. Letter differences: start '+word.positions.start+' · middle '+word.positions.middle+' · end '+word.positions.end+' · vowels '+word.positions.vowel+' · consonants '+word.positions.consonant+'.':'';
  const dates=[];for(const [key,label] of [[word.introducedAt?'introducedAt':'firstAt',word.introducedAt?'Introduced':'First saved practice'],['securedAt','Secured'],['kept7At','Kept after 7 days'],['kept30At','Kept after 30 days'],['lastAt','Last seen'],['dueAt','Next review']])if(word[key])dates.push(label+': '+parentDate(word[key]));
  $('#parentWordDates').textContent=dates.join(' · ')||'No practice dates recorded.';
  $('#parentWordArchive').textContent=(word.archivedAnswers||word.archivedTeaching||word.archivedSupport?word.archivedAnswers+' older practice answers, '+word.archivedTeaching+' teaching visits and '+word.archivedSupport+' help events are included in the totals above; their individual events are no longer stored. ':'All retained events for this word are listed below. Reading-check and demo answers are separate from practice totals. ')+'Older records may not show how long the word was unseen. Those records are not used for retention.';
  const body=$('#parentWordEvents'),events=Core.parentWordHistory(state,word.word);body.replaceChildren();
  for(const event of events)parentRow(body,[parentDate(event.at),event.kind,(event.chosen?event.chosen+' · ':'')+event.outcome.replace(/-/g,' '),parentSeconds(event.responseMs),Number.isFinite(event.gapMs)?(event.gapMs/Core.DAY).toFixed(1)+' days':'—']);
  $('#parentWordHistoryEmpty').textContent=events.length?'Recent saved events, newest first.':'No individual events remain for this word.';
  $('#parentWordDetail').hidden=false;$('#parentWordDetail').scrollIntoView?.({block:'start'});$('#parentWordTitle').focus();
}
$('#parentWordSearch').oninput=$('#parentWordFilter').onchange=()=>{if(parentReport){$('#parentWordDetail').hidden=true;renderParentWordMap();}};
$('#parentWordClose').onclick=()=>{$('#parentWordDetail').hidden=true;if(parentWordReturn?.isConnected){parentWordReturn.focus();parentWordReturn.scrollIntoView?.({block:'center'});}};
function renderSyncStatus(info=progressSync?.status()){
  const el=$('#syncStatus');if(!el)return;
  info=info||{message:'Progress sharing is unavailable in this browser.'};
  el.textContent=info.message||(info.paired?(info.paused?'Sharing paused.':info.lastSyncedAt?'Last synced: '+new Date(info.lastSyncedAt).toLocaleString()+'. Updates send automatically while the game is open.':'Connected. Waiting for the first update.'):'Not connected. Open your personal pairing link on this iPad.');
  if(info.paired){el.textContent+=' '+(info.historyError||('Events waiting: '+(info.pendingEvents||0)+'. '+(info.historyVersion===2?'Detailed reports available. ':'Detailed report upgrade pending. ')+(info.historySince?'Retained history starts '+new Date(info.historySince).toLocaleDateString()+'. ':'')+(info.archivedAnswers?info.archivedAnswers+' older answers were compacted locally; only their totals may be available.':'')));}
  if(info.mirrorStatus)el.textContent+=' '+info.mirrorStatus;
  for(const id of ['syncNow','syncPause','syncDelete']){const b=$('#'+id);b.hidden=!info.paired&&!info.pendingPair;b.disabled=!!info.deleting;}
  $('#syncPairForm').hidden=!!info.paired||!!info.pendingPair;
  $('#syncPause').textContent=info.paused?'Resume sharing':'Pause sharing';
}
function startProgressSync(){
  if(!window.BlitzProgressSync||!window.crypto?.subtle||!window.fetch)return;
  try{
    progressSync=BlitzProgressSync.create({storage:window.localStorage,readState:()=>{const raw=window.localStorage.getItem(KEY);return raw?Core.unpackSave(JSON.parse(raw)):null;},fetch:window.fetch.bind(window),crypto:window.crypto,locks:navigator.locks,pack:Core.packSave,history:window.BlitzSyncHistory?.create(window.indexedDB),reports:s=>{const p=Core.parentLearning(s);return {words:p.words.filter(w=>w.status!=='new'),weeks:p.weeks};},summary:s=>{
      const p=Core.parentLearning(s),recent=s.campaign.battleRecords.filter(r=>r.task==='battle').slice(-50),independent=recent.filter(r=>!r.supported),missions=Core.Adventure.report(s);
      return {xp:s.dragon.xp,counts:p.counts,recent:{answers:recent.length,independent:independent.length,correct:independent.filter(r=>r.correct===true).length,helped:recent.filter(r=>r.supported).length},needsPractice:p.words.filter(w=>w.answers&&w.correct<w.independent).sort((a,b)=>(b.independent-b.correct)-(a.independent-a.correct)).slice(0,12).map(w=>({word:w.word,status:w.status,correct:w.correct,independent:w.independent,helped:w.helped})),missions:{completed:missions.completed,current:s.expedition?.current?.missionId||null,step:s.expedition?.current?.step??null},recentDays:Object.entries(s.timing.days).sort(([a],[b])=>b.localeCompare(a)).slice(0,7)};
    },build:$('meta[name="blitzword-build"]')?.content||'',onStatus:renderSyncStatus});
    const code=new URLSearchParams(location.hash.slice(1)).get('sync');
    if(code){history.replaceState(null,'',location.pathname+location.search);progressSync.pair(code);}
    $('#syncConnect').onclick=()=>{
      const code=BlitzProgressSync.pairingCode($('#syncPairLink').value);
      if(!code){$('#syncStatus').textContent='Please paste the complete personal pairing link.';return;}
      try{progressSync.pair(code);$('#syncPairLink').value='';}catch{$('#syncStatus').textContent='Pairing could not be saved. Your game save is unchanged.';}
    };
    $('#syncPairLink').addEventListener('keydown',event=>{if(event.key==='Enter')$('#syncConnect').click();});
    $('#syncNow').onclick=()=>progressSync.flush(true);
    $('#syncPause').onclick=()=>progressSync.pause(!progressSync.status().paused);
    $('#syncDelete').onclick=()=>{if(confirm('Delete the shared progress copy and disconnect this iPad? The game and its local save will stay unchanged. The latest encrypted GitHub report will be removed; older encrypted versions remain in Git history.'))progressSync.remove();};
    setInterval(()=>{if(!document.hidden)void progressSync.flush();},30000);
    window.addEventListener('online',()=>void progressSync.flush(true));
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)void progressSync.flush(true);});
    void progressSync.flush(true);renderSyncStatus();
  }catch{renderSyncStatus({message:'Progress sharing could not start. Your local game save is unchanged.'});}
}

function backupStatus(text,target='#backupStatus'){$(target).textContent=text;}
function backupDate(at){const d=new Date(at),pad=n=>String(n).padStart(2,'0');return d.getDate()+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()]+' '+d.getFullYear()+', '+pad(d.getHours())+':'+pad(d.getMinutes());}
function backupLine(label,p){return label+': '+p.name+' · '+p.xp+' XP · '+p.words+' words introduced · '+p.chapters+' chapters cleared';}
// iPad: the share sheet offers Save to Files, also in a Home Screen app. Elsewhere, download the file.
function saveBackupFile(target='#backupStatus'){
  const file=backupFile(state,{now:Date.now(),build:$('meta[name="blitzword-build"]')?.content||''}),nav=navigator;
  let shared=null;try{shared=window.File?new window.File([file.text],file.name,{type:'application/json'}):null;}catch(e){shared=null;}
  if(shared&&nav.maxTouchPoints>0&&typeof nav.share==='function'&&nav.canShare?.({files:[shared]})){
    try{nav.share({files:[shared]}).then(()=>backupStatus('Backup file ready: '+file.name+'. Keep it somewhere safe, such as Files or iCloud Drive.',target),
      error=>{if(error?.name==='AbortError')backupStatus('No backup file was saved.',target);else downloadBackup(file,target);});}
    catch(e){downloadBackup(file,target);}
    return;
  }
  downloadBackup(file,target);
}
function downloadBackup(file,target){
  const url=window.URL.createObjectURL(new window.Blob([file.text],{type:'application/json'})),link=document.createElement('a');
  link.href=url;link.download=file.name;link.hidden=true;document.body.append(link);link.click();link.remove();
  setTimeout(()=>window.URL.revokeObjectURL(url),60000);
  backupStatus('Backup file downloaded: '+file.name+'. On iPad, find it in the Files app under Downloads.',target);
}
function chooseBackupFile(){const input=$('#backupFile');input.value='';input.click();}
function readBackupFile(){
  const file=$('#backupFile').files?.[0];if(!file)return;
  if(file.size>BACKUP_LIMIT){backupStatus('This file is too large to be a BlitzWord backup. Nothing was changed.');return;}
  const reader=new window.FileReader();
  reader.onload=()=>restoreBackup(String(reader.result));
  reader.onerror=()=>backupStatus('This file could not be opened. Nothing was changed.');
  backupStatus('Reading the backup file…');reader.readAsText(file);
}
function restoreBackup(text){
  let backup;try{backup=readBackup(text);}catch(e){backupStatus(e.message);return;}
  const now=Date.now(),from=backupSummary(backup.state,now),current=backupSummary(state,now);
  const behind=from.xp<current.xp||from.words<current.words;
  const message='Replace the progress on this device with this backup?\n\n'+backupLine('Backup'+(backup.exportedAt?' from '+backupDate(backup.exportedAt):''),from)+'\n'+backupLine('This device now',current)+
    (behind?'\n\nThis backup has less progress than this device.':'')+'\n\nA copy of the current progress stays on this device.';
  if(!confirm(message)){backupStatus('Restore cancelled. Nothing was changed.');return;}
  // Save first so the kept copy holds the latest current progress.
  if(blocked||!save()){backupStatus('Progress could not be saved, so the backup was not restored.');return;}
  let payload;try{payload=store.restore(backup.state,state.revision);}catch(e){if(e.code==='space')backupStatus(e.message);else storageProblem(e);return;}
  // Never save the replaced progress again; reload from the restored save.
  state=Core.unpackSave(JSON.parse(payload));blocked=true;backupStatus('Backup restored. Reloading…');location.reload();
}
function storageProblem(error) {
  blocked=true;paused=true;cancelWork();
  $('#saveMessage').textContent=error.message;
  $('#retrySave').hidden=error.code==='corrupt'||error.code==='conflict'||!state;
  $('#reloadSaved').hidden=!!state&&error.code==='storage';
  // A failed save leaves the newest progress only in memory; let a grown-up keep it as a file.
  $('#saveNoticeBackup').hidden=!(state&&error.code==='storage');$('#saveNoticeStatus').textContent='';
  $('#saveNotice').hidden=false;
}
// Meaningful events save at once; the play tick only saves the time ledger every SAVE_EVERY_MS.
const SAVE_EVERY_MS=10000;let lastSaveAt=-Infinity;
function save(){account();try{store.save(state);void progressSync?.capture(state);lastSaveAt=performance.now();return true;}catch(e){storageProblem(e);return false;}}
function show(id) {
  closeSpeed(false);
  $$('.screen').forEach(el=>el.classList.toggle('active',el.id===id));
  $('#app').classList.toggle('mapHome',id==='campaignMap');
  $('#pauseBtn').hidden=!['battle','assessment','result','mathChallenge','chapterStory','evolution','mission'].includes(id);
  $('#homeBtn').hidden=['setup','route','campaignMap','adventureHub','parentDashboard'].includes(id);
  $('#backBtn').hidden=id!=='hero';
  if(!['battle','assessment'].includes(id))$('#wordReady').hidden=true;
  state.screen=id;syncSound();updateDailyXP();updateDragonLabels();updateReadingClock();
  renderScenery(id);
  $$('#'+id+' [data-sprite="6"]').forEach(element=>paintPip(element));
}
// Scenery is presentation only: derive it from saved encounter/story IDs, never save an image URL.
function renderScenery(screen){
  const layer=$('#chapterScenery');
  if(screen==='campaignMap'){
    // The full-screen map terrain owns its one active image; no hidden atlas download.
    layer.hidden=true;layer.dataset.area='';layer.style.backgroundImage='none';
    return;
  }
  const active=['battle','teaching','result','chapterStory','mathIntro','mathChallenge','mathResult','summary','handoff'].includes(screen);
  layer.hidden=!active;if(!active)return;
  const areaId=(screen==='chapterStory'?state.story.scene?.areaId:null)
    ||(screen.startsWith('math')?state.math.round?.areaId:null)
    ||state.battle?.areaId||Core.chapterLocation(state).area.id;
  const sky=['battle','teaching','result'].includes(screen)&&skyBattle(),art=sky?skyArt():Content.chapterBackgrounds[areaId]||Content.chapterBackgrounds['lantern-trail'];
  layer.dataset.area=sky?'sky':areaId;layer.style.backgroundSize='cover';layer.style.backgroundPosition='center';
  // Multiple CSS layers give an immediate fallback on 404/slow image loading. No preload loop.
  // A sky battle falls back to a painted gradient sky until its picture loads.
  layer.style.backgroundImage=sky?`url("${art.src}"),linear-gradient(180deg,#5f9fd9 0%,#a9d4f2 55%,#fbe7c2 100%)`:`url("${art.src}"),url("assets/forest-clearing.webp")`;
}
function speak(text,{onEnd=null,onBoundary=null,clip=null}={}) {
  const token=epoch;syncSound();sound.configure({narrating:true});
  // A recorded story clip says the original words, so it is used only when the dragon is still called Pip.
  const shown=dragonText(text);
  narrator.speak(shown,{preferred:state.settings.voiceURI||'',clip:shown===text?clip:null,
    onEnd:()=>{if(token===epoch)sound.configure({narrating:false});if(token===epoch&&!paused&&!blocked&&onEnd)onEnd();},
    onBoundary:event=>{if(token===epoch&&!paused&&!blocked&&onBoundary)onBoundary(event);}});
}
function populateVoices(){
  const select=$('#voiceChoice'),voices=(window.speechSynthesis?.getVoices()||[]).filter(v=>/^en[-_]/i.test(v.lang)).sort((a,b)=>BlitzAudio.rankVoice(b)-BlitzAudio.rankVoice(a));
  select.replaceChildren(new Option('Automatic', ''));
  voices.forEach(v=>select.append(new Option(v.name+' ('+v.lang+')',v.voiceURI)));
  select.value=state.settings.voiceURI||'';
}

function renderHeroes(){
  const grid=$('#heroGrid');grid.replaceChildren();
  (MALE_MAGE_ONLY?['Mage']:classes).forEach((name,i)=>{
    const button=document.createElement('button');button.className='heroCard'+((MALE_MAGE_ONLY||state.profile.heroClass===name)?' selected':'');
    button.setAttribute('aria-pressed',String(MALE_MAGE_ONLY||state.profile.heroClass===name));
    const portrait=document.createElement('span');portrait.className='sceneSprite';portrait.setAttribute('role','img');const label=document.createElement('div');label.className='heroName';label.textContent=name;
    paintHero(portrait,MALE_MAGE_ONLY?0:(state.profile.gender==='boy'?0:3)+i);button.append(portrait,label);
    button.onclick=()=>{if(!MALE_MAGE_ONLY){state.profile.heroClass=name;state.profile.heroIndex=heroIndex();}if(save())renderHeroes();};grid.append(button);
  });
}
function home() {
  if(state.screen==='mission')adventures.timeTap();
  const deferEvolution=state.screen==='evolution'&&!!state.dragon.evolution;
  if(playing&&!paused)confirmActivity();account();Core.interruptQuestion(state);cancelWork();paused=true;playing=false;playClock.discard();drainExcluded();
  $('#pausePanel').hidden=true;
  selectedMapArea=null;
  $('#mapStoryPilot').hidden=state.settings.storiesEnabled!==true;
  $('#mapWimmelbild').hidden=state.settings.storiesEnabled!==true;
  if(state.assessment.done&&(!state.settings.legacyEnabled||!Core.Adventure.of(state).preferLegacy)){adventures.renderHub();save();if(!deferEvolution&&!maybeEvolution())maybeOfferName();return;}
  if(state.assessment.done){renderMap(deferEvolution);return;}
  paintHero($('#routeHeroImg'),heroIndex());
  $('#routeTitle').textContent='Hi, '+state.profile.name+'!';
  $('#routeName').textContent=dragonText('Pip is coming with you.');
  $('#homeChapter').hidden=!state.assessment.done;if(state.assessment.done)renderChapter($('#homeChapter'));
  const resumable=state.assessment.done||state.battle||state.teaching||state.assessment.progress||state.demoComplete;
  $('#continueAdventure').hidden=!resumable;
  $('#continueAdventure').textContent='Play';
  $('#tryBattle').hidden=!!resumable;$('#checkFirst').hidden=!!resumable;
  $('#sessionNote').textContent=store.recovered?'Your last saved copy was recovered.':resumable?'Your progress is saved on this device.':'';
  show('route');save();
}
function enter() {
  if(blocked)return;
  paused=false;playing=true;windowFocused=true;playClock.reset(performance.now());drainExcluded();lastTick=performance.now();$('#pausePanel').hidden=true;renderActivity();
}
function continueAdventure() {
  if(Core.Adventure.of(state).context==='mission'&&state.expedition.current){launchMission(state.expedition.current.missionId);return;}
  if(state.dragon.evolution){enter();return;}
  if(state.session?.completedAt) {
    Core.beginSession(state,Date.now());
    state.activity=state.story.scene?'chapterStory':state.math.round?mathActivity():state.teaching?'teaching':state.result?'result':state.battle&&!state.battle.resolved?'battle':'route';
  }
  if(state.story.scene)state.activity='chapterStory';
  if(state.activity==='route') {
    if(state.math.round)state.activity=mathActivity();
    else if(state.handoff)state.activity='handoff';
    else if(state.teaching)state.activity='teaching';
    else if(state.assessment.progress)state.activity='assessment';
    else if(state.battle&&!state.battle.resolved)state.activity='battle';
    else if(state.result)state.activity='result';
    else if(state.assessment.done)Core.startBattle(state,Date.now());
    else Core.startAssessment(state,Date.now());
  }
  if(save())enter();
}
function pause(reason='manual'){
  if(paused||blocked||!playing)return;
  if(reason==='manual'&&state.screen==='mission')adventures.timeTap();
  if(reason==='manual'){confirmActivity();if(paused||blocked)return;}
  else{playClock.discard();drainExcluded();}
  Core.interruptQuestion(state);paused=true;cancelWork();
  if(!save())return;showPausePanel();$('#pauseReason').textContent=reason==='idle'?'Paused after 30 seconds without a game action. Waiting time was not added.':reason==='away'?'Paused while the game was out of view.':'Your progress is saved.';
}
function showPausePanel(){
  $('#selfPacedSetting').checked=state.settings.selfPaced;
  $('#paceSetting').hidden=state.activity==='assessment'||state.activity==='mathChallenge'||!state.assessment.done;
  $('#pauseSpeed').hidden=state.activity==='assessment'||state.activity==='mathChallenge'||!state.assessment.done;
  $('#pauseTime').textContent=state.session?`${Math.floor(state.session.elapsedMs/60000)} min practiced`+(state.expedition?.context==='mission'?' · missions end when their tasks are done':' · word-trail chapters need at least 10 active minutes'):'';
  populateVoices();populateSoundSettings();$('#grownupSettings').open=false;$('#pausePanel').hidden=false;
}
function finishForNow() {
  if(blocked)return;
  if(state.expedition?.context==='mission'){if(state.session&&!state.session.completedAt)Core.completeSession(state,Date.now());if(save())home();return;}
  if(state.screen==='evolution'){home();return;}
  if(state.session&&!state.session.completedAt&&!state.battle?.demo){Core.completeSession(state,Date.now());if(save())enter();}
  else home();
}
function renderActivity() {
  cancelWork();$('#feedback').classList.remove('show');
  if(state.dragon.evolution){renderEvolution();return;}
  if(['result','summary'].includes(state.activity)&&maybeEvolution())return;
  $('#xpReward').hidden=true;
  $('#battleHeroImg').classList.remove('attack','heroHit','heroDefeated','riderCast');$('#enemyFace').classList.remove('enemyHit','enemyAttack','enemyDefeated');
  $('#battle .battlePip').classList.remove('pipAssist','pipCelebrate','pipDodge');
  $('#combatEffects').className='combatEffects';$('#battle').classList.remove('correcting');
  $('#encounterIntro').hidden=true;$('#assessmentIntro').hidden=true;
  if(state.activity==='mission'){adventures.renderMission();return;}
  if(state.activity==='chapterStory'){renderChapterStory();return;}
  if(state.activity.startsWith('math')){renderMath();return;}
  if(state.story.mapPending){selectedMapArea=null;home();return;}
  if(state.activity==='handoff'){renderHandoff();return;}
  if(state.activity==='battle') {
    if(!state.battle)Core.startBattle(state,Date.now());
    if(state.battle.fromAssessment&&!state.battle.mapSeen){home();return;}
    if(Core.beginChapterStory(state,Date.now())){if(save())renderChapterStory();return;}
    if(state.battle.introPending){renderEncounter();return;}
    if(!state.battle.question||state.battle.question.phase==='done')Core.prepareBattle(state,Date.now());
    if(!save())return;
    if(state.activity!=='battle'){renderActivity();return;}
    show('battle');paintHero($('#battleHeroImg'),heroIndex());renderHud();
    const q=state.battle.question;
    if(q.answeredAt){if(q.correct)correctFeedback();else correction();}else presentQuestion();
  } else if(state.activity==='assessment') {
    if(!state.assessment.instructionsSeen){show('assessment');$('#assessmentIntro').hidden=false;$('#assessmentAnswers').replaceChildren();$('#assessmentScroll').textContent='';$('#assessmentUnsure').hidden=true;
      speak('Let’s try a few words. Look at the word. When it hides, tap the same word. Tap the question mark if you are not sure.');return;}
    Core.prepareAssessment(state,Date.now());
    if(!save())return;
    if(state.activity!=='assessment'){renderActivity();return;}
    show('assessment');$('#assessmentProgress').textContent='Word '+String(state.assessment.progress.records.length+1);const q=Core.getQuestion(state);
    if(q.answeredAt)assessmentFeedback();else presentQuestion();
  } else if(state.activity==='teaching')renderTeaching();
  else if(state.activity==='result')renderResult();
  else if(state.activity==='summary')renderSummary();
  else home();
}
function mathActivity(){return {intro:'mathIntro',playing:'mathChallenge',result:'mathResult'}[state.math.round.status];}
function updateMathHud(){
  const r=state.math.round;if(!r)return;
  const seconds=Math.ceil((60000-r.elapsedMs)/1000),score=Core.mathScore(r);
  $('#mathTime').textContent=seconds+'s';
  $('#mathTimeRing').style.strokeDashoffset=String(100*r.elapsedMs/60000);
  $('#mathClock').classList.toggle('low',seconds<=10);
  if(r.status==='playing')sound.countdown(seconds);
  $('#mathTime').classList.toggle('low',r.elapsedMs>=50000);
  $('#mathScore').textContent=String(score);$('#mathTarget').textContent=String(r.target);
  $('#mathPR').textContent=r.bestAtStart===null?'—':String(r.bestAtStart);
  const bar=$('#mathTargetBar');bar.querySelector('span').style.width=(100*Math.max(0,Math.min(1,score/r.target)))+'%';
  bar.setAttribute('aria-valuenow',String(Math.max(0,Math.min(score,r.target))));bar.setAttribute('aria-valuemax',String(r.target));
}
function renderMath(){
  const r=state.math.round;if(!r){home();return;}
  const enemy=Content.enemyAt(r.enemyId);show(mathActivity());
  if(r.status==='intro'){
    paintEnemy($('#mathRevivedEnemy'),r.enemyId,state.battle?.maxHealth||3);
    $('#mathIntroTitle').textContent=enemy.name;
    $('#mathIntroPR').textContent=r.bestAtStart===null?'':'Best '+r.bestAtStart;
    $('#mathIntroPR').hidden=r.bestAtStart===null;
    $('#mathIntroTarget').textContent=String(r.target);
    $('#mathIntroGoal').setAttribute('aria-label','Goal: '+r.target+' points');return;
  }
  if(r.status==='result'){
    paintEnemy($('#mathResultEnemy'),r.enemyId,state.battle?.maxHealth||3);
    $('#mathResultTitle').textContent=r.beaten?'You won!':'Try again';
    $('#mathResult').dataset.outcome=r.beaten?'won':'lost';
    $('#mathResultScore').textContent=String(Core.mathScore(r));
    $('#mathResultGoal').textContent=String(r.target);
    $('#mathResultDetail').textContent='+'+xpText(r.xpEarned??r.correct)+' XP';
    $('#mathResultBest').textContent=r.newBest&&r.beaten?'New best!':'Best '+state.math.best;
    $('#mathShieldReward').hidden=!r.shieldEarned;$('#mathShieldReward').innerHTML=shieldIcon+'<span>+1 shield'+(r.shieldsHeld>1?' · 2 held':'')+'</span>';
    $('#mathResultMessage').textContent=Core.mathScore(r)+' points. Goal '+r.target+'. '+r.correct+' correct, '+(r.wrong||0)+' wrong. '+(r.beaten?'Number duel won.':'Number duel lost. Your reading victory and earned XP are safe.');
    resultSound(r,r.beaten);if(!r.beaten)defeatReaction(r,r.enemyId,state.battle?.maxHealth||3);return;
  }
  paintEnemy($('#mathEnemy'),r.enemyId,state.battle?.maxHealth||3);updateMathHud();
  const q=r.question||Core.prepareMath(state);$('#mathEquation').textContent=q.a+' × '+q.b+' =';
  $('#mathInput').textContent=q.phase==='feedback'?q.input:'?';$('#mathFeedback').textContent='';
  const answers=$('#mathAnswers');answers.replaceChildren();
  for(const value of q.options){
    const button=document.createElement('button');button.type='button';button.textContent=String(value);button.dataset.value=String(value);button.disabled=q.phase!=='answer';
    if(q.phase==='feedback'&&String(value)===q.input)button.classList.add(q.correct?'mathCorrect':'mathWrong');
    button.onclick=()=>mathAnswer(value,q.id);answers.append(button);
  }
  if(q.phase==='feedback'){
    $('#mathFeedback').classList.toggle('wrong',!q.correct);
    $('#mathFeedback').textContent=q.correct?'+1':(r.scoringVersion===2?'−1  ·  ':'')+q.a+' × '+q.b+' = '+q.a*q.b;
    later(()=>{Core.prepareMath(state);if(save())renderMath();},q.correct?400:850);
  }
}
function mathAnswer(value,questionId){
  if(paused||blocked||state.activity!=='mathChallenge'||state.math.round?.question?.id!==questionId||!confirmActivity())return;
  const r=state.math.round,q=r?.question;if(r?.status!=='playing'||q?.phase!=='answer')return;
  const answer=Core.answerMath(state,value,Date.now());if(answer&&save()){sound.cue(answer.correct?'correct':'wrong');renderMath();}
}
function stageElements(){return state.activity==='assessment'?[$('#assessmentScroll'),$('#assessmentAnswers')]:[$('#battleScroll'),$('#battleAnswers')];}
function setPhase(q,phase){account();q.phase=phase;return save();}
function presentQuestion() {
  const q=Core.getQuestion(state),[scroll,answers]=stageElements();
  answers.replaceChildren();$('#assessmentUnsure').hidden=true;$('#battleUnsure').hidden=true;$('#wordReady').hidden=true;
  scroll.className='scroll parchment';
  if(q.phase==='choices'){drawChoices();return;}
  if(!setPhase(q,'fix'))return;
  scroll.classList.add('fix');scroll.textContent='•';
  later(()=>{
    if(!setPhase(q,'word'))return;scroll.classList.remove('fix');scroll.textContent=q.target;
    if(q.exposureMs===null)$('#wordReady').hidden=false;
    else later(hideWord,q.exposureMs);
  },460);
}
function hideWord() {
  const q=Core.getQuestion(state);if(!q||q.phase!=='word'||paused||blocked)return;
  $('#wordReady').hidden=true;if(!setPhase(q,'mask'))return;
  stageElements()[0].innerHTML=galaxyMask();
  later(()=>{if(setPhase(q,'choices'))drawChoices();},220);
}
function drawChoices() {
  const q=Core.getQuestion(state),[scroll,answers]=stageElements();
  scroll.innerHTML=galaxyMask();answers.replaceChildren();
  q.options.forEach(option=>{const button=document.createElement('button');button.className='answer';button.textContent=option;button.dataset.questionId=q.id;button.dataset.answer=option;button.onclick=()=>{if(button.isConnected)answer(option,q.id);};answers.append(button);});
  fitAnswers(answers);document.fonts?.ready?.then(()=>{if(answers.isConnected)fitAnswers(answers);});
  $('#assessmentUnsure').hidden=state.activity!=='assessment';$('#battleUnsure').hidden=state.activity!=='battle'||!Core.canRequestBattleHelp(state);lastTick=performance.now();
}
// Long words (breakfast, playground) must stay inside their answer button.
// All four buttons share one size so a smaller word never hints at the answer.
function fitAnswers(answers) {
  const buttons=[...(answers?.querySelectorAll('.answer')||[])];if(!buttons.length)return;
  buttons.forEach(b=>{b.style.fontSize='';});
  let scale=1;
  for(const b of buttons){
    if(!b.clientWidth)continue;
    const cs=getComputedStyle(b),room=b.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),range=document.createRange();
    range.selectNodeContents(b);const width=range.getBoundingClientRect().width;
    if(width>room&&width>0)scale=Math.min(scale,room/width);
  }
  if(scale<1){const size=Math.floor(parseFloat(getComputedStyle(buttons[0]).fontSize)*scale*0.96*10)/10;buttons.forEach(b=>{b.style.fontSize=size+'px';});}
}
function refitAnswers(){for(const id of ['#battleAnswers','#assessmentAnswers'])fitAnswers($(id));}
if(typeof window!=='undefined')window.addEventListener('resize',refitAnswers);
function answer(option,questionId=Core.getQuestion(state)?.id) {
  if(paused||blocked||!['battle','assessment'].includes(state.activity)||Core.getQuestion(state)?.id!==questionId)return;
  if(!confirmActivity())return;const assessment=state.activity==='assessment';
  const shieldBefore=Core.heldShields(state);
  const rec=assessment?Core.answerAssessment(state,option,Date.now()):Core.answerBattle(state,option,Date.now());
  if(!rec)return;
  cancelWork();stageElements()[1].replaceChildren();$('#assessmentUnsure').hidden=true;$('#battleUnsure').hidden=true;
  if(!save())return;
  if(assessment)assessmentFeedback();else{
    if(rec.healthChanged||rec.shieldUsed)pendingHealth={questionId:state.battle.question.id,heroHealth:rec.heroHealthBefore,enemyHealth:rec.enemyHealthBefore,shield:shieldBefore};
    renderHud();if(rec.correct)correctFeedback(rec);else correction(true);
  }
}
function assessmentFeedback() {
  const q=Core.getQuestion(state);$('#assessmentAnswers').replaceChildren();$('#assessmentUnsure').hidden=true;$('#battleUnsure').hidden=true;
  $('#assessmentScroll').textContent=q.correct?'✓':'•';
  later(()=>{Core.prepareAssessment(state,Date.now());if(save())renderActivity();},430);
}
function correctFeedback(record=null) {
  const q=state.battle.question;
  $('#battleScroll').textContent=q.target;$('#battleAnswers').replaceChildren();
  const supported=q.supportReasons.length>0;
  $('#feedback').textContent=supported?'Practice':'';$('#feedback').classList.toggle('show',supported);
  $('#battleScroll').classList.add('wordSuccess');
  if(record&&Core.quickAnswer(record)){
    const reward=document.createElement('span');reward.className='quickWordReward';
    reward.setAttribute('role','status');reward.setAttribute('aria-label','Quick answer! Lightning earned.');
    reward.innerHTML='<svg viewBox="0 0 48 64" aria-hidden="true"><path d="M28 3L7 35H23L18 61L43 25H27Z"/></svg>';
    reward.addEventListener('animationend',()=>reward.remove(),{once:true});
    $('#battleScroll').append(reward);
  }
  const meter=state.battle.supportMeter,need=Core.Adventure.supportNeed(state);if(!supported&&meter&&Core.Adventure.supportOpen(state)){$('#feedback').textContent=Math.min(meter.accurate,need.accurate)+' / '+need.accurate+' accurate · '+Math.min(meter.quick,need.quick)+' / '+need.quick+' quick';$('#feedback').classList.add('show');}
  if(q.supportEarned){$('#feedback').textContent=q.secondShield?'Second shield earned! '+(q.secondFriend?Content.enemyAt(q.secondFriend).name:'A second friend')+' comes to guard you.':'Shield earned! A friend can help.';$('#feedback').classList.add('show');}
  if(q.xpEarned){$('#xpReward').hidden=false;$('#xpReward').textContent=q.grewTo!==null&&q.grewTo!==undefined?dragonText('Pip is glowing!'):'+'+xpText(q.xpEarned)+' XP';paintPip($('#battle .battlePip'));}
  speak(Core.byWord[q.target]?.spoken||q.target,{onEnd:()=>{if(!supported)combatReaction(true);later(advanceBattle,COMBAT_MS+100);}});
}
let riderStreak={battle:null,count:0};
function combatGeometry(effects){
  const box=effects.getBoundingClientRect?.();
  if(!box?.width||!box?.height)return null;
  const point=(element,x,y)=>{const r=element.getBoundingClientRect();return {x:r.left-box.left+r.width*x,y:r.top-box.top+r.height*y};};
  const hero=$('#battleHeroImg'),enemy=$('#enemyFace'),pip=$('#battle .battlePip');
  const target=enemy.querySelector('.enemyMember:not(.retired) .memberMotion')||enemy;
  const end=point(target,.5,.45),start=point(hero,.65,.45),flame=point(pip,.86,.35);
  const rig=mageRig[heroIndex()],rider=hero.dataset.rider&&hero.querySelector('.riderArt');
  if(rider){
    // The picture is contained at the left bottom of its box; map fractions of the picture, not the box.
    const design=riderDesign(),r=rider.getBoundingClientRect(),ratio=rider.naturalWidth&&rider.naturalHeight?rider.naturalWidth/rider.naturalHeight:design.ratio,w=Math.min(r.width,r.height*ratio),h=w/ratio;
    const at=([x,y])=>({x:r.left-box.left+w*x,y:r.bottom-box.top-h+h*y});Object.assign(start,at(design.staff));Object.assign(flame,at(design.mouth));
  }
  else if(hero.dataset.motionActor==='mage'&&window.BlitzMotion){const r=hero.getBoundingClientRect(),p=window.BlitzMotion.point('mage',{x:r.left-box.left,y:r.top-box.top,w:r.width,h:r.height},window.BlitzMotion.asset('mage').spell);start.x=p.x;start.y=p.y;}
  else if(rig){
    const r=hero.getBoundingClientRect(),crop=spriteCrops[heroIndex()],scale=Math.min(r.width/crop.w,r.height/crop.h),angle=32*Math.PI/180;
    const [px,py]=rig.pivot,dx=rig.tip[0]-px,dy=rig.tip[1]-py;
    start.x=r.left-box.left+(r.width-crop.w*scale)/2+(px+dx*Math.cos(angle)-dy*Math.sin(angle)-crop.x)*scale;
    start.y=r.bottom-box.top-crop.h*scale+(py+dx*Math.sin(angle)+dy*Math.cos(angle)-crop.y)*scale;
  }
  effects.style.setProperty('--shot-start',start.x+'px');effects.style.setProperty('--shot-end',end.x+'px');effects.style.setProperty('--shot-y',end.y+'px');
  effects.style.setProperty('--pip-x',flame.x+'px');effects.style.setProperty('--pip-y',flame.y+'px');
  effects.style.setProperty('--pip-distance',Math.hypot(end.x-flame.x,end.y-flame.y)+'px');
  effects.style.setProperty('--pip-angle',Math.atan2(end.y-flame.y,end.x-flame.x)+'rad');
  return {box,start,end,flame};
}
function combatReaction(correct){
  const q=state.battle?.question;
  if(paused||blocked||state.activity!=='battle'||!q?.answeredAt||q.correct!==correct||q.supportReasons.length)return;
  const token=epoch,questionId=q.id;
  clearTimeout(impactTimer);
  const revealHealth=()=>{if(paused||blocked||epoch!==token||state.activity!=='battle'||state.battle?.question?.id!==questionId)return;pendingHealth=null;impactTimer=null;renderHealth(true);};
  if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)revealHealth();
  else impactTimer=setTimeout(revealHealth,IMPACT_MS);
  if(q.companionSaved)$('#battleCompanion').classList.add('protecting');
  sound.cue(correct?activeHeroClass().toLowerCase():q.shieldUsed?'shield':'hit',correct?.20:.12);
  const effects=$('#combatEffects');effects.className='combatEffects '+(correct?'heroStrike ':'enemyStrike ')+activeHeroClass().toLowerCase();
  effects.removeAttribute('style');
  const frameEnemy=$('#enemyFace').querySelector('.enemyMember:not(.retired) .memberMotion')||$('#enemyFace');
  const member=frameEnemy.closest('.enemyMember'),memberAfter=member&&Content.enemyMembers(state.battle.enemyId,state.battle.maxHealth,state.battle.enemyHealth).find(m=>m.index===Number(member.dataset.member));
  const mounted=$('#battleHeroImg').dataset.rider==='1';
  if(mounted){
    if(riderStreak.battle!==state.battle.id)riderStreak={battle:state.battle.id,count:0};
    riderStreak.count=correct?riderStreak.count+1:0;
  }
  const assist=correct&&(mounted||Core.answerCount(state)%2===0||state.battle.enemyHealth<=0);
  const framed=!mounted&&window.BlitzMotion?.reaction({container:$('#battle'),hero:$('#battleHeroImg'),enemy:frameEnemy,pip:$('#battle .battlePip'),correct,defeated:memberAfter?memberAfter.health===0:state.battle.enemyHealth<=0,heroDefeated:state.battle.heroHealth<=0,assist,shield:q.shieldUsed});
  // Big Pip and later have no motion frames, so the framed fight cannot draw their fire: Pip breathes the painted fire instead.
  const paintedBreath=()=>{const pip=$('#battle .battlePip'),g=combatGeometry(effects);if(!g||!window.BlitzRiderFx||pip.dataset.motionActor==='pip')return false;pip.classList.add('pipAssist');window.BlitzRiderFx.breath(effects,{mouth:g.flame,target:g.end,blaze:state.battle.enemyHealth<=0,reduced:!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches});return true;};
  if(framed){effects.classList.add('frameCombat');if(!correct)$('#battle .battlePip').classList.add('pipDodge');if(assist){sound.cue('pip',.45);if(correct)paintedBreath();}if(q.shieldUsed){effects.classList.add('shieldBlock');$('#heroHearts').classList.add('shieldBlocked');}return;}
  const geometry=correct?combatGeometry(effects):null;
  const blaze=mounted&&correct&&(riderStreak.count>=3||state.battle.enemyHealth<=0);
  if(correct&&mounted&&geometry&&window.BlitzRiderFx){
    window.BlitzRiderFx.play(effects,{staff:geometry.start,mouth:geometry.flame,target:geometry.end,blaze,reduced:!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches});
    if(blaze)$('#battle').classList.add('blazeShake');
  }
  else if(correct&&(mounted||activeHeroClass()==='Mage')&&geometry){
    const {box,start,end}=geometry,dx=end.x-start.x,dy=end.y-start.y;
    const points=[0,.18,.31,.43,.58,.72,.87,1].map((t,i)=>`${start.x+dx*t},${start.y+dy*t+(i===0||i===7?0:(i%2?12:-12))}`).join(' ');
    effects.insertAdjacentHTML('beforeend',`<svg class="castBeam" viewBox="0 0 ${box.width} ${box.height}" preserveAspectRatio="none"><polyline class="lightningGlow" points="${points}"/><polyline class="lightningCore" points="${points}"/><circle class="staffSpark" cx="${start.x}" cy="${start.y}" r="10"/></svg>`);
  }
  const enemyTarget=$('#enemyFace').querySelector('.enemyMember:not(.retired) .memberMotion')||$('#enemyFace');
  if(correct){$('#battleHeroImg').classList.add(mounted?'riderCast':activeHeroClass()==='Mage'?'mageCast':'attack');enemyTarget.classList.add(state.battle.enemyHealth<=0?'enemyDefeated':'enemyHit');}
  else{enemyTarget.classList.add('enemyAttack');if(state.battle.question.shieldUsed){effects.classList.add('shieldBlock');$('#heroHearts').classList.add('shieldBlocked');}else $('#battleHeroImg').classList.add(state.battle.heroHealth<=0?'heroDefeated':'heroHit');}
  const pip=$('#battle .battlePip');
  // Riding: Pip breathes fire with every spell; three in a row, or the last hit, is a big blaze.
  if(correct&&mounted)sound.cue('pip',.45);
  else if(correct&&(Core.answerCount(state)%2===0||state.battle.enemyHealth<=0)&&paintedBreath())sound.cue('pip',.45);
  else if(correct&&(Core.answerCount(state)%2===0||state.battle.enemyHealth<=0)){effects.classList.add('pipStrike');pip.classList.add('pipAssist');if(state.battle.enemyHealth<=0)pip.classList.add('pipFinisher');sound.cue('pip',.45);}
  else if(!correct)pip.classList.add('pipDodge');
}
function correction(animate=false) {
  const q=state.battle.question;
  const chosen=q.firstResponse??state.campaign.battleRecords.find(r=>r.id===q.id)?.firstResponse;
  const contrast=!!chosen&&chosen!=='?',cells=contrast?Core.correctionLetters(chosen,q.target):null;
  const correction=contrast?'You chose '+chosen+'. The word is '+q.target+'.':'The word was '+q.target+'.';
  const current=()=>state.activity==='battle'&&state.battle?.question===q&&q.phase==='correction';
  $('#battle').classList.add('correcting');$('#battleAnswers').replaceChildren();$('#battleUnsure').hidden=true;
  const scroll=$('#battleScroll');scroll.className='scroll parchment correctionScroll';scroll.replaceChildren();
  const row=(className,labelText,value,key)=>{
    const line=document.createElement('div');line.className=className;
    const label=document.createElement('small');label.textContent=labelText;
    const spoken=document.createElement('span');spoken.className='srOnly';spoken.textContent=value;
    const word=document.createElement('span');word.className='correctionLetters';word.setAttribute('aria-hidden','true');
    if(cells)for(const cell of cells){
      const letter=document.createElement('span');letter.className='correctionLetter'+(cell.different?' differentLetter':'')+(!cell[key]?' missingLetter':'');
      letter.textContent=cell[key];letter.setAttribute('aria-hidden','true');word.append(letter);
    }else word.textContent=value;
    line.append(label,spoken,word);scroll.append(line);
  };
  if(contrast)row('selectedWord','You chose',chosen,'chosen');
  row('correctWord','Word shown',q.target,'target');
  const next=document.createElement('button');next.className='greenButton correctionNext';next.textContent='→';next.setAttribute('aria-label',q.needsTeaching?'See the example':'Continue');
  next.onclick=()=>{if(!current()||!confirmActivity())return;if(q.needsTeaching){Core.startTeaching(state,q.target,'battle',Date.now());if(save())renderActivity();}else advanceBattle();};
  const replay=document.createElement('button');replay.className='replay';replay.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zm13-2q6 5 0 10"/></svg>';replay.setAttribute('aria-label',contrast?'Replay both words':'Replay the correct word');
  replay.onclick=()=>{if(!current()||!confirmActivity())return;cancelWork();Core.noteSupport(state,q.target,'correction-replay',Date.now());if(save())speak(correction);};
  $('#battleAnswers').append(replay,next);
  if(q.shieldUsed){$('#feedback').textContent=q.companionSaved||q.supportSaved?Content.enemyAt(q.companionSaved||q.supportSaved).name+' saved a heart!':'Shield saved a heart';$('#feedback').classList.add('show');}
  const finishCorrection=()=>{if(animate&&!q.freeMistake&&q.supportReasons.length===0)combatReaction(false);};
  if(q.shieldUsed)speak(q.companionSaved?Content.enemyAt(q.companionSaved).name+' stopped the hit.':'Your shield stopped the hit.',{onEnd:()=>speak(correction,{onEnd:finishCorrection})});
  else speak((q.freeMistake?'Practice turn. You keep your heart. ':'')+correction,{onEnd:finishCorrection});
}

function advanceBattle(){if(adventures.chooseSupport(()=>{playClock.reset(performance.now());advanceBattle();}))return;account();cancelWork();Core.prepareBattle(state,Date.now());if(save())renderActivity();}
function renderHealth(animate=false) {
  const b=state.battle;if(!b)return;
  const shown=pendingHealth&&pendingHealth.questionId===b.question?.id?pendingHealth:b;
  const shieldHeld=shown===pendingHealth?Number(shown.shield)||0:Core.heldShields(state);
  adventures.renderBattleTeam(pendingHealth?b.question?.supportSaved||b.question?.companionSaved:null);
  $('#heroHearts').replaceChildren();
  const maximum=b.heroMaxHealth||3;
  for(let i=0;i<(maximum>3?1:3);i++){const heart=document.createElement('span');heart.className='heart'+(i<shown.heroHealth?'':' off');heart.textContent='♥';$('#heroHearts').append(heart);}
  if(maximum>3){const count=document.createElement('span');count.className='heartCount';count.textContent=shown.heroHealth+' / '+maximum;$('#heroHearts').append(count);}
  $('#heroHearts').setAttribute('aria-label',`${shown.heroHealth} of ${maximum} hearts`);
  if(shieldHeld&&!b.demo){const shield=document.createElement('span');shield.className='heldShield';shield.innerHTML=shieldIcon+shieldBadge(shieldHeld);$('#heroHearts').append(shield);$('#heroHearts').setAttribute('aria-label',`${shown.heroHealth} of ${maximum} hearts, ${shieldWords(shieldHeld)} ${shieldHeld>1?'protect the next hits':'protects the next hit'}`);}
  $('#enemyFill').style.width=(100*shown.enemyHealth/b.maxHealth)+'%';
  $('#enemyHealth').setAttribute('aria-label',`Enemy health: ${shown.enemyHealth} of ${b.maxHealth}`);
  $('#enemyCount').textContent=shown.enemyHealth+' / '+b.maxHealth;
  const members=Content.enemyMembers(b.enemyId,b.maxHealth,shown.enemyHealth);
  for(const member of members){
    const el=$('#enemyFace').querySelector(`[data-member="${member.index}"]`);if(!el)continue;
    const retreat=animate&&Number(el.dataset.health)>0&&member.health===0;
    el.dataset.health=String(member.health);el.classList.toggle('retired',member.health===0);
    if(retreat&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)el.classList.add('retiring');
  }
  $('#enemyFace').setAttribute('aria-label',Content.enemyAt(b.enemyId).name+(members.length>1?`, ${members.filter(m=>m.health>0).length} remaining`:''));
}
function renderHud() {
  const b=state.battle;adventures.renderBattleTeam(pendingHealth?b.question?.supportSaved||b.question?.companionSaved:null);
  paintEnemy($('#enemyFace'),b.enemyId,b.maxHealth,pendingHealth?.enemyHealth??b.enemyHealth);renderHealth();
  $('#battleChapter').hidden=b.demo;if(!b.demo)renderChapter($('#battleChapter'),true);
}
function renderEncounter(){
  show('battle');paintHero($('#battleHeroImg'),heroIndex());renderHud();
  $('#battleScroll').textContent='';$('#battleAnswers').replaceChildren();$('#battleUnsure').hidden=true;$('#wordReady').hidden=true;
  $('#encounterIntro').hidden=false;
  const b=state.battle,enemy=Content.enemyAt(b.enemyId);
  if(b.missionId){
    const sky=skyBattle(b);$('#encounterLead').textContent=sky?(b.champion?'Big sky fight':'Sky fight'):b.champion?'Big fight':'Next fight';
    $('#encounterTitle').textContent=enemy.name;renderChapter($('#encounterChapter'));paintEnemy($('#encounterEnemy'),b.enemyId,b.maxHealth);healthSymbols($('#encounterHearts'),b.maxHealth);
    $('#encounterLearning').textContent='Win the fight. Get a clue.';speak(sky?dragonText(enemy.name+' is up in the sky. Fly, Pip!'):enemy.name+' is ready. Let’s play.');save();return;
  }
  $('#encounterLead').textContent=b.finalEncounter?'Last fight':b.fromAssessment?'Let’s play':'Ready?';
  $('#encounterTitle').textContent=Content.areas.find(area=>area.id===b.areaId)?.name||'Lantern Trail';renderChapter($('#encounterChapter'));
  paintEnemy($('#encounterEnemy'),b.enemyId,b.maxHealth);healthSymbols($('#encounterHearts'),b.maxHealth);
  $('#encounterLearning').textContent=(b.heroMaxHealth||3)>3?'A longer battle: you have '+b.heroMaxHealth+' hearts.':'New words and practice adjust as you play.';
  const name=Content.enemyAt(enemy.family).name;
  const intro=(enemy.count||1)>1?enemy.name+' are on the path. Ready to battle?':(/^[AEIOU]/.test(name)?'An ':'A ')+name+' is on the path. Ready to battle?';
  speak((b.fromAssessment?'Reading check complete. Now your first chapter begins. ':'')+intro);save();
}
function renderChapterStory(){
  const scene=state.story.scene;if(!scene){state.activity='battle';renderActivity();return;}
  show('chapterStory');
  const place=Core.chapterLocation(state,scene.areaId),content=Content.chapterStories[scene.areaId],q=scene.reading;
  $('#storyLocation').textContent='Campaign '+place.campaignNumber+' · Chapter '+place.chapterNumber;
  $('#storyTitle').textContent=place.area.name;
  $('#storyPicture').setAttribute('aria-label',dragonText('Pip and your hero at ')+place.area.name);
  const art=Content.chapterBackgrounds[scene.areaId]||Content.chapterBackgrounds['lantern-trail'];
  const landscape=$('#storyLandscape');
  $('#storyPicture').style.setProperty('--scene-ratio',art.width/art.height);
  landscape.onerror=()=>{landscape.onerror=null;landscape.src='assets/forest-clearing.webp';};
  landscape.src=art.src;
  paintHero($('#storyHero'),heroIndex());paintPip($('#storyPip'));
  const intro=scene.phase==='intro',feedback=scene.phase==='feedback',token=epoch;
  $('#chapterStory').dataset.phase=scene.phase;$('#storyPicture').hidden=!intro;
  $('#storyNarration').hidden=!intro;$('#storyNarration').textContent=dragonText(content.narration);
  const sentence=$('#storySentence');sentence.hidden=intro;sentence.replaceChildren();
  const text=dragonText(q.sentence),match=q.untaughtWord&&new RegExp('\\b'+q.untaughtWord+'\\b','i').exec(text);
  if(match){
    const word=document.createElement('button');word.className='storyHearWord';word.textContent=match[0];
    word.setAttribute('aria-label','Hear '+match[0]);word.disabled=feedback;
    sentence.append(document.createTextNode(text.slice(0,match.index)),word,document.createTextNode(text.slice(match.index+match[0].length)));
    word.onclick=()=>{if(controls.current()&&!feedback&&confirmActivity())narrateChapterStory(q.untaughtWord);};
  }else sentence.textContent=text;
  $('#storyWordHint').hidden=intro||feedback||!match;
  $('#storyPrompt').textContent=intro?'A new chapter':'Which picture shows what you read?';
  $('#storyNext').textContent=intro?'Read':'Continue';$('#storyNext').hidden=!intro&&!feedback;
  $('#storyListen').hidden=feedback;$('#storyListen').setAttribute('aria-label',intro?'Listen to the story':'Listen to the sentence');
  const message=$('#storyChoiceFeedback');message.hidden=!feedback;
  message.textContent=q.pictureUnavailable?'A picture could not load. You can continue.':q.correct?'Yes, this picture.':'This picture shows what you read.';
  const choices=$('#storyChoices');choices.hidden=intro;choices.replaceChildren();
  const controls=storyControls={scene,token,speaking:false,ready:0,
    current:()=>token===epoch&&state.story.scene===scene&&state.screen==='chapterStory'&&!paused&&!blocked,
    update:()=>{
      $('#storyNext').disabled=intro&&!scene.introHeard||controls.speaking;
      for(const button of choices.querySelectorAll('.storyChoice'))button.disabled=feedback||controls.speaking||controls.ready<2;
    }};
  if(!intro)for(const [i,key] of q.options.entries()){
    const picture=Content.storyPictures[key],button=document.createElement('button');button.className='storyChoice';button.dataset.picture=key;
    const correct=feedback&&!q.pictureUnavailable&&key===q.match;
    button.classList.toggle('storyChoiceMatch',correct);button.classList.toggle('storyChoicePicked',feedback&&key===q.firstChoice);
    button.setAttribute('aria-label',(correct?'Matching picture. ':'Picture '+(i+1)+'. ')+dragonText(picture?.alt||'Picture unavailable'));
    const marker=document.createElement('span');marker.className='storyChoiceMarker';marker.setAttribute('aria-hidden','true');marker.textContent=correct?'✓':'';
    if(picture){
      const crop=picture.crop||[0,0,picture.width,picture.height],clip='story-picture-'+(++spriteSerial);
      button.innerHTML=`<svg viewBox="${crop.join(' ')}" aria-hidden="true"><defs><clipPath id="${clip}" clipPathUnits="userSpaceOnUse"><rect x="${crop[0]}" y="${crop[1]}" width="${crop[2]}" height="${crop[3]}"/></clipPath></defs><image href="${picture.src}" width="${picture.width}" height="${picture.height}" clip-path="url(#${clip})"/></svg>`;
      // HTML image load/error handling also covers browsers with inconsistent SVG load events.
      const loader=document.createElement('img');loader.hidden=true;loader.alt='';let settled=false;
      loader.onload=()=>{if(settled||!controls.current())return;settled=true;controls.ready++;if(controls.ready===2)clearTimeout(controls.loadTimer);controls.update();};
      loader.onerror=()=>{if(settled||!controls.current())return;settled=true;if(Core.storyPictureFailed(state,Date.now())&&save())renderActivity();};
      button.append(loader);loader.src=picture.src;if(loader.complete&&loader.naturalWidth)loader.onload();
    }
    button.append(marker);choices.append(button);
    button.onclick=()=>{
      if(!controls.current()||button.disabled||scene.phase!=='read'||!confirmActivity())return;
      if(Core.answerChapterStory(state,key,Date.now())&&save()){renderActivity();$('#storyNext').focus();}
    };
  }
  controls.update();
  if(!intro&&!feedback&&controls.ready<2)controls.loadTimer=setTimeout(()=>{
    if(controls.current()&&Core.storyPictureFailed(state,Date.now())&&save())renderActivity();
  },8000);
  if(!intro&&q.options.some(key=>!Content.storyPictures[key])&&Core.storyPictureFailed(state,Date.now())&&save()){renderActivity();return;}
  // Bind to this exact scene/phase so queued taps cannot skip a choice or a later scene.
  const phase=scene.phase;
  $('#storyNext').onclick=()=>{
    if(!controls.current()||scene.phase!==phase||$('#storyNext').hidden||$('#storyNext').disabled||!confirmActivity())return;
    if(Core.advanceChapterStory(state,Date.now())&&save())renderActivity();
  };
  $('#storyListen').onclick=()=>{if(controls.current()&&!feedback&&confirmActivity())narrateChapterStory();};
  if(intro&&!scene.introHeard)narrateChapterStory();
}
function narrateChapterStory(word=null){
  const controls=storyControls,scene=state.story.scene;
  if(!controls?.current()||controls.scene!==scene||scene.phase==='feedback')return;
  const reading=scene.phase==='read',content=Content.chapterStories[scene.areaId];
  if(reading&&(!Core.noteStoryHelp(state,word||'sentence')||!save()))return;
  controls.speaking=true;controls.update();
  speak(reading?(word||scene.reading.sentence):content.narration,{onEnd:()=>{
    if(storyControls!==controls||!controls.current())return;
    if(!reading){scene.introHeard=true;if(!save())return;}
    controls.speaking=false;controls.update();
  }});
}
function renderTeaching() {
  show('teaching');$('#wordReady').hidden=true;
  const item={...Core.byWord[state.teaching.target],...Content.teachingVisuals.words[state.teaching.target],...(window.BlitzWordPictures?.[state.teaching.target]||{})};item.sentence=dragonText(item.sentence);const sentence=$('#teachSentence');sentence.replaceChildren();
  const pattern=new RegExp('\\b'+item.w+'\\b','i'),match=pattern.exec(item.sentence),start=match.index;
  sentence.append(document.createTextNode(item.sentence.slice(0,start)));
  const target=document.createElement('span');target.className='targetWord';target.textContent=match[0];sentence.append(target,document.createTextNode(item.sentence.slice(start+match[0].length)));
  $('#teaching .teachCard').classList.toggle('expandedLesson',!!item.expansion);
  $('#teaching .teachCard').classList.toggle('illustratedLesson',!!item.source);
  $('#teaching .teachArt').hidden=!!item.expansion&&!item.source;
  $('#teachMeaning').textContent=item.caption||'';$('#teachMeaning').hidden=!item.caption;
  const lesson=$('#teachWordLesson');lesson.hidden=!item.expansion;
  $('#teachWordListen').hidden=!item.expansion;
  $('#teachHintListen').hidden=!item.expansion;
  if(item.expansion){
    $('#teachWordLabel').textContent=item.w;
    $('#teachHint').textContent=item.teaching.tip;
    const symbol=$('#teachSymbol');symbol.textContent=item.teaching.symbol||'';symbol.hidden=!item.teaching.symbol;
    const counters=$('#teachCounters');counters.replaceChildren();
    const number=Number(item.teaching.symbol);
    counters.hidden=!!item.quantity||!item.teaching.symbol||!Number.isInteger(number)||number<0||number>20;
    if(!counters.hidden){
      counters.setAttribute('aria-label',number+' counters');
      for(let i=0;i<number;i++){const dot=document.createElement('span');dot.className='numberCounter';dot.setAttribute('aria-hidden','true');counters.append(dot);}
      if(number===0)counters.textContent='None left';
    }
  }
  const illustration=$('#teachIllustration'),token=epoch;
  $('#lessonStatus').textContent='';$('#teachContinue').disabled=true;
  let ready=false;
  const pictureReady=()=>{if(ready||token!==epoch)return;ready=true;$('#teachContinue').disabled=false;if(!paused&&!blocked)narrateTeaching();};
  if(item.expansion&&!item.source){illustration.hidden=true;$('#teachAtlas').hidden=true;illustration.onload=null;illustration.onerror=null;pictureReady();return;}
  illustration.onload=pictureReady;
  illustration.onerror=()=>{if(token!==epoch)return;$('#lessonStatus').textContent='The picture could not load. You can listen or continue.';pictureReady();};
  illustration.hidden=!!item.crop||!!item.quantity;$('#teachAtlas').toggleAttribute('hidden',!item.crop&&!item.quantity);
  const atlasView=$('#teachAtlas');
  if(item.quantity){atlasView.setAttribute('viewBox','0 0 600 480');atlasView.setAttribute('aria-label',item.alt);atlasView.innerHTML=Content.teachingVisuals.quantitySvg(item.quantity);}
  else if(item.crop){
    const crop=item.crop,size=item.atlasSize||[1536,item.image==='core-teaching'?2048:1024];
    atlasView.setAttribute('viewBox',crop.join(' '));atlasView.setAttribute('aria-label',item.alt);
    atlasView.innerHTML=`<defs><clipPath id="teachingCell" clipPathUnits="userSpaceOnUse"><rect x="${crop[0]}" y="${crop[1]}" width="${crop[2]}" height="${crop[3]}"/></clipPath></defs><image href="${Content.teachingSource(item)}" width="${size[0]}" height="${size[1]}" clip-path="url(#teachingCell)"/>`;
  }
  illustration.src=Content.teachingSource(item);illustration.alt=item.alt;
  if(illustration.complete&&illustration.naturalWidth)pictureReady();
}
function narrateTeaching() {
  const item={...Core.byWord[state.teaching.target]};item.sentence=dragonText(item.sentence);const prefix=state.battle?.question?.freeMistake?'Practice turn. You keep your heart. ':'';
  const start=prefix.length+new RegExp('\\b'+item.w+'\\b','i').exec(item.sentence).index,end=start+item.w.length;
  const target=$('#teachSentence .targetWord');target.classList.remove('spoken');
  speak(prefix+item.sentence,{onBoundary:event=>target.classList.toggle('spoken',event.charIndex>=start&&event.charIndex<end),onEnd:()=>target.classList.remove('spoken')});
}
function renderHandoff(){
  show('handoff');
  $('#handoffTitle').textContent=state.handoff?.victory?'The path is clear!':'Good practice!';
}
function renderResult() {
  $('#resultCompanion').hidden=true;
  show('result');const result=state.result;if(!result){home();return;}
  $('#resultNext').textContent='Map';$('#opponents').classList.remove('missionResultActions');
  paintHero($('#resultHero'),heroIndex());
  $('#result').classList.toggle('lostBattle',!result.victory);$('#resultRetreat').hidden=result.victory;
  $('#resultTitle').textContent=result.victory?'You did it!':'You lost this round';
  const chapter=Core.activeChapterState(state);
  $('#resultMessage').textContent=result.chapterJustComplete?'New campaign!':result.fieldJustComplete||result.reviewJustComplete?'Chapter complete!':result.victory&&chapter?.duels&&chapter.activeMs<Core.TARGET_MS?'One more battle!':'';renderChapter($('#resultChapter'));
  const growth=Core.dragonProgress(state);
  $('#resultXP').textContent='+'+xpText(result.xpEarned??state.battle?.xpEarned??0)+' XP';
  $('#resultXPDetail').textContent=xpText(growth.xp)+' / '+xpText(growth.next?.xp||growth.xp)+' XP';
  $('#resultGrowthFill').style.width=(growth.fraction*100)+'%';$('#resultGrowthBar').setAttribute('aria-valuenow',String(Math.round(growth.fraction*100)));
  $('#resultGrowthNote').textContent=growthStepCaption(growth)+' · Tap to see';$('#resultGrowthBar').classList.add('steppedGrowth');$('#resultGrowthBar').setAttribute('aria-valuetext',growthStepCaption(growth));
  {const n=Core.heldShields(state);$('#resultShield').hidden=!n;$('#resultShield').innerHTML=shieldIcon+'<span>'+n+' shield'+(n>1?'s':'')+'</span>';}
  if(result.missionId){$('#speedSuggestion').hidden=true;adventures.renderResult();resultSound(result,result.victory);if(result.victory)window.BlitzMotion?.celebrate($('#result'),$('#resultHero'));else retreatReaction(result);maybeOfferName();return;}
  const progress=Core.chapterProgress(state);
  $('#checkpoint').textContent=progress.nextCheckpoint?'◆ ◇':progress.checkpoint?'◆ ◆':'◇ ◇';$('#checkpoint').setAttribute('aria-label',progress.nextCheckpoint?'One win to the next checkpoint':'Checkpoint progress');
  const enemies=Core.enemyChoices(state,result.strength);
  const choices=[{hp:result.strength,label:'Same',symbol:'=',enemy:enemies[0]}];
  if(result.victory&&result.strength<32)choices.push({hp:result.strength+1,label:'Stronger',symbol:'↑',enemy:Core.enemyChoices(state,result.strength+1).find(e=>e.id!==enemies[0].id)||Core.enemyChoices(state,result.strength+1)[0]});
  // At the 32-HP ceiling there is no Stronger card; offer a second creature family instead.
  else if(result.victory){const other=enemies.find(e=>e.family!==enemies[0].family);if(other)choices.push({hp:result.strength,label:'Same',symbol:'=',enemy:other});}
  else if(result.strength>3)choices.unshift({hp:result.strength-1,label:'Easier',symbol:'↓',enemy:Core.enemyChoices(state,result.strength-1).find(e=>e.id!==enemies[0].id)||Core.enemyChoices(state,result.strength-1)[0]});
  else if(!result.victory)choices.push({hp:3,label:'Same',symbol:'=',enemy:enemies[1]||enemies[0]});
  const box=$('#opponents');box.replaceChildren();
  choices.forEach(choice=>{
    const button=document.createElement('button');button.className='opponentCard';button.setAttribute('aria-label',`${choice.label}, ${choice.hp} hearts`);
    button.setAttribute('aria-label',`${choice.enemy.name}, ${choice.label.toLowerCase()} strength, ${choice.hp} hearts`);
    button.innerHTML=`<div class="opponentStage"><div class="opponentMonster sceneSprite"></div></div><div class="creatureName"></div><div class="opponentName"><span aria-hidden="true">${choice.symbol}</span> ${choice.label}</div><div class="miniHearts visualHearts"></div>`;
    button.querySelector('.creatureName').textContent=choice.enemy.name;
    button.dataset.enemy=choice.enemy.id;paintEnemy(button.querySelector('.opponentMonster'),choice.enemy.id,choice.hp);healthSymbols(button.querySelector('.miniHearts'),choice.hp);
    button.onclick=()=>{playClock.reset(performance.now());account();if(Core.isSessionDue(state))Core.completeSession(state,Date.now());
      state.campaign.enemyStrength=choice.hp;Core.startBattle(state,Date.now(),{strength:choice.hp,enemyId:choice.enemy.id});if(save())renderActivity();};box.append(button);
  });box.classList.toggle('single',choices.length===1);
  renderSpeedSuggestion(result);
  resultSound(result,result.victory);if(result.victory)window.BlitzMotion?.celebrate($('#result'),$('#resultHero'));if(!result.victory)retreatReaction(result);else maybeOfferName();
}
function renderSpeedSuggestion(result){
  const offer=result.speedSuggestion,box=$('#speedSuggestion');
  box.hidden=!offer||offer.status!=='pending'||offer.fromMs!==Core.practiceExposure(state)||!Core.speedChoices(state).some(mode=>mode.id===offer.to&&!mode.locked);
  if(box.hidden)return;
  $('#speedSuggestionText').textContent='Try '+offer.name+'? A little '+offer.direction+'.';
  $('#speedSuggestionYes').innerHTML=paceIcon(offer.to)+'<span>Try '+offer.name+'</span>';
  const respond=accept=>{if(blocked||paused||state.result!==result)return;if(Core.respondSpeedSuggestion(state,accept)&&save())box.hidden=true;};
  $('#speedSuggestionYes').onclick=()=>respond(true);$('#speedSuggestionNo').onclick=()=>respond(false);
}
function resultSound(result,victory){
  if(result.audioCuePlayed||paused||blocked)return;
  result.audioCuePlayed=true;if(save())sound.cue(victory?'victory':'defeat');
}
function retreatReaction(result){
  if(result.defeatShown||paused||blocked)return;
  result.defeatShown=true;if(!save())return;
  const scene=$('#resultRetreat');scene.classList.add('retreatMoving');
  later(()=>scene.classList.remove('retreatMoving'),2200);
}
function defeatReaction(result,enemyId,strength){
  if(result.defeatShown||paused||blocked)return;
  result.defeatShown=true;if(!save())return;
  const remaining=state.battle?.id===result.battleId?state.battle.enemyHealth:strength;
  const scene=$('#defeatScene');paintEnemy($('#defeatEnemy'),enemyId,strength,remaining);
  scene.hidden=false;scene.classList.add('escaping');
  window.BlitzMotion?.celebrate(scene,$('#defeatEnemy'));
  later(()=>{scene.hidden=true;scene.classList.remove('escaping');},2200);
}
function renderSummary() {
  show('summary');playing=false;paused=true;cancelWork();const session=state.session;
  $('#summaryTitle').textContent=state.battle&&!state.battle.resolved?'Saved':session.elapsedMs>=session.targetMs?'Well done!':'Saved';
  const records=state.campaign.battleRecords.filter(r=>r.sessionId===session.id),words=[...new Set(records.map(r=>r.target))];
  $('#summaryDetail').hidden=words.length===0;
  $('#summaryWords').replaceChildren();
  words.forEach(word=>{const chip=document.createElement('span');chip.textContent=word;$('#summaryWords').append(chip);});
  $('#summaryDetail').innerHTML=`<div><strong>${words.length}</strong><span>words practiced</span></div><div><strong>${session.victories}</strong><span>${session.victories===1?'battle':'battles'} won</span></div>`;
}

function galaxyMask(){
  // Fixed artwork for every target: the ribbons and sparks never encode word length.
  const ribbon='M90 55c13-7 20 4 8 11-15 9-35 0-27-12 11-19 47-22 58-6 14 20-23 39-55 34-42-6-36-36-6-53 24-14 62-13 72-3 8 9-7 17-20 18';
  const trails='M38 43C19 64 34 88 68 92c40 6 91-19 87-41-2-8-9-10-16-8M54 32c15-13 34-20 52-21M80 96c22-1 47-10 60-23';
  const sparks=[[30,33,3],[47,18,2],[70,13,3.5],[100,8,2],[131,15,3],[151,32,3.5],[159,57,2],[145,85,3],[119,97,2.5],[87,103,2],[52,93,3],[28,77,2.5],[21,55,2],[115,27,1.6]];
  return `<svg class="mask forestSpiral" viewBox="0 0 180 110" aria-hidden="true" focusable="false">
    <g transform="rotate(-22 90 55)">
      <ellipse class="spiralHaze" cx="91" cy="56" rx="55" ry="30"/>
      ${['spiralGlow','spiralBloom','spiralLine','spiralCore'].map(cls=>`<path class="${cls}" d="${ribbon}"/><path class="${cls} spiralTrail" d="${trails}"/>`).join('')}
    </g>
    <g class="spiralSparks">${sparks.map(([x,y,r])=>`<path d="M${x} ${y-r*1.8}Q${x+r*.2} ${y-r*.2} ${x+r} ${y}Q${x+r*.2} ${y+r*.2} ${x} ${y+r*1.8}Q${x-r*.2} ${y+r*.2} ${x-r} ${y}Q${x-r*.2} ${y-r*.2} ${x} ${y-r*1.8}Z"/>`).join('')}</g>
    <g class="spiralDust"><circle cx="39" cy="48" r="1"/><circle cx="58" cy="29" r=".8"/><circle cx="139" cy="58" r="1.2"/><circle cx="108" cy="88" r=".9"/><circle cx="63" cy="101" r=".7"/><circle cx="152" cy="71" r=".8"/></g>
  </svg>`;
}
function syncSound(){
  if(!state)return;
  const q=Core.getQuestion(state),reading=['battle','assessment'].includes(state.screen)&&q&&!q.answeredAt;
  const screen=state.screen,volumes=BlitzSound.settings(state.settings.audio);
  const scene=screen==='battle'?'battle':screen==='mathChallenge'?'duel':screen==='result'?(state.result?.victory?'victory':'defeat'):screen==='mathResult'?(state.math.round?.beaten?'victory':'defeat'):['teaching','handoff','mathIntro','chapterStory','evolution'].includes(screen)?'transition':'home';
  sound.configure({enabled:state.settings.soundscape!==false,scene,volumes,reading:!!reading,
    suspended:blocked||document.hidden||!windowFocused||(playing&&paused),
    quiet:screen==='assessment'||screen==='parentDashboard'||screen==='teaching'||screen==='chapterStory'||screen==='evolution'&&state.dragon.evolution?.phase==='read'});
  narrator.configure?.({volume:volumes.speech});
}
function populateSoundSettings(){
  const values=BlitzSound.settings(state.settings.audio);
  $$('[data-audio-volume]').forEach(input=>{input.value=String(Math.round(values[input.dataset.audioVolume]*100));input.nextElementSibling.value=input.value+'%';input.nextElementSibling.textContent=input.value+'%';});
  $$('[data-audio-quiet]').forEach(input=>{input.checked=values.quiet;});
  $$('[data-audio-countdown]').forEach(input=>{input.checked=values.countdown;});
}
$$('[data-audio-volume]').forEach(input=>{input.oninput=()=>{state.settings.audio={...BlitzSound.settings(state.settings.audio),[input.dataset.audioVolume]:Number(input.value)/100};syncSound();populateSoundSettings();};input.onchange=()=>save();});
$$('[data-audio-quiet]').forEach(input=>{input.onchange=()=>{state.settings.audio={...BlitzSound.settings(state.settings.audio),quiet:input.checked};syncSound();populateSoundSettings();save();};});
$$('[data-audio-countdown]').forEach(input=>{input.onchange=()=>{state.settings.audio={...BlitzSound.settings(state.settings.audio),countdown:input.checked};syncSound();populateSoundSettings();save();};});
function paceIcon(id){
  const drawings={
    crawl:'<circle cx="43" cy="19" r="5"/><path d="M37 29L22 31L17 43H8M24 32L31 42H22M37 29L43 42H52M36 31L34 43H41"/>',
    walk:'<circle cx="34" cy="11" r="5"/><path d="M32 21L28 36L18 53M28 36L40 43L44 53M31 23L41 31L49 31M30 24L21 31L15 39"/>',
    stride:'<circle cx="37" cy="10" r="5"/><path d="M35 20L29 35L12 53M29 35L43 43L51 53M34 22L44 32L52 30M33 23L23 28L16 36"/>',
    jog:'<circle cx="38" cy="10" r="5"/><path d="M35 20L28 34L20 44L11 40M28 34L40 40L37 53M34 22L43 29L50 24M33 22L24 22L19 30"/>',
    run:'<circle cx="41" cy="10" r="5"/><path d="M37 20L27 34L16 30L9 37M27 34L39 40L32 52M35 21L44 28L53 21M34 23L24 19L17 25M7 48H19M5 17H16"/>',
    ride:'<path d="M7 41Q17 47 23 35L42 35L45 22L51 18L54 27L60 31L58 37L49 38L46 48H40L40 41H27L22 49H16L19 40M46 23L44 16M51 19L55 14"/><circle cx="32" cy="12" r="4"/><path d="M31 20L28 29L36 34L33 41M31 22L41 25L47 24"/><circle cx="52" cy="29" r="1"/>',
    fly:'<path d="M5 42L23 35L41 35L47 24L52 23L56 30L62 32L59 37L48 38L42 45L35 45M24 35L13 12L29 20L37 35M26 35L13 48L29 43M47 24L47 18"/><circle cx="39" cy="13" r="4"/><path d="M38 21L34 29L42 34L39 40M39 22L47 26"/><circle cx="54" cy="30" r="1"/>'
  };
  return '<svg class="pacePicture" viewBox="0 0 64 64" aria-hidden="true">'+drawings[id]+'</svg>';
}
function renderSpeedLauncher(){
  const modes=Core.speedChoices(state),exposure=Core.practiceExposure(state);
  const exact=modes.find(mode=>!mode.locked&&mode.ms===exposure);
  // A calibrated pace can sit between the named speeds. Keep its timing untouched.
  const mode=exact||modes.filter(mode=>!mode.locked&&mode.ms!==null).reduce((best,item)=>Math.abs(item.ms-exposure)<Math.abs(best.ms-exposure)?item:best);
  const label=exact?exact.name:'Reading-check pace';
  const button=$('#mapSpeed');button.innerHTML=paceIcon(mode.id)+'<svg class="speedChevron" viewBox="0 0 12 12" aria-hidden="true"><path d="m3 4 3 3 3-3"/></svg>';
  button.dataset.speed=exact?.id||'calibrated';button.title=label+' · Change speed';button.setAttribute('aria-label','Reading speed: '+label+'. Change speed');
}
function closeSpeed(restoreFocus=true){
  const panel=$('#speedPanel'),wasOpen=!panel.hidden,fromMap=panel.classList.contains('mapSpeedMenu');
  panel.hidden=true;$('#mapSpeed').setAttribute('aria-expanded','false');
  if(wasOpen&&restoreFocus)$(fromMap?'#mapSpeed':'#pauseSpeed').focus?.();
}
function openSpeed(){
  const fromMap=state.screen==='campaignMap',panel=$('#speedPanel');
  if(fromMap&&!panel.hidden){closeSpeed();return;}
  panel.classList.toggle('mapSpeedMenu',fromMap);
  if(fromMap)panel.removeAttribute('aria-modal');else panel.setAttribute('aria-modal','true');
  const box=$('#speedChoices'),exposure=Core.practiceExposure(state);box.replaceChildren();
  for(const mode of Core.speedChoices(state)){
    const button=document.createElement('button');button.className='speedChoice';button.dataset.speed=mode.id;button.disabled=mode.locked;
    button.setAttribute('aria-pressed',String(mode.ms===exposure&&!mode.locked));
    button.setAttribute('aria-label',mode.name+dragonText(mode.locked?', locked: rideable Pip and expansion required':''));
    button.innerHTML=paceIcon(mode.id)+'<span>'+mode.name+'</span>'+(mode.locked?'<svg class="paceLock" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="10" width="12" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>':'');
    button.onclick=()=>{if(Core.chooseSpeed(state,mode.id)&&save()){closeSpeed();renderSpeedLauncher();}};box.append(button);
  }
  const calibrated=!Core.speedChoices(state).some(mode=>mode.ms===exposure&&!mode.locked);
  $('#speedNote').textContent=calibrated?'Current pace: '+(exposure/1000)+' seconds, from your reading check.':'';
  $('#speedNote').hidden=!calibrated;panel.hidden=false;$('#mapSpeed').setAttribute('aria-expanded',String(fromMap));
  box.querySelector('[aria-pressed="true"]:not(:disabled)')?.focus?.();
}
function renderJetGrowth(){
  const box=$('#jetGrowth'),j=Core.jetProgress(state);if(!box)return;box.hidden=!j;if(!j)return;
  paintJet($('#jetNow'),j.stage);$('#jetNext').hidden=!j.next;if(j.next)paintJet($('#jetNext'),j.stage+1);
  $('#jetGrowthTitle').textContent=j.growthStory?'Jet is glowing!':j.current.name;
  const n=v=>Math.floor(v||0).toLocaleString('en-GB'),max=j.next?.xp||Math.max(1,Math.floor(j.xp));$('#jetGrowthXP').textContent=n(j.xp)+' / '+n(max)+' XP';
  const track=$('#jetGrowthTrack');track.querySelector('span').style.width=(j.fraction*100)+'%';track.setAttribute('aria-valuemin',String(j.start));track.setAttribute('aria-valuemax',String(max));track.setAttribute('aria-valuenow',String(Math.floor(j.xp)));
  $('#jetGrowthNote').textContent=j.growthStory?'Jet is glowing. Read Jet’s story in the camp to help him grow.'
    :!j.next?'Jet is fully grown.':j.later?'Jet will grow again in a later story.'
    :j.storyWait?j.storyWait
    :n(j.remaining)+' XP to '+j.next.name+(j.storyAt?'. At '+n(j.storyAt)+' XP, Jet’s story opens.':'.');
}
function openGrowth(){
  renderJetGrowth();
  const g=Core.dragonProgress(state);paintPip($('#growthPip'));paintPip($('#growthNextPip'),Math.min(g.stage+1,3));
  $('#growthTitle').textContent=dragonText(g.growthStory?'Pip is glowing!':g.next?'Pip is growing':'Pip can fly');
  $('#growthNextName').textContent=dragonText(g.next?.name||g.current.name);
  $('#growthStepNote').textContent=growthStepCaption(g);
  const rows=$('#growthMeters');rows.replaceChildren();
  const meters=[['XP',Math.floor(g.xp),g.next?.xp||Math.max(1,Math.floor(g.xp))]];
  meters.forEach(([label,value,max])=>{const row=document.createElement('div');row.className='growthMeter';const heading=document.createElement('span');heading.textContent=label;const valueEl=document.createElement('strong');valueEl.textContent=Math.min(value,max)+' / '+max;const track=document.createElement('div');track.className='growthTrack';track.setAttribute('role','progressbar');track.setAttribute('aria-label',label);track.setAttribute('aria-valuemin','0');track.setAttribute('aria-valuemax',String(max));track.setAttribute('aria-valuenow',String(Math.min(value,max)));const fill=document.createElement('span');fill.style.width=(Math.min(1,value/max)*100)+'%';track.append(fill);row.append(heading,valueEl,track);rows.append(row);});
  const track=rows.querySelector('.growthTrack');track.classList.add('steppedGrowth');track.querySelector('span').style.width=(g.fraction*100)+'%';track.setAttribute('aria-valuemin',String(g.startXP));track.setAttribute('aria-valuenow',String(Math.max(g.startXP,Math.min(g.xp,g.next?.xp||g.xp))));track.setAttribute('aria-valuetext',growthStepCaption(g)+'. '+xpText(g.xp)+' XP earned');
  $('#growthChapterGate').hidden=!g.growthStory&&!g.storyWait;{const gate=Core.Adventure.gate(state),hold=(gate?.holdXP??44000).toLocaleString('en-GB');$('#growthChapterGate').textContent=dragonText(g.storyWait?'Pip has '+xpText(g.xp)+' XP. His XP keeps growing.':gate?.holdXP==null?(gate?.reason||'')+' Pip is glowing. Read Pip’s story in the camp to help him '+(gate?.verb||'grow')+'.':'Pip has '+hold+' XP and is glowing. Read Pip’s story in the camp to help him '+(gate?.verb||'grow')+'. Until then, Pip’s XP waits at '+hold+'.');}$('#renameDragon').hidden=g.stage<1;$('#renameDragon').textContent=state.dragon.named?'Change name':'Choose a name';
  $('#evolutionReplay').hidden=g.stage<1||!!(state.battle&&!state.battle.resolved)||!!(state.math.round&&state.math.round.status!=='result');
  $('#growthPanel').hidden=false;
}
function maybeEvolution(){
  if(!state.dragon.evolution&&state.dragon.evolutionSeen>=1&&!state.dragon.named&&!state.dragon.namingPromptSeen)return false;
  if(!Core.beginEvolution(state))return false;
  if(save())renderEvolution();return true;
}
function renderEvolution(){
  const scene=state.dragon.evolution;if(!scene)return;
  cancelWork();paused=false;playing=true;playClock.discard();drainExcluded();
  $('#pausePanel').hidden=true;$('#growthPanel').hidden=true;
  show('evolution');const panel=$('#evolution');panel.classList.remove('motionPaused');panel.dataset.phase=scene.phase;
  const read=scene.phase==='read',animating=['charge','reveal'].includes(scene.phase);
  $('#evolutionTitle').textContent=dragonText(read?'Pip grew!':'Pip is growing!');
  $('#evolutionHint').textContent=read?'Read with your dragon':animating?'':'Look!';
  $('#evolutionLines').replaceChildren();
  if(read)for(const line of Content.evolution.lines[scene.stage]){const p=document.createElement('p');p.textContent=line;$('#evolutionLines').append(p);}
  $('#evolutionLines').hidden=!read;
  $('#evolutionNext').hidden=animating;$('#evolutionNext').textContent=read?'I read it':'Watch';
  $('#evolutionListen').hidden=animating;$('#evolutionListen').setAttribute('aria-label',read?'Listen to the two sentences':'Listen to the introduction');
  $('#evolutionSkip').hidden=!animating;
  // Keep the established form underneath as an immediate, nonblocking image fallback.
  for(const [id,stage] of [['evolutionBefore',scene.stage-1],['evolutionAfter',scene.stage]]){
    const frame=$('#'+id),fallback=frame.querySelector('.evolutionFallback'),img=frame.querySelector('img');
    paintPip(fallback,stage);fallback.hidden=false;img.hidden=false;
    img.onload=()=>{fallback.hidden=true;};img.onerror=()=>{img.hidden=true;fallback.hidden=false;};
    const src=Content.evolution.frames[stage];if(img.getAttribute('src')!==src)img.src=src;
    if(img.complete&&img.naturalWidth)fallback.hidden=true;
  }
  const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  panel.classList.toggle('still',!!reduced);
  if(!save())return;
  if(scene.phase==='intro')speak(Content.evolution.intro);
  else if(animating){
    later(()=>{if(reduced)scene.phase='read';else Core.advanceEvolution(state);if(save())renderEvolution();},reduced?0:scene.phase==='charge'?2600:1800);
  }
  if(!animating)$('#evolutionNext').focus();
}
$('#evolutionNext').onclick=()=>{
  const scene=state.dragon.evolution;if(!scene||paused||blocked)return;
  cancelWork();
  if(scene.phase==='read'){
    const finished=Core.finishEvolution(state);if(!save())return;
    if(finished.returnTo==='map')home();else renderActivity();
    if(!state.dragon.evolution)maybeOfferName();
  }else if(scene.phase==='intro'&&Core.advanceEvolution(state)&&save())renderEvolution();
};
$('#evolutionListen').onclick=()=>{if(!paused&&!blocked&&state.dragon.evolution)speak(state.dragon.evolution.phase==='read'?Content.evolution.lines[state.dragon.evolution.stage].join(' '):Content.evolution.intro);};
$('#evolutionSkip').onclick=()=>{if(!paused&&!blocked&&state.dragon.evolution){cancelWork();state.dragon.evolution.phase='read';if(save())renderEvolution();}};
$('#evolutionReplay').onclick=()=>{if(Core.beginEvolution(state,{replay:true})&&save())renderEvolution();};
$('#dragonPanel').onclick=$('#resultGrowth').onclick=openGrowth;
$('#dragonPanel').onkeydown=event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();openGrowth();}};
$('#growthClose').onclick=()=>{$('#growthPanel').hidden=true;};
$('#renameDragon').onclick=openNaming;
$('#dragonNameLater').onclick=()=>{$('#dragonNamePanel').hidden=true;save();};
$('#dragonNameSave').onclick=()=>{if(!Core.nameDragon(state,$('#dragonNameInput').value)){$('#dragonNameMessage').textContent='Choose a name first.';return;}if(save()){$('#dragonNamePanel').hidden=true;if(state.screen==='campaignMap')renderMap();else if(state.screen==='result')renderResult();}};
$('#dragonNameInput').addEventListener('keydown',event=>{if(event.key==='Enter')$('#dragonNameSave').click();});
// Selection can start on a text node, which has no closest(); check its parent element instead.
const allowsSelection=event=>{const node=event.target,element=node?.nodeType===1?node:node?.parentElement;return !!element?.closest('input,textarea,#parentDashboard');};
document.addEventListener('contextmenu',event=>{if(!allowsSelection(event))event.preventDefault();});
document.addEventListener('selectstart',event=>{if(!allowsSelection(event))event.preventDefault();});
$('#mapSpeed').onclick=$('#pauseSpeed').onclick=openSpeed;
$('#speedClose').onclick=()=>closeSpeed();
document.addEventListener('click',event=>{if(!$('#speedPanel').hidden&&$('#speedPanel').classList.contains('mapSpeedMenu')&&!event.target.closest?.('#speedPanel,#mapSpeed'))closeSpeed(false);});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!$('#speedPanel').hidden){event.preventDefault();closeSpeed();}});
$('#soundBtn').onclick=()=>{state.settings.soundscape=state.settings.soundscape===false;syncSound();if(state.settings.soundscape)sound.unlock();$('#soundBtn').setAttribute('aria-pressed',String(state.settings.soundscape));$('#soundBtn').setAttribute('aria-label',state.settings.soundscape?'Mute soundscape':'Enable soundscape');save();};
// iPad (4 December 2026): Web Audio follows the iPad's silent mode unless the page asks for playback audio,
// so tapped words were silent while videos still played. Safari 17+ supports this; older browsers ignore it.
function playbackSession(){try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback';}catch{}}
playbackSession();
function unlockAudio(){playbackSession();sound.unlock();narrator.unlock();}
document.addEventListener('click',event=>{if(event.target.closest('#mapContinue,#setupNext,#heroNext,#tryBattle,#checkFirst,#continueAdventure,#resultNext'))sound.cue('select');});
document.addEventListener('pointerdown',unlockAudio,{passive:true});document.addEventListener('keydown',unlockAudio);

$('#reloadSaved').onclick=()=>location.reload();
$$('[data-sprite]').forEach(el=>paintSprite(el,Number(el.dataset.sprite)));
try{store=new AdventureStore(window.localStorage);state=store.load();}catch(e){storageProblem(e);return;}
$('#soundBtn').setAttribute('aria-pressed',String(state.settings.soundscape!==false));$('#soundBtn').setAttribute('aria-label',state.settings.soundscape===false?'Enable soundscape':'Mute soundscape');
$$('[data-hero-index]').forEach(el=>paintHero(el,Number(el.dataset.heroIndex)));
for(const age of [5,6,7,8,9,'10+']){
  const button=document.createElement('button');button.className='chip'+(String(state.profile.age)===String(age)?' selected':'');button.textContent=age;button.setAttribute('aria-pressed',String(String(state.profile.age)===String(age)));
  button.onclick=()=>{state.profile.age=age;$$('#ageChoices .chip').forEach(el=>{el.classList.toggle('selected',el===button);el.setAttribute('aria-pressed',String(el===button));});save();};$('#ageChoices').append(button);
}
$$('.genderCard').forEach(button=>{button.classList.toggle('selected',button.dataset.gender===state.profile.gender);button.setAttribute('aria-pressed',String(button.dataset.gender===state.profile.gender));button.onclick=()=>{if(MALE_MAGE_ONLY)return;state.profile.gender=button.dataset.gender;$$('.genderCard').forEach(el=>{el.classList.toggle('selected',el===button);el.setAttribute('aria-pressed',String(el===button));});save();};});
$('#nameInput').value=state.profile.name;
$('#nameInput').addEventListener('keydown',event=>{if(event.key==='Enter')$('#setupNext').click();});
$('#setupNext').onclick=()=>{state.profile.name=$('#nameInput').value.trim()||'Hero';renderHeroes();show('hero');save();};
$('#backBtn').onclick=()=>{show('setup');save();};
$('#changeHero').onclick=()=>{renderHeroes();show('hero');save();};
$('#heroNext').onclick=()=>{if(!MALE_MAGE_ONLY)state.profile.heroIndex=heroIndex();home();};
$('#tryBattle').onclick=()=>{Core.startTeaching(state,Content.demoWords[0],'demo',Date.now());if(save())enter();};
$('#checkFirst').onclick=()=>{Core.startAssessment(state,Date.now());if(save())enter();};
$('#continueAdventure').onclick=continueAdventure;
$('#homeBtn').onclick=()=>{if(!blocked)home();};
function continueMap(){
  if(blocked||state.screen!=='campaignMap')return;
  state.story.mapPending=false;
  if(state.battle?.fromAssessment&&!state.battle.mapSeen){state.battle.mapSeen=true;state.battle.introPending=false;}
  continueAdventure();
}
$('#mapTraveller').onclick=()=>{renderHeroes();show('hero');save();};
$('#mapWimmelbild').onclick=openWimmelbild;
$('#mapStoryPilot').onclick=()=>{if(blocked||state.settings.storiesEnabled!==true||state.screen!=='campaignMap'||!save())return;cancelWork();location.assign('assets/story-pilot/');};
$('#mapNewAdventures').onclick=()=>{Core.Adventure.of(state).preferLegacy=false;home();};
$('#mapParents').onclick=openParentGate;$('#routeParents').onclick=openParentGate;
$('#parentCancel').onclick=()=>{$('#parentGate').hidden=true;parentAnswer=null;$(state.screen==='campaignMap'?'#mapParents':'#routeParents').focus?.();};
$('#parentUnlock').onclick=()=>{if($('#parentGate').hidden||parentAnswer===null)return;const answer=$('#parentAnswer').value.trim();if(!/^\d+$/.test(answer)||Number(answer)!==parentAnswer){$('#parentGateMessage').textContent='Please try again.';return;}$('#parentGate').hidden=true;parentAnswer=null;renderParent();};
$('#parentAnswer').addEventListener('keydown',e=>{if(e.key==='Enter')$('#parentUnlock').click();});
$('#parentHome').onclick=home;
for(const [id,key] of [['parentStoriesEnabled','storiesEnabled'],['parentLegacyEnabled','legacyEnabled'],['parentStoryFights','storyFights']]){
  $('#'+id).onchange=()=>{
    if(blocked||state.screen!=='parentDashboard')return;
    state.settings[key]=$('#'+id).checked;
    if(save())$('#parentActivitiesStatus').textContent='Saved. All progress is kept. Changes apply when you return to the map.';
  };
}
for(const button of $$('[data-parent-panel]'))button.onclick=()=>{
  for(const tab of $$('[data-parent-panel]'))tab.setAttribute('aria-pressed',String(tab===button));
  for(const panel of $$('.parentPanel'))panel.hidden=panel.id!==button.dataset.parentPanel;
  $('#parentDashboard').scrollTop=0;
};
$('#backupSave').onclick=()=>saveBackupFile();$('#saveNoticeBackup').onclick=()=>saveBackupFile('#saveNoticeStatus');$('#backupRestore').onclick=chooseBackupFile;$('#backupFile').onchange=readBackupFile;
$('#mathStart').onclick=()=>{if(Core.startMath(state,Date.now())){sound.resetCountdown();playClock.reset(performance.now());if(save())renderActivity();}};
$('#mathSkip').onclick=$('#mathContinue').onclick=()=>{if(Core.leaveMath(state,Date.now())&&save())renderActivity();};
$('#assessmentStart').onclick=()=>{playClock.reset(performance.now());state.assessment.instructionsSeen=true;if(save())renderActivity();};
$('#encounterStart').onclick=()=>{playClock.reset(performance.now());state.battle.introPending=false;if(save())renderActivity();};
$('#pauseBtn').onclick=()=>pause();$('#pauseResume').onclick=enter;$('#pauseFinish').onclick=finishForNow;
$('#selfPacedSetting').onchange=()=>{Core.chooseSpeed(state,$('#selfPacedSetting').checked?'crawl':null);save();};
$('#wordReady').onclick=()=>{if(confirmActivity())hideWord();};
$('#assessmentUnsure').onclick=()=>answer('?');
$('#battleUnsure').onclick=()=>answer('?');
$('#handoffNext').onclick=()=>{Core.leaveHandoff(state,Date.now());if(save())enter();};
$('#voiceChoice').onchange=()=>{state.settings.voiceURI=$('#voiceChoice').value;save();};
$('#previewVoice').onclick=()=>speak('Pip is on the rock.');
window.speechSynthesis?.addEventListener('voiceschanged',()=>{if(!$('#pausePanel').hidden)populateVoices();});
$('#teachWordListen').onclick=()=>{if(!confirmActivity()||!state.teaching)return;const item=Core.byWord[state.teaching.target];if(item?.expansion)speak(item.spoken||item.w);};
$('#teachHintListen').onclick=()=>{if(!confirmActivity()||!state.teaching)return;const item=Core.byWord[state.teaching.target];if(item?.expansion)speak(item.teaching.tip);};
$('#teachReplay').onclick=()=>{if(!confirmActivity())return;const teaching=state.teaching;Core.startTeaching(state,teaching.target,teaching.returnTo,Date.now(),{replay:true});if(save())narrateTeaching();};
$('#teachContinue').onclick=()=>{if(!confirmActivity())return;Core.leaveTeaching(state,Date.now());if(save())advanceBattle();};
$('#resultNext').onclick=home;
$('#anotherChallenge').onclick=continueAdventure;$('#doneToday').onclick=home;
$('#retrySave').onclick=()=>{try{store.save(state);blocked=false;$('#saveNotice').hidden=true;if(playing)showPausePanel();else if(state.screen==='route')home();else show(state.screen);}catch(e){storageProblem(e);}};
$('#parentAddXP').onclick=()=>{
  if(blocked||state.screen!=='parentDashboard')return;
  Core.grantParentXP(state,Date.now());
  if(save()){renderParent();$('#parentXPStatus').textContent='Added 1,000 XP. Total: '+xpText(state.dragon.xp)+' XP.';}
};
$('#resetBtn').onclick=()=>{if(confirm('Erase the profile and all saved reading progress on this device? This cannot be undone.')){
  // Explicit existing reset action only. Never reset during deployment or migration.
  progressSync?.detach();
  for(const suffix of ['','_backup','_legacy_backup','_unreadable_backup','_before_restore'])localStorage.removeItem(KEY+suffix);location.reload();
}};
document.addEventListener('visibilitychange',()=>{if(document.hidden){account();pause('away');narrator.cancel();narrator.retire?.();}else raceTodayCache=null;});
// Returning from the back/forward cache or a locked iPad: the next tap starts a fresh narrator audio context (4 December 2026).
window.addEventListener('pageshow',event=>{if(event.persisted)narrator.retire?.();});
window.addEventListener('pagehide',()=>{narrator.cancel();if(!blocked){account();pause('away');if(!playing)save();void progressSync?.flush(true);}});
window.addEventListener('blur',()=>{windowFocused=false;account();pause('away');narrator.cancel();});
window.addEventListener('focus',()=>{windowFocused=true;});
window.addEventListener('storage',event=>{
  if((event.key!==KEY&&event.key!==null)||(event.storageArea&&event.storageArea!==window.localStorage))return;
  // A reload can deliver an unloading page's notification after this page saved.
  // Compare current storage, not the queued event; genuine competing writes still block.
  try{if(window.localStorage.getItem(KEY)===store.expected)return;}
  catch(e){storageProblem(Object.assign(new Error('This browser is not allowing progress to be saved.'),{code:'storage'}));return;}
  storageProblem(Object.assign(new Error('Another tab updated this adventure. Reload to use its saved progress.'),{code:'conflict'}));
});
setInterval(()=>{
  account();if(paused||blocked||!playing)return;
  if(state.screen!=='evolution'&&state.activity==='result'&&!state.battle?.missionId&&Core.isSessionDue(state)){Core.completeSession(state,Date.now());state.activity='result';if(save())renderActivity();}
  else if(performance.now()-lastSaveAt>=SAVE_EVERY_MS)save();
},1000);
Core.interruptQuestion(state);
renderHeroes();paintHero($('#battleHeroImg'),heroIndex());
if(state.profile.name){if(state.screen==='hero'){show('hero');save();}else home();}else{show('setup');save();}
startProgressSync();
})();
