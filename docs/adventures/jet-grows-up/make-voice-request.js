// Lists every clip the Jet Grows Up reader can play: each spoken word form (story, questions and answers), each
// meaning and each question. Usage: node docs/adventures/jet-grows-up/make-voice-request.js (writes voice-request.json)
const fs = require('fs'), path = require('path');
const G = require('../../../assets/adventures/jet-grows/campaign.js');
const D = require('../../../missions.js');
const glossary = { ...D.glossary, ...G.glossary };
const FUNCTION_WORDS = new Set('a an and the to of in on at by is it was he she we you i they them him his her my me be am are were do did not no so but for from with this that there then too can will'.split(' '));
const storyKey = w => w.toLowerCase().replace(/[’']s$/, '').replace(/[^a-z]/g, '');
const spokenForm = token => token.replace(/[^A-Za-z’']/g, '').replace(/’/g, "'");
const names = ['artus', 'jet', 'pip', 'sunny', 'grandma', 'gus', 'oren', 'rubi', 'bramble'];
const items = [], seen = new Set();
const add = (id, text) => { if (!seen.has(id)) { seen.add(id); items.push({ id, text }); } };
const words = text => { for (const token of text.split(/\s+/)) {
  if (!/[A-Za-z]/.test(token)) continue;
  const spoken = spokenForm(token), key = storyKey(token);
  add('w:' + spoken.toLowerCase(), names.includes(key) ? spoken[0].toUpperCase() + spoken.slice(1).toLowerCase() : spoken.toLowerCase());
  const entry = glossary[key];
  if (entry && !FUNCTION_WORDS.has(key)) add('m:' + key, entry[0]);
} };
for (const m of G.missions) {
  const st = m.story;
  for (const p of st.pages.flat()) words(p);
  for (const q of st.questions) { add('q:' + q.id, q.prompt); words(q.prompt); for (const o of q.options) words(o.label); }
}
// Short words the listening checks found hard are read a little slower from the start.
const slow = ['w:artus', 'w:jet', 'w:rubi', 'w:sunny', 'w:no', 'w:a', 'w:an', 'w:too', 'w:be', 'w:her', 'w:took', 'w:set', 'w:boot', 'w:bush', 'w:goat', 'w:wash', 'w:meh'];
const request = { version: 'jet-grows-voice-20261207-r1', campaign: 'jet-grows', voice: 'af_heart', output: 'assets/adventures/jet-grows/voice',
  say: {}, slow: slow.filter(id => seen.has(id)), retake: true, items };
fs.writeFileSync(path.join(__dirname, 'voice-request.json'), JSON.stringify(request, null, 1));
console.log(items.length, 'clips:', items.filter(i => i.id.startsWith('w:')).length, 'words,', items.filter(i => i.id.startsWith('m:')).length, 'meanings,', items.filter(i => i.id.startsWith('q:')).length, 'questions');
