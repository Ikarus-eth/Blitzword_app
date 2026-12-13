"""Selects the next 1,000 from candidates.json: at least two evidence families, editorial exclusions (exclude.json),
plural forms merged with their base word (the game treats -s/-es/-ies forms as one target), batches of 50 in score order."""
import json, re, collections, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
REPO = os.path.dirname(os.path.dirname(HERE))
cands = json.load(open('candidates.json')); ex = json.load(open('exclude.json'))
bad = {w for v in ex.values() for w in v}
cur = {w.lower().replace('’', "'") for w in json.loads(subprocess.check_output(['node', '-e', 'process.stdout.write(JSON.stringify(require("./content.js").words.map(i=>i.w)))'], cwd=REPO))}
rows = [r for r in cands if r['families'] >= 2 and r['word'] not in bad]
bases = lambda w: {re.sub(r's$', '', w), re.sub(r'es$', '', w), re.sub(r'ies$', 'y', w)} - {w}
chosen, merged = [], []
for r in rows:
    if len(chosen) == 1000: break
    w = r['word']
    if bases(w) & {c['word'] for c in chosen}: merged.append(w); continue
    for c in [c for c in chosen if w in bases(c['word'])]: chosen.remove(c); merged.append(c['word'])
    chosen.append(r)
english = {r['word'] for r in cands} | cur
rkey = lambda w: re.sub(r"[^a-z]", "", re.sub(r"'s$", "", w))
out = []
for i, r in enumerate(chosen):
    w = r['word']; k = rkey(w)
    out.append({'id': 'w%04d' % (1001 + i), 'rank': 1001 + i, 'word': w, 'batch': i // 50 + 1,
      'kind': 'contraction' if "'" in w else ('form' if r['familyOf'] else 'new'), 'base': r['familyOf'] or None, 'pos': r['pos'] or None,
      'score': r['score'], 'evidenceFamilies': r['families'],
      'evidence': {'cpbRank': r['cpbRank'], 'zipfSubtlexUS': round(r['zipfSubtlex'], 2) if r['zipfSubtlex'] else None, 'zipfWordfreq': r['zipfWordfreq'],
                   'aoaYears': r['aoa'], 'aoaFromBase': r['aoaFromLemma'], 'gradeKnown': r['grade'], 'gradeFromBase': r['gradeFromLemma'],
                   'lists': r['lists'], 'listsViaBase': r['listsViaBase']},
      # a contraction whose reader key is another word (he'll -> hell) cannot be a story gold word
      'storyGoldSafe': not ("'" in w and (k in english or k in {'hell', 'shell', 'id', 'who', 'what', 'ill', 'well', 'were'}))})
runners = [r['word'] for r in rows if r['word'] not in {o['word'] for o in out} and r['word'] not in merged][:100]
json.dump({'words': out, 'runnersUp': runners, 'mergedPlurals': merged}, open(os.path.join(REPO, 'curriculum', 'NEXT1000_READING.json'), 'w'), indent=1)
print(len(out), collections.Counter(o['kind'] for o in out), 'last', out[-1]['word'])
