// Harder questions (4 December 2026): voice requests for the clips that the rewritten questions need and that the
// existing voice sets lack. Each request records into its own small folder, whose manifest is loaded after the main
// one, so a re-recorded question prompt replaces the old clip and nothing else in the main voice set changes.
// Every word in an answer can now be tapped, so answer words get word clips (and meanings where a meaning exists).
// Usage: node docs/adventures/harder-questions/make-voice-requests.js
const fs = require('fs'), path = require('path');
const D = require('../../../missions.js');
const FUNCTION_WORDS = new Set('a an and the to of in on at by is it was he she we you i they them him his her my me be am are were do did not no so but for from with this that there then too can will'.split(' '));
const storyKey = w => w.toLowerCase().replace(/[’']s$/, '').replace(/[^a-z]/g, '');
const spokenForm = token => token.replace(/[^A-Za-z’']/g, '').replace(/’/g, "'");
const sets = [
  { campaign: 'dark-wizard', dir: 'dark-wizard-questions', missions: require('../../../assets/adventures/dark-wizard/campaign.js').missions.filter(m => m.id === 'rm-name' || m.campaign === 'hidden-garden'),
    manifest: require('../../../assets/adventures/dark-wizard/voice/manifest.js'), names: ['artus', 'pip', 'jet', 'grandma', 'oren', 'gus', 'rook', 'grax', 'max'] },
  { campaign: 'pip-flies', dir: 'pip-flies-questions', missions: require('../../../assets/adventures/pip-flies/campaign.js').missions,
    manifest: require('../../../assets/adventures/pip-flies/voice/manifest.js'), names: ['artus', 'pip', 'rubi', 'flint', 'oren', 'max'] },
];
for (const set of sets) {
  const have = set.manifest.clips, items = [], seen = new Set();
  const add = (id, text) => { const key = 'story:' + set.campaign + ':' + id; if (seen.has(id) || have[key]?.text === text) return; seen.add(id); items.push({ id, text }); };
  for (const m of set.missions) for (const st of m.stories || [m.story]) for (const q of st.questions) {
    add('q:' + q.id, q.prompt);
    for (const text of [q.prompt, ...q.options.map(o => o.label)]) for (const token of text.split(/\s+/)) {
      if (!/[A-Za-z]/.test(token)) continue;
      const spoken = spokenForm(token), key = storyKey(token);
      add('w:' + spoken.toLowerCase(), set.names.includes(key) ? spoken[0].toUpperCase() + spoken.slice(1).toLowerCase() : spoken.toLowerCase());
      const entry = D.glossary[key];
      if (entry && !FUNCTION_WORDS.has(key)) add('m:' + key, entry[0]);
    }
  }
  // New meanings added with these questions.
  for (const key of ['plant', 'bush']) if (set.campaign === 'dark-wizard') add('m:' + key, D.glossary[key][0]);
  const out = path.join(__dirname, '..', set.dir);
  fs.mkdirSync(out, { recursive: true });
  const request = { version: set.campaign + '-questions-20261204-r1', campaign: set.campaign, voice: 'af_heart', output: 'assets/adventures/' + set.campaign + '/voice-questions',
    say: {}, slow: ['w:a', 'w:an', 'w:no', 'w:too', 'w:be', 'w:her', 'w:took', 'w:bit'].filter(id => seen.has(id)), items };
  fs.writeFileSync(path.join(out, 'voice-request.json'), JSON.stringify(request, null, 1));
  console.log(set.campaign, items.length, 'clips:', items.filter(i => i.id.startsWith('q:')).length, 'questions,', items.filter(i => i.id.startsWith('w:')).length, 'words,', items.filter(i => i.id.startsWith('m:')).length, 'meanings');
}
