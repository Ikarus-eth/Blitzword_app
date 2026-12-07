// Builds assets/adventures/jet-grows/campaign.js from the reviewed story, questions and glossary.
// Run: node docs/adventures/jet-grows-up/build-campaign.js
// Jet Grows Up (7 December 2026): Jet's story gate into Ride on Jet. Like Pip Learns to Fly: story-only parts,
// two pictures per part (from the art queue, art-queue/jet-grows.json), questions answered with the right one first.
const fs = require('fs');
const path = require('path');
const story = require('./story-source.js');
const glossary = require('./glossary-source.js');
const OUT = process.env.BLITZ_OUT || path.join(__dirname, '../../../assets/adventures/jet-grows/campaign.js');
const dir = 'assets/adventures/jet-grows/';
// The first picture is for the first `split` pages of a part, the second for the rest.
const split = { 'jr-small': 3, 'jr-saddle': 2, 'jr-lost': 3, 'jr-river': 3, 'jr-hop': 2 };
const art = Object.fromEntries(story.parts.map(p => [p.id, p.pages.map((_, i) => dir + p.id + (i < split[p.id] ? '-a' : '-b') + '.webp')]));
const meta = {
  'jr-small': { name: 'Not Big Enough', place: 'The River by Grandma’s', goal: 'Fly with Jet to the river.', item: 'A lost boot', symbol: 'moon',
    intro: 'Pip has gone with the babies, and Jet wants to carry Artus. Read part 1.', ending: 'You read part 1! Jet is not big enough yet.' },
  'jr-saddle': { name: 'Grandma’s Old Saddle', place: 'Grandma’s Barn', goal: 'Find a boot in the barn.', item: 'An old saddle', symbol: 'stone',
    intro: 'Artus needs a new boot. There is an old pair in the barn. Read part 2.', ending: 'You read part 2! Grandma once had a dragon.' },
  'jr-lost': { name: 'Where Is Sunny?', place: 'The Hills in the Rain', goal: 'Find Sunny.', item: 'A gold scale', symbol: 'seed',
    intro: 'The rain is coming, and somebody is not in her bed. Read part 3.', ending: 'You read part 3! Sunny is singing somewhere in the dark.' },
  'jr-river': { name: 'The Rock in the River', place: 'The Wild River', goal: 'Get to Sunny’s rock.', item: 'Grandma’s words', symbol: 'star',
    intro: 'The river is high and fast, and Sunny is in the middle of it. Read part 4.', ending: 'You read part 4! Jet did not stop.' },
  'jr-hop': { name: 'Hop On', place: 'The Sky over the River', goal: 'Help Jet grow.', item: 'Grandma’s old saddle', symbol: 'sun', finale: true,
    intro: 'Somebody needs Jet. Read the last part. Then Jet can grow!', ending: 'Jet grew! Now Artus can ride on Jet.' },
};
const count = st => st.pages.flat().join(' ').split(/\s+/).filter(w => /[A-Za-z]/.test(w)).length;
const key = w => w.toLowerCase().replace(/[’']s$/, '').replace(/[^a-z]/g, '');
// New words are dotted stretch words (a tap plays the word and its meaning); growth stories have no word fights.
const missions = story.parts.map((p, i) => {
  const m = meta[p.id];
  if (!m || art[p.id].length !== p.pages.length) throw new Error('Meta or art missing for ' + p.id);
  const tokens = new Set(p.pages.flat().join(' ').split(/\s+/).map(key));
  const stretch = [...new Set([...story.targets.filter(w => tokens.has(w) || tokens.has(w + 's')), 'meh'].filter(w => tokens.has(w) || story.targets.includes(w)))].filter(w => tokens.has(w) || tokens.has(w + 's'));
  const st = { id: 'end', title: p.title, targets: [], pages: p.pages, art: art[p.id], stretch,
    questions: p.questions.map(([prompt, page, ...opts], j) => ({ id: p.id + '-q' + (j + 1), prompt, options: opts.map((label, k) => ({ id: String(k), label })), answer: '0', page })) };
  for (const q of st.questions) if (q.page < 1 || q.page > st.pages.length) throw new Error('Bad page for ' + q.id);
  st.words = count(st);
  return { id: p.id, campaign: 'jet-grows', storyOnly: true, name: m.name, place: m.place, families: [], goal: m.goal, item: m.item, symbol: m.symbol,
    intro: m.intro, ending: m.ending, requires: i ? [story.parts[i - 1].id] : [], ...(m.finale ? { finale: true } : {}),
    targets: [], riddles: [], health: [], encounters: [], story: st,
    art: art[p.id][0], artAlt: 'Jet Grows Up, part ' + (i + 1) + ': ' + m.name + '.', endingArt: art[p.id].at(-1), endingArtAlt: 'The end of part ' + (i + 1) + '.',
    scenes: [...new Set(art[p.id])].map((a, k) => ({ art: a, alt: 'Story picture ' + (k + 1) + ' for ' + m.name + '.' })) };
});
const campaign = { id: 'jet-grows', name: 'Jet Grows Up', shortName: 'Jet grows', scene: dir + 'jr-hop-b.webp', growth: true, story: true,
  coverAlt: 'Artus rides on Jet with an old saddle, high over a river in the hills.',
  intro: 'Jet is glowing, but he is still not big enough to carry Artus. Read his story. When you finish, Artus can ride on Jet.',
  ending: 'Jet grew! From now on, Artus can ride on Jet, as far as they want to go.', prize: 'Jet’s Rider', missions: missions.map(m => m.id) };
const out = `(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.BlitzJetGrowsCampaign=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  // Jet Grows Up (7 December 2026). Generated by docs/adventures/jet-grows-up/build-campaign.js from the reviewed story.
  // A story-only gate: it opens at 44,000 Jet XP, quests pause until it is read, and its last right answer takes Jet to 45,000 XP.
  const glossary=${JSON.stringify(glossary)};
  const missions=${JSON.stringify(missions, null, 1)};
  const campaign=${JSON.stringify(campaign)};
  return {campaign,missions,glossary};
});
`;
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, out);
console.log('wrote', OUT, missions.map(m => m.id + ':' + m.story.words + ' stretch ' + m.story.stretch.join('/')).join(' | '), 'total', missions.reduce((n, m) => n + m.story.words, 0));
