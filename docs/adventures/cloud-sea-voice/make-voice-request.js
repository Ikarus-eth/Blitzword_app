// Chapters 17-18, The School in the Clouds and Across the Wide Sea (22 December 2026): the clips its stories and questions need that the dark-wizard
// voice sets already loaded lack. They record into their own folder (voice-ch1718), whose manifest is loaded after the others,
// so nothing in the existing voice sets changes. Built like max-whale-voice (chapters 15-16).
// Usage: node docs/adventures/cloud-sea-voice/make-voice-request.js
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const trial = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'blitz-voice-')), 'campaign.js');
execFileSync(process.execPath, [path.join(__dirname, '../dark-wizard/build-campaign.js')], { env: { ...process.env, BLITZ_OUT: trial, BLITZ_CHAPTERS: '7,8,9,10,11,12,13,14,15,16,16.75,17,18' } });
const T = require(trial), D = require('../../../missions.js');
const have = {};
for (const set of ['voice', 'voice-questions', 'voice-ch1112', 'voice-ch1314', 'voice-ch14-fix', 'voice-ch1516', 'voice-ch1516-fix', 'voice-ch1516-r2', 'voice-ch1516-r3', 'voice-ch1516-r4', 'voice-ch1675'])
  Object.assign(have, require('../../../assets/adventures/dark-wizard/' + set + '/manifest.js').clips);
const glossary = { ...T.glossary, ...D.glossary };
const FUNCTION_WORDS = new Set('a an and the to of in on at by is it was he she we you i they them him his her my me be am are were do did not no so but for from with this that there then too can will'.split(' '));
const storyKey = w => w.toLowerCase().replace(/[’']s$/, '').replace(/[^a-z]/g, '');
const spokenForm = token => token.replace(/[^A-Za-z’']/g, '').replace(/’/g, "'");
const names = ['artus', 'pip', 'jet', 'grandma', 'oren', 'gus', 'rook', 'grax', 'max', 'rubi', 'flint', 'vorn', 'daisy', 'sunny', 'mila', 'kai', 'dex', 'tom', 'button', 'bramble'];
const items = [], seen = new Set();
const add = (id, text) => { if (seen.has(id) || have['story:dark-wizard:' + id]?.text === text) return; seen.add(id); items.push({ id, text }); };
const words = text => { for (const token of text.split(/\s+/)) {
  if (!/[A-Za-z]/.test(token)) continue;
  const spoken = spokenForm(token), key = storyKey(token);
  add('w:' + spoken.toLowerCase(), names.includes(key) ? spoken[0].toUpperCase() + spoken.slice(1).toLowerCase() : spoken.toLowerCase());
  const entry = glossary[key];
  if (entry && !FUNCTION_WORDS.has(key)) add('m:' + key, entry[0]);
} };
const ms = T.missions.filter(m => ['cloud-school', 'wide-sea'].includes(m.campaign));
for (const m of ms) for (const w of m.targets) { add('w:' + w.toLowerCase(), w); if (glossary[w]) add('m:' + w, glossary[w][0]); }
for (const m of ms) for (const st of m.stories) {
  for (const p of st.pages.flat()) words(p);
  for (const q of st.questions) { add('q:' + q.id, q.prompt); words(q.prompt); for (const o of q.options) words(o.label); }
}
const slow = ['w:artus', 'w:jet', 'w:vorn', 'w:rubi', 'w:sunny', 'w:no', 'w:a', 'w:an', 'w:too', 'w:be', 'w:her', 'w:took', 'w:ant', 'w:bee', 'w:den', 'w:pet', 'w:bus', 'w:fur', 'w:set', 'w:pay', 'w:salt', 'w:pear', 'w:toy', 'w:shoe', 'w:sock', 'w:son', 'w:pink', 'w:fork', 'w:bake', 'w:pond', 'w:orca', 'w:ray', 'w:ive', 'w:i\'ve', 'w:sloth', 'w:skirt', 'w:shirt', 'w:nurse'];
// "bow" in chapter 16.75 is the bending kind (rhymes with cow); the first clip said the ribbon kind. This set loads after it.
for (const [id, text] of [['w:bow', 'bow'], ['m:bow', glossary.bow[0]]]) if (!seen.has(id)) { seen.add(id); items.push({ id, text }); }
const request = { version: 'dark-wizard-ch1718-20261222-r1', campaign: 'dark-wizard', voice: 'af_heart', output: 'assets/adventures/dark-wizard/voice-ch1718',
  say: { 'w:trex': 'tee rex', 'w:trexes': 'tee rexes', 'w:greygreen': 'grey green', 'w:bow': 'bough', 'm:bow': glossary.bow[0].replace(/\bbow\b/g, 'bough') }, slow: slow.filter(id => seen.has(id)), retake: true, items };
fs.writeFileSync(path.join(__dirname, 'voice-request.json'), JSON.stringify(request, null, 1));
console.log(items.length, 'clips:', items.filter(i => i.id.startsWith('w:')).length, 'words,', items.filter(i => i.id.startsWith('m:')).length, 'meanings,', items.filter(i => i.id.startsWith('q:')).length, 'questions');
