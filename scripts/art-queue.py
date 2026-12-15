#!/usr/bin/env python3
"""BlitzWord art queue: pictures that Claude writes down and Codex generates.

Claude puts a queue file at art-queue/<batch>.json on a branch art/<batch> (made from main).
Codex, signed in with the ChatGPT plan, generates the pictures one at a time with built-in
image generation, checks each one and records it with this script. See art-queue/README.md.

Commands
  pending                       fetch origin and list every art/* branch with pictures still to make
  check  QUEUE                  validate a queue file (ids, output paths, reference files)
  next   QUEUE [ID]             print the next pending picture: full prompt, references, checks
  finish QUEUE ID IMAGE [--attempts N] [--note TEXT]
                                crop/resize IMAGE to the queue's output size, save it to the item's
                                path and mark the item done
  flag   QUEUE ID --note TEXT [--attempts N]
                                mark an item needs-review (it failed its checks too often)
  redo   QUEUE ID --note TEXT   put a finished or flagged item back to pending with a correction
"""
import argparse
import hashlib
import json
import subprocess
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
STATUSES = {'pending', 'done', 'needs-review'}
BALI = timezone(timedelta(hours=8))
GLOBAL_RULES = [
    'Exactly one single continuous painting that fills the whole frame.',
    'Not a collage, grid, comic strip, split screen, set of panels or several pictures in one image.',
    'No text, letters, numbers, captions, labels or signatures anywhere in the picture.',
    'Every recurring character looks exactly like their reference image (face, hair, colours, clothes, size).',
]


def size_of(q, it):
    o = dict(q['output'])
    o.update(it.get('output', {}))
    return o


def rules_for(q, it):
    # golden-detectives branch only: an item may carry "allowText" (the exact words allowed in the picture),
    # e.g. a cover with hand-lettered title. Every other item keeps the no-text rule.
    o = size_of(q, it)
    if it.get('allowText'):
        base = [r for r in GLOBAL_RULES if not r.startswith('No text')]
        base.append('The ONLY text in the picture is exactly this, spelled letter for letter: ' + it['allowText'] + '. No other words, letters, numbers or signatures.')
    else:
        base = GLOBAL_RULES
    w, h = o['width'], o['height']
    shape = 'Square.' if w == h else ('Landscape orientation, about %d:%d.' % ((3, 2) if abs(w / h - 1.5) < 0.02 else (w, h)) if w > h
                                      else 'Portrait orientation.')
    return base + [shape]


def outputs(q):
    return {it['out']: it for it in q.get('items', [])}


def ready(q, it):
    """An item can be made once every reference that is another item's picture is done."""
    outs = outputs(q)
    return all(outs[r].get('status') == 'done' for r in it.get('references', []) if r in outs)


def load(path):
    p = Path(path)
    if not p.is_absolute():
        p = ROOT / p
    return p, json.loads(p.read_text())


def save(p, q):
    p.write_text(json.dumps(q, indent=2, ensure_ascii=False) + '\n')


def item_of(q, item_id):
    for it in q['items']:
        if it['id'] == item_id:
            return it
    sys.exit(f'no item {item_id!r} in batch {q.get("batch")!r}')


def problems(q):
    out = []
    for key in ('batch', 'items', 'output'):
        if key not in q:
            out.append(f'missing top-level field {key!r}')
    if out:
        return out
    o = q['output']
    if not all(isinstance(o.get(k), int) and o[k] > 0 for k in ('width', 'height')):
        out.append('output.width and output.height must be positive integers')
    refs = list(q.get('globalReferences', []))
    seen_ids, seen_out = set(), set()
    for it in q['items']:
        iid = it.get('id')
        if not iid:
            out.append('item without id')
            continue
        if iid in seen_ids:
            out.append(f'duplicate id {iid}')
        seen_ids.add(iid)
        dest = it.get('out', '')
        if not dest.startswith('assets/') or not dest.endswith('.webp'):
            out.append(f'{iid}: out must be an assets/… .webp path')
        if dest in seen_out:
            out.append(f'{iid}: duplicate out path {dest}')
        seen_out.add(dest)
        if not it.get('prompt'):
            out.append(f'{iid}: empty prompt')
        if it.get('status', 'pending') not in STATUSES:
            out.append(f'{iid}: unknown status {it.get("status")!r}')
        for r in refs + it.get('references', []):
            if r in outputs(q):
                continue
            if not (ROOT / r).exists():
                out.append(f'{iid}: reference file missing: {r}')
    return sorted(set(out))


def full_prompt(q, it):
    parts = [it['prompt'].strip()]
    if q.get('style'):
        parts.append(q['style'].strip())
    if it.get('mustNotShow'):
        parts.append('Do not show: ' + '; '.join(it['mustNotShow']) + '.')
    parts.append(' '.join(rules_for(q, it)))
    if it.get('notes') and it.get('status') == 'pending':
        parts.append('Correction from the last review: ' + it['notes'])
    return '\n\n'.join(parts)


def cmd_pending(_a):
    # 8 December 2026: batches are listed in priority order (art-queue/PRIORITY.txt on main, one batch name per
    # line, first = most urgent), so a run that can only finish part of the work does the urgent batch first.
    subprocess.run(['git', 'fetch', '--quiet', 'origin', '+refs/heads/art/*:refs/remotes/origin/art/*',
                    '+refs/heads/main:refs/remotes/origin/main'], cwd=ROOT, check=False)
    refs = subprocess.run(['git', 'for-each-ref', '--format=%(refname:short)', 'refs/remotes/origin/art/'],
                          cwd=ROOT, capture_output=True, text=True).stdout.split()
    order_raw = subprocess.run(['git', 'show', 'origin/main:art-queue/PRIORITY.txt'], cwd=ROOT,
                               capture_output=True, text=True).stdout
    local = ROOT / 'art-queue' / 'PRIORITY.txt'
    if not order_raw and local.exists():
        order_raw = local.read_text()
    order = [l.strip() for l in order_raw.splitlines() if l.strip() and not l.lstrip().startswith('#')]
    rows = []
    for ref in refs:
        files = subprocess.run(['git', 'ls-tree', '--name-only', ref, 'art-queue/'], cwd=ROOT,
                               capture_output=True, text=True).stdout.split()
        for f in files:
            if not f.endswith('.json'):
                continue
            raw = subprocess.run(['git', 'show', f'{ref}:{f}'], cwd=ROOT, capture_output=True, text=True).stdout
            try:
                q = json.loads(raw)
            except json.JSONDecodeError:
                print(f'{ref} {f}: not valid JSON')
                continue
            branch = ref.removeprefix('origin/')
            # A queue file is only that branch's own batch (branches made from main can carry older, finished queues).
            if q.get('batch') and branch != 'art/' + q['batch']:
                continue
            todo = [it['id'] for it in q.get('items', []) if it.get('status', 'pending') == 'pending']
            flagged = [it['id'] for it in q.get('items', []) if it.get('status') == 'needs-review']
            done = sum(1 for it in q.get('items', []) if it.get('status') == 'done')
            rank = order.index(q.get('batch')) if q.get('batch') in order else len(order)
            rows.append((0 if todo else 1, rank, branch, f, todo, done, flagged))
    rows.sort(key=lambda r: (r[0], r[1], r[2]))
    waiting = [r for r in rows if r[4]]
    for _, _, branch, f, todo, done, flagged in rows:
        print(f'{branch}  {f}  pending {len(todo)}, done {done}, needs-review {len(flagged)}')
        if todo:
            print('  to make: ' + ', '.join(todo))
    if waiting:
        print(f'Work on {waiting[0][2]} first. When it has nothing pending, run pending again and go on with the next branch.')
    else:
        print('No pictures waiting.')


def cmd_check(a):
    p, q = load(a.queue)
    errs = problems(q)
    for e in errs:
        print('ERROR', e)
    n = len(q.get('items', []))
    print(f'{p.name}: {n} pictures, ' + ('OK' if not errs else f'{len(errs)} problem(s)'))
    sys.exit(1 if errs else 0)


def cmd_next(a):
    _p, q = load(a.queue)
    if a.id:
        it = item_of(q, a.id)
    else:
        waiting = [i for i in q['items'] if i.get('status', 'pending') == 'pending']
        it = next((i for i in waiting if ready(q, i)), None)
        if not it:
            print('Nothing pending in this queue.' if not waiting else
                  'Pending pictures wait for a reference picture that is not done yet: ' + ', '.join(i['id'] for i in waiting))
            return
    refs = list(q.get('globalReferences', [])) + it.get('references', [])
    o = size_of(q, it)
    print(f'ID: {it["id"]}   ({it.get("attempts", 0)} earlier attempts)')
    print(f'SAVE AS: {it["out"]}  ({o["width"]}x{o["height"]} after finish)')
    print('ATTACH THESE REFERENCE FILES AS INPUT IMAGES:')
    for r in refs:
        print('  ' + str(ROOT / r))
    print('\nPROMPT (one picture only):\n' + full_prompt(q, it))
    print('\nCHECK BEFORE ACCEPTING:')
    for r in rules_for(q, it):
        print('  [ ] ' + r)
    for s in it.get('mustShow', []):
        print('  [ ] shows: ' + s)
    for s in it.get('mustNotShow', []):
        print('  [ ] does NOT show: ' + s)


def cmd_finish(a):
    from PIL import Image
    p, q = load(a.queue)
    it = item_of(q, a.id)
    o = size_of(q, it)
    src = Path(a.image)
    im = Image.open(src).convert('RGB')
    w, h = im.size
    ratio = o['width'] / o['height']
    if w / h > ratio:
        nw = round(h * ratio)
        im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = round(w / ratio)
        im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    dest = ROOT / it['out']
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.resize((o['width'], o['height']), Image.LANCZOS).save(dest, 'WEBP', quality=o.get('quality', 84), method=6)
    it.update({
        'status': 'done',
        'attempts': a.attempts if a.attempts is not None else it.get('attempts', 0) + 1,
        'sourceSize': [w, h],
        'sha256': hashlib.sha256(dest.read_bytes()).hexdigest(),
        'generatedAt': datetime.now(BALI).isoformat(timespec='seconds'),
        'method': 'Codex built-in image generation (ChatGPT plan)',
    })
    if a.note:
        it['notes'] = a.note
    save(p, q)
    print(f'saved {it["out"]} from {w}x{h}; {it["id"]} done')


def cmd_flag(a):
    p, q = load(a.queue)
    it = item_of(q, a.id)
    it['status'] = 'needs-review'
    it['notes'] = a.note
    if a.attempts is not None:
        it['attempts'] = a.attempts
    save(p, q)
    print(f'{it["id"]} needs review: {a.note}')


def cmd_redo(a):
    p, q = load(a.queue)
    it = item_of(q, a.id)
    it['status'] = 'pending'
    it['notes'] = a.note
    it['attempts'] = 0
    save(p, q)
    print(f'{it["id"]} back to pending: {a.note}')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest='cmd', required=True)
    sub.add_parser('pending').set_defaults(fn=cmd_pending)
    s = sub.add_parser('check'); s.add_argument('queue'); s.set_defaults(fn=cmd_check)
    s = sub.add_parser('next'); s.add_argument('queue'); s.add_argument('id', nargs='?'); s.set_defaults(fn=cmd_next)
    s = sub.add_parser('finish'); s.add_argument('queue'); s.add_argument('id'); s.add_argument('image')
    s.add_argument('--attempts', type=int); s.add_argument('--note'); s.set_defaults(fn=cmd_finish)
    s = sub.add_parser('flag'); s.add_argument('queue'); s.add_argument('id'); s.add_argument('--note', required=True)
    s.add_argument('--attempts', type=int); s.set_defaults(fn=cmd_flag)
    s = sub.add_parser('redo'); s.add_argument('queue'); s.add_argument('id'); s.add_argument('--note', required=True)
    s.set_defaults(fn=cmd_redo)
    a = ap.parse_args()
    a.fn(a)


if __name__ == '__main__':
    main()
