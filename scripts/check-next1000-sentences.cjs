// Checks curriculum/next1000-sentences.txt: one line per word of NEXT1000_READING.json, in list order,
// the target as a whole word, and every other word either already in the game (with -s/-es/-ies, -'s),
// an earlier or same next-1000 word, or a short list of names. Prints problems; exits 1 if any.
const fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, '..');
const C = require('../content');
const list = require('../curriculum/NEXT1000_READING.json').words;
const lines = fs.readFileSync(path.join(root, 'curriculum/next1000-sentences.txt'), 'utf8').trim().split('\n').map(l => l.split('|'));
const norm = w => w.toLowerCase().replace(/’/g, "'");
const known = new Set(C.words.map(i => norm(i.w)));
const rankOf = new Map(list.map((o, i) => [o.word, i]));
const AHEAD = 100;   // a sentence may use a next-1000 word from up to 100 places later: the sentence is read aloud too
const names = new Set('tom sam ben ann mia leo spot max anna lily jack'.split(' '));
const forms = k => [k, k.replace(/'s$/, ''), k.replace(/s$/, ''), k.replace(/es$/, ''), k.replace(/ies$/, 'y')];
let bad = 0;
const only = process.argv[2] ? Number(process.argv[2]) : lines.length;
lines.slice(0, only).forEach(([w, s], i) => {
  const want = list[i] && list[i].word;
  if (norm(w) !== want) { console.log(`line ${i + 1}: expected ${want}, got ${w}`); bad++; return; }
  known.add(want);
  if (!s || !new RegExp(`(^|[^a-z'])${want.replace(/'/g, "['’]")}($|[^a-z'])`, 'i').test(s)) { console.log(`line ${i + 1}: ${w} not in "${s}"`); bad++; }
  const near = f => rankOf.has(f) && rankOf.get(f) <= i + AHEAD;
  const odd = (s.match(/[A-Za-z]+(?:['’][a-z]+)?/g) || []).map(norm).filter(k => !forms(k).some(f => known.has(f) || names.has(f) || near(f)));
  if (odd.length) { console.log(`line ${i + 1} ${w}: ${odd.join(', ')}`); bad++; }
});
console.log(`${Math.min(only, lines.length)} lines checked, ${bad} with problems`);
process.exit(bad ? 1 : 0);
