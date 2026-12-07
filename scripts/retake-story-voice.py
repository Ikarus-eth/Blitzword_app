#!/usr/bin/env python3
"""Retake story word clips that the listening checks could not hear (7 December 2026).

Many retakes had a short extra sound in front of the word (Whisper heard "It's rib." for "trip", "Vox." for
"fox"). This pass tries a few readings of each such word (plain, with "!", capitalised, a little slower), and
keeps the first one that Whisper medium.en hears as exactly that word, alone. A word no reading fixes keeps its
clip and is listed for a human listen. Numbers, plurals and possessives that were heard correctly are not retaken.
Free: Kokoro and Whisper run on the GitHub runner. Writes voice-retake-report.json next to the request.
Usage (GitHub Actions only): python3 scripts/retake-story-voice.py docs/adventures/<story>/voice-request.json
"""
import hashlib, json, re, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
import soundfile as sf
from kokoro import KPipeline
from faster_whisper import WhisperModel
sys.path.insert(0, str(Path(__file__).parent))
from voice_words import heard_alone, same

req_path = Path(sys.argv[1])
req = json.loads(req_path.read_text())
VOICE, OUT = req['voice'], Path(req['output'])
man_path = OUT / 'manifest.js'
src = man_path.read_text()
start = src.index('const voice=') + len('const voice=')
manifest = json.loads(src[start:src.index(';\nif(typeof module')])
clips = manifest['clips']
asr = {r['id']: r for r in json.loads((req_path.parent / 'voice-asr-report.json').read_text())['words']}
listen = json.loads((req_path.parent / 'voice-listen-report.json').read_text())

# Only clips both checks missed, and of those only the ones not explained by numbers, plurals or possessives.
todo = []
for r in listen['retake']:
    single = asr.get(r['id'], {}).get('heard', '')
    group_tokens = [t for t in re.split(r"[\s,.!?;:]+", r.get('heard_in_group', '')) if t]
    if heard_alone(r['word'], single) or any(same(r['word'], t) for t in group_tokens):
        continue
    todo.append(r)
print('to retake:', ', '.join(r['word'] for r in todo) or 'none')

pipe = KPipeline(lang_code='b' if VOICE.startswith('b') else 'a', repo_id='hexgrad/Kokoro-82M')
model = WhisperModel('medium.en', device='cpu', compute_type='int8')


def synth(text, speed):
    parts = []
    for r in pipe(text, voice=VOICE, speed=speed):
        a = getattr(r, 'audio', None)
        if a is None and isinstance(r, (tuple, list)):
            a = r[2]
        if a is not None:
            parts.append(a.detach().cpu().numpy() if hasattr(a, 'detach') else np.asarray(a))
    return np.concatenate(parts)


def to_mp3(audio, dest):
    # Same processing as record-story-voice.py, so retaken clips sound like the others.
    with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
        sf.write(tmp.name, audio, 24000)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp.name, '-ac', '1',
                        '-af', 'silenceremove=start_periods=1:start_threshold=-60dB,areverse,'
                               'silenceremove=start_periods=1:start_threshold=-60dB,areverse,apad=pad_dur=0.15,adelay=120',
                        '-b:a', '64k', str(dest)], check=True)


def synth_in_carrier(carrier, word, speed):
    # 7 December 2026: some words keep an extra sound in front when read alone ("Is that" for "set", "Vox" for
    # "fox"), whatever the reading. Inside a short phrase the word starts cleanly, so the phrase is read and the
    # word is cut out at Kokoro's own word timing.
    for r in pipe(carrier + word + '.', voice=VOICE, speed=speed):
        audio = getattr(r, 'audio', None)
        tokens = getattr(r, 'tokens', None)
        if audio is None or not tokens:
            return None
        audio = audio.detach().cpu().numpy() if hasattr(audio, 'detach') else np.asarray(audio)
        target = re.sub(r'[^a-z]', '', word.lower())
        hits = [t for t in tokens if re.sub(r'[^a-z]', '', (t.text or '').lower()) == target and t.start_ts is not None]
        if not hits:
            return None
        t = hits[-1]
        start = max(0, int((t.start_ts - 0.02) * 24000))
        end = len(audio) if t.end_ts is None else min(len(audio), int((t.end_ts + 0.12) * 24000))
        return audio[start:end]
    return None


def hear(path):
    segs, _ = model.transcribe(str(path), language='en', beam_size=5, condition_on_previous_text=False, without_timestamps=True)
    return ' '.join(s.text for s in segs).strip()


rows = []
for r in todo:
    cid, word = r['id'], r['word']
    clip = clips[cid]
    old = Path(clip['file'])
    tries = []
    ok = None
    variants = [(word + '.', 0.9), (word + '!', 0.9), (word[:1].upper() + word[1:] + '.', 0.9),
                (word + '.', 0.8), (word + '!', 0.8), (word[:1].upper() + word[1:] + '!', 0.8)]
    with tempfile.TemporaryDirectory() as tmp:
        cur = hear(old)
        tries.append({'say': 'current clip', 'heard': cur})
        if heard_alone(word, cur):
            ok = 'current clip'
        carriers = [(c, sp) for c in ('The word is ', 'Now, ', 'And then, ') for sp in (0.9, 0.8)]
        tries_list = [] if ok else [(sp, sd, None) for sp, sd in variants] + [(word + ' (from "' + c.strip() + ' ' + word + '")', sd, c) for c, sd in carriers]
        for spoken, speed, carrier in tries_list:
            dest = Path(tmp) / 'try.mp3'
            audio = synth_in_carrier(carrier, word, speed) if carrier else synth(spoken, speed)
            if audio is None or len(audio) < 2400:
                tries.append({'say': spoken, 'speed': speed, 'heard': '(no word timing)'})
                continue
            to_mp3(audio, dest)
            heard = hear(dest)
            tries.append({'say': spoken, 'speed': speed, 'heard': heard})
            if heard_alone(word, heard):
                slug = re.sub(r'[^a-z0-9]+', '-', cid.split(':', 2)[2].lower()).strip('-')[:40]
                tag = hashlib.sha256((VOICE + '|' + spoken + '|' + str(speed)).encode()).hexdigest()[:8]
                final = OUT / f'{slug}-{tag}.mp3'
                final.write_bytes(dest.read_bytes())
                if old.exists() and old.resolve() != final.resolve():
                    old.unlink()
                clip['file'] = str(final)
                clip['sha256'] = hashlib.sha256(final.read_bytes()).hexdigest()
                clip['retake'] = {'say': spoken, 'speed': speed}
                ok = spoken
                break
    rows.append({'id': cid, 'word': word, 'fixed': ok is not None, 'kept': ok, 'tries': tries})
    print(f"{word}: {'fixed with ' + repr(ok) if ok else 'not fixed, listen by ear'}", flush=True)

manifest['version'] = req['version'] + '-retake'
man_path.write_text(
    '(function(root){const voice=' + json.dumps(manifest, indent=1, ensure_ascii=False) + ';\n'
    'if(typeof module===\'object\'&&module.exports)module.exports=voice;else{root.BlitzStoryVoice=root.BlitzStoryVoice||{clips:{}};Object.assign(root.BlitzStoryVoice.clips,voice.clips);}\n'
    '})(typeof globalThis!==\'undefined\'?globalThis:this);\n')
report = {'model': 'whisper medium.en', 'retaken': len(rows), 'fixed': sum(r['fixed'] for r in rows),
          'listen_by_ear': [r['word'] for r in rows if not r['fixed']], 'words': rows}
(req_path.parent / 'voice-retake-report.json').write_text(json.dumps(report, indent=1, ensure_ascii=False))
print(f"fixed {report['fixed']} of {len(rows)}; listen by ear: {', '.join(report['listen_by_ear']) or 'none'}")
