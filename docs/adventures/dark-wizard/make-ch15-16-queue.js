// Chapters 15-16 picture queue (13 December 2026): ch15-16-pictures-draft.json plus Artus's batch 4 vote
// (docs/enemies/creature-votes/2026-12-13-votes.json). Each creature in a picture gets the look he chose as a reference.
// Excluded creatures (gorilla, walrus, mammoth, anglerfish) must not appear. Toucan: only B was rated (5/5), used as his choice.
// Usage: node docs/adventures/dark-wizard/make-ch15-16-queue.js OUT.json
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '../../..');
const draft = JSON.parse(fs.readFileSync(path.join(__dirname, 'ch15-16-pictures-draft.json'), 'utf8'));
const vote = JSON.parse(fs.readFileSync(path.join(root, 'docs/enemies/creature-votes/2026-12-13-votes.json'), 'utf8'));
const slugOf = {}, pick = {}, excluded = new Set();
for (const a of vote.artwork) slugOf[a.id] = a.options[0].src.replace(/^pictures\//, '').replace(/-a\.webp.*$/, '');
for (const r of vote.results) {
  if (r.status === 'selected') pick[slugOf[r.id]] = r.selected;
  if (r.status === 'excluded') excluded.add(slugOf[r.id]);
}
pick.toucan = pick.toucan || 'b';
const items = draft.items.map(it0 => {
  let it = it0;
  const refs = [...it0.references];
  for (const c of it0.creatures || []) {
    if (excluded.has(c)) throw new Error(it.id + ': excluded creature ' + c);
    if (!pick[c]) throw new Error(it.id + ': no chosen look for ' + c);
    const f = `assets/creature-expansion-batch4-20261207/${c}-${pick[c]}.webp`;
    if (!fs.existsSync(path.join(root, f))) throw new Error('missing ' + f);
    refs.push(f);
    it = { ...it, prompt: it.prompt + ` The ${c.replace('-', ' ')} looks exactly like its reference picture ${path.basename(f)}, with the same clothes, glow and colours.` };
  }
  const text = JSON.stringify(it).toLowerCase();
  for (const x of excluded) if (new RegExp('\\b' + x + '\\b').test(text.replace(/"mustnotshow":\[[^\]]*\]/, ''))) throw new Error(it.id + ' mentions ' + x);
  const { creatures, ...rest } = it;
  return { ...rest, references: refs };
});
const { source, waitingFor, ...head } = draft;
fs.writeFileSync(process.argv[2], JSON.stringify({ ...head, items }, null, 1) + '\n');
console.log(items.length + ' pictures; looks: ' + JSON.stringify(Object.fromEntries([...new Set(draft.items.flatMap(i => i.creatures || []))].map(c => [c, pick[c]]))));
