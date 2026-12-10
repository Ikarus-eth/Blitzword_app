"""Scores candidate words for BlitzWord's next 1,000 reading words by triangulating independent sources.

Evidence families (each 0..1):
  A child print   CPB-Lex picture-book frequency rank (top 5,000 word forms; children's picture books)
  B frequency     SUBTLEX-US Zipf (everyday spoken English) and wordfreq Zipf (blend of written and spoken sources)
  C development   Kuperman age-of-acquisition rating (oral) and Brysbaert-Biemiller test-based grade (meaning known)
  D school lists  Fry 1000, Dolch 220, England's national curriculum (Y1, Y2, Y3-4), Cambridge YLE Movers and Flyers,
                  and the parent's original 1,000-word workbook (words deferred in October)
Writes candidates.json with every feature, the score and the number of families that support the word.
"""
import csv, json, math, re, sys
from collections import defaultdict
from wordfreq import zipf_frequency
from lemminflect import getAllLemmas

import os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
SRC = os.environ.get('NEXT1000_SOURCES', HERE + 'sources') + '/'   # downloaded research data, not committed (see README)
REPO = os.path.dirname(os.path.dirname(HERE.rstrip('/')))
def splitlist(path):
    return [w.strip() for w in open(HERE + path, encoding='utf8').read().replace('\n', ',').split(',') if w.strip()]

current = {w.lower().replace('’', "'") for w in json.loads(subprocess.check_output(['node', '-e', 'process.stdout.write(JSON.stringify(require("./content.js").words.map(i=>i.w)))'], cwd=REPO))}
def plural_base(w):
    return {w, re.sub(r's$', '', w), re.sub(r'es$', '', w), re.sub(r'ies$', 'y', w)}
def already(w):  # the game and its story checker treat -s/-es/-ies forms as the same target
    return bool(plural_base(w) & current)

# British spelling for a British-narrated game
UK = {'color': 'colour', 'colors': 'colours', 'favorite': 'favourite', 'gray': 'grey', 'center': 'centre', 'theater': 'theatre',
      'neighbor': 'neighbour', 'neighbors': 'neighbours', 'mom': 'mum', 'moms': 'mums', 'pajamas': 'pyjamas', 'airplane': 'aeroplane',
      'flavor': 'flavour', 'honor': 'honour', 'favor': 'favour', 'harbor': 'harbour', 'humor': 'humour', 'behavior': 'behaviour',
      'colored': 'coloured', 'colorful': 'colourful', 'traveled': 'travelled', 'traveling': 'travelling', 'mommy': 'mummy',
      'cozy': 'cosy', 'jewelry': 'jewellery', 'meter': 'metre', 'meters': 'metres', 'liter': 'litre', 'practicing': 'practising',
      'tire': 'tyre', 'tires': 'tyres', 'math': 'maths', 'candy': 'sweets', 'cookies': 'biscuits', 'coloring': 'colouring', 'favorites': 'favourites', 'neighborhood': 'neighbourhood'}
US_ONLY = {'thanksgiving', 'groundhog', 'leprechaun', "valentine's", 'valentine', 'pilgrims', 'pilgrim', 'kwanzaa', 'hanukkah', 'dreidel', 'menorah', 'kindergarten', 'preschool', 'mommy', 'momma', 'ma', 'pa', 'gotta', 'gonna', 'wanna', 'yeah', 'yep', 'nope', 'ok', 'okay', 'mr', 'mrs', 'ms', 'dr', 'tv'}

cpb = [w.strip().lower() for w in open(SRC + 'cpb-lex.txt') if w.strip()]
cpb_rank = {}
for i, w in enumerate(cpb, 1):
    w = UK.get(w, w)
    cpb_rank.setdefault(w, i)

sub = {}
with open(SRC + 'subtlex_us.csv', encoding='utf-8-sig') as f:
    for r in csv.DictReader(f):
        sub[r['Word'].lower()] = (float(r['Zipf-value']), r['Dom_PoS_SUBTLEX'])
kup = {}
with open(SRC + 'AoA_ratings_kup.csv', encoding='utf-8-sig') as f:
    for r in csv.DictReader(f):
        try: kup[r['Word'].lower()] = float(r['Rating.Mean'])
        except ValueError: pass
grade = {}
with open(SRC + 'AoA_ratings_bry.csv', encoding='utf-8-sig') as f:
    for r in csv.DictReader(f):
        w = r['WORD'].lower()
        try: g = float(r['AoAtestbased'])
        except ValueError: continue
        grade[w] = min(grade.get(w, 99), g)   # easiest meaning of the word

import pyreadr
fry = [w.lower() for w in pyreadr.read_r(SRC + 'sw_fry_1000.rda')['sw_fry_1000'].iloc[:, 0]]
dolch = [w.lower() for w in pyreadr.read_r(SRC + 'sw_dolch.rda')['sw_dolch'].iloc[:, 0]]
lists = {
    'fry': {UK.get(w, w) for w in fry},
    'dolch': set(dolch),
    'nc_y1y2': {w.lower() for w in splitlist('nc_y1.txt') + splitlist('nc_y2.txt')},
    'nc_y34': {w.lower() for w in splitlist('nc_y34.txt')},
    'yle_movers': {w.lower() for w in splitlist('yle_movers.txt') if ' ' not in w},
    'yle_flyers': {UK.get(w.lower(), w.lower()) for w in splitlist('yle_flyers.txt') if ' ' not in w},
    'workbook': {w.lower() for w in json.load(open(HERE + 'workbook_deferred.json'))},
}
LIST_WEIGHT = {'fry': 1.0, 'dolch': 1.0, 'nc_y1y2': 1.0, 'nc_y34': 0.7, 'yle_movers': 1.0, 'yle_flyers': 0.8, 'workbook': 0.6}

def derived(w):  # derivational bases: quietly -> quiet, happily -> happy, gently -> gentle, unhappy -> happy, kindness -> kind
    out = set()
    for suf, reps in (('ily', ['y']), ('ly', ['', 'le', 'e']), ('ness', ['']), ('iness', ['y']), ('ful', ['']), ('less', [''])):
        if w.endswith(suf) and len(w) - len(suf) >= 3:
            out.update(w[:-len(suf)] + r for r in reps)
    if w.startswith('un') and len(w) > 5: out.add(w[2:])
    return out
def lemmas(w):
    out = set()
    for pos, ls in getAllLemmas(w).items(): out.update(l.lower() for l in ls)
    for d in derived(w):
        if d in kup or d in current or d in sub: out.add(d)
    return out or {w}
US_BACK = {v: k for k, v in UK.items()}
def lookup(table, w):
    for x in [w, US_BACK.get(w, w)] + sorted(lemmas(w)):
        if x in table: return table[x], x != w
    return None, False

pool = set(cpb_rank) | set().union(*lists.values())
pool = {UK.get(w, w) for w in pool}
rows = []
for w in sorted(pool):
    if not re.fullmatch(r"[a-z]+(?:'[a-z]+)?", w) or len(w) < 2 or w in US_ONLY or already(w):
        continue
    zs, pos = sub.get(w, sub.get(US_BACK.get(w, w), (0.0, '')))
    zw = zipf_frequency(w, 'en')
    if pos in ('Name', 'Letter', 'Number') or (pos == 'Interjection' and w not in lists['yle_movers'] | lists['yle_flyers']):
        continue
    aoa, aoa_lem = lookup(kup, w)
    g, g_lem = lookup(grade, w)
    r = cpb_rank.get(w)
    A = (1 - math.log(r) / math.log(5000)) if r else 0.0
    B = max(0.0, min(1.0, ((zs or zw) - 2.5) / 3.5)) * 0.5 + max(0.0, min(1.0, (zw - 2.5) / 3.5)) * 0.5
    Cparts = []
    if aoa is not None: Cparts.append(max(0.0, min(1.0, (12 - aoa) / 8)))       # 4 years -> 1, 12 years -> 0
    if g is not None: Cparts.append(max(0.0, min(1.0, (10 - g) / 8)))           # grade 2 -> 1, grade 10 -> 0
    C = sum(Cparts) / len(Cparts) if Cparts else None
    inl = [k for k, s in lists.items() if w in s]
    lem = [l for l in lemmas(w) if l != w]
    via = sorted({k for k, s in lists.items() if k not in inl and any(l in s for l in lem)})   # a form of a listed word
    D = min(1.0, (sum(LIST_WEIGHT[k] for k in inl) + 0.5 * sum(LIST_WEIGHT[k] for k in via)) / 1.6)
    family = sorted(l for l in lem if l in current)
    fams = sum([A >= 0.15, B >= 0.45, (C or 0) >= 0.55, D > 0])
    if C is None:   # no developmental data: score on the other three families, scaled to the same range, and flag it
        score = (0.35 * A + 0.20 * B + 0.20 * D) / 0.75 * 0.95 + (0.08 if family else 0)
    else:
        score = 0.35 * A + 0.20 * B + 0.25 * C + 0.20 * D + (0.08 if family else 0)
    C = round(C, 3) if C is not None else None
    rows.append({'word': w, 'score': round(score, 4), 'families': fams, 'A_cpb': round(A, 3), 'cpbRank': r, 'B_freq': round(B, 3),
                 'zipfSubtlex': zs, 'zipfWordfreq': zw, 'pos': pos, 'C_dev': C, 'aoa': aoa, 'aoaFromLemma': aoa_lem,
                 'grade': g, 'gradeFromLemma': g_lem, 'D_lists': round(D, 3), 'lists': inl, 'listsViaBase': via, 'familyOf': family})
rows.sort(key=lambda x: -x['score'])
json.dump(rows, open(HERE + 'candidates.json', 'w'), indent=0)
print(len(rows), 'candidates;', sum(r['families'] >= 2 for r in rows), 'with 2+ evidence families')
for r in rows[:0]: print(r['word'], r['score'], r['families'], r['cpbRank'], r['aoa'], r['grade'], ','.join(r['lists']))
