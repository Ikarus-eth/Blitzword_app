// Chapters 13-14, Jet and the Ninety-Nine Eggs and The Toy Maker (6 December 2026): the clips their stories and questions
// need that the dark-wizard voice sets (voice, voice-questions, voice-ch1112) lack. They record into their own folder
// (voice-ch1314), whose manifest is loaded after the others, so nothing in the existing voice sets changes. Every word in an answer can be tapped, so answer words get
// word clips (and meanings where a meaning exists). The chapters are still unreleased, so a trial build is read.
// Usage: node docs/adventures/toy-maker-voice/make-voice-request.js
// 7 December 2026 (r2): chapters 13-14 questions rewritten to be harder but fair; the request is rebuilt for the new prompts and answer words.
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const trial = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'blitz-voice-')), 'campaign.js');
execFileSync(process.execPath, [path.join(__dirname, '../dark-wizard/build-campaign.js')], { env: { ...process.env, BLITZ_OUT: trial, BLITZ_CHAPTERS: '7,8,9,10,11,12,13,14' } });
const T = require(trial), D = require('../../../missions.js');
const have = { ...require('../../../assets/adventures/dark-wizard/voice/manifest.js').clips, ...require('../../../assets/adventures/dark-wizard/voice-questions/manifest.js').clips,
  ...require('../../../assets/adventures/dark-wizard/voice-ch1112/manifest.js').clips };
const glossary = { ...T.glossary, ...D.glossary };
const FUNCTION_WORDS = new Set('a an and the to of in on at by is it was he she we you i they them him his her my me be am are were do did not no so but for from with this that there then too can will'.split(' '));
const storyKey = w => w.toLowerCase().replace(/[’']s$/, '').replace(/[^a-z]/g, '');
const spokenForm = token => token.replace(/[^A-Za-z’']/g, '').replace(/’/g, "'");
const names = ['artus', 'pip', 'jet', 'grandma', 'oren', 'gus', 'rook', 'grax', 'max', 'rubi', 'flint', 'vorn', 'daisy', 'sunny'];
const items = [], seen = new Set();
const add = (id, text) => { if (seen.has(id) || have['story:dark-wizard:' + id]?.text === text) return; seen.add(id); items.push({ id, text }); };
const words = text => { for (const token of text.split(/\s+/)) {
  if (!/[A-Za-z]/.test(token)) continue;
  const spoken = spokenForm(token), key = storyKey(token);
  add('w:' + spoken.toLowerCase(), names.includes(key) ? spoken[0].toUpperCase() + spoken.slice(1).toLowerCase() : spoken.toLowerCase());
  const entry = glossary[key];
  if (entry && !FUNCTION_WORDS.has(key)) add('m:' + key, entry[0]);
} };
const ms = T.missions.filter(m => ['ninety-nine', 'toy-maker'].includes(m.campaign));
for (const m of ms) for (const w of m.targets) { add('w:' + w.toLowerCase(), w); if (glossary[w]) add('m:' + w, glossary[w][0]); }
for (const m of ms) for (const st of m.stories) {
  for (const p of st.pages.flat()) words(p);
  for (const q of st.questions) { add('q:' + q.id, q.prompt); words(q.prompt); for (const o of q.options) words(o.label); }
}
const slow = ['w:artus', 'w:jet', 'w:vorn', 'w:rubi', 'w:sunny', 'w:no', 'w:a', 'w:an', 'w:too', 'w:be', 'w:her', 'w:took', 'w:ant', 'w:bee', 'w:den', 'w:pet', 'w:bus', 'w:fur', 'w:set', 'w:pay', 'w:salt', 'w:pear', 'w:toy', 'w:shoe', 'w:woof', 'w:web', 'w:sell', 'w:skip', 'w:trip', 'w:met'];
const request = { version: 'dark-wizard-ch1314-20261207-r2', campaign: 'dark-wizard', voice: 'af_heart', output: 'assets/adventures/dark-wizard/voice-ch1314',
  say: {}, slow: slow.filter(id => seen.has(id)), items };
fs.writeFileSync(path.join(__dirname, 'voice-request.json'), JSON.stringify(request, null, 1));
console.log(items.length, 'clips:', items.filter(i => i.id.startsWith('w:')).length, 'words,', items.filter(i => i.id.startsWith('m:')).length, 'meanings,', items.filter(i => i.id.startsWith('q:')).length, 'questions');
