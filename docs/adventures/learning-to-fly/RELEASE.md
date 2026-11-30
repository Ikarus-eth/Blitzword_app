# Pip Learns to Fly, Flying Pip and sky battles — 30 November 2026

Rules: [product spec](../../BLITZWORD_PRODUCT_SPEC.md#pip-learns-to-fly-flying-pip-in-fights-and-sky-battles--approved-30-november-2026).

## Why now
Artus's report captured 30 November 2026, 00:07 Bali time: 48,431 XP, riding Pip since he read Pip Grows Up on 28 November, in chapter 7 (dw-jungle, 48 quests done). On 27–29 November he earned 2,343, 1,285 and 2,146 XP (leaving out the one-time 1,000 story XP), so 68,500 XP is likely around 9–10 December, early in chapter 9 (an estimate, not a schedule). The parent's choices: a story gate that feels grand; hovering in fights; some sky battles with flying animals; flying pictures in the later stories; he makes the pictures in ChatGPT; mini-games separately.

Pip Grows Up was finished in about four minutes on 28 November (07:39 to 07:43 UTC for parts 1–4), before the minimum page time existed (29 November). That minimum (10–30 s per page) now applies here too.

## Story
Five story-only parts, 1,932 words, 20 questions (why, how, what came first, feelings): The Song in the Wind; The Road to the Sky; The Dragons Above the Clouds; The Sky Jump; Wings of Gold. Source [story-source.js](story-source.js), meanings [glossary-source.js](glossary-source.js) (45 new), stretch lists [stretch-words.json](stretch-words.json), build `node docs/adventures/learning-to-fly/build-campaign.js` → `assets/adventures/pip-flies/campaign.js`.

Word check against the 30 November report plus the chapter 7–10 targets: 86.3% of the 2,425 word tokens (story and questions) are known words or names; 95.2% counting plain endings of known words (wings, dragons, looks). Pip Grows Up on the same check: 92.2% and 95.8%. New words kept on purpose: trust, edge, scale, shadow, far, storm.

## Implementation
- `content.js`: `growths` (Pip Grows Up 44,000 → stage 2; Pip Learns to Fly 68,500 → stage 3, `orAfter: 'ring-memory'`); `flight` (stage, sky-battle families, three sky pictures, flying rider slot).
- `adventure-core.js`: gates generalised (`gate`, `gateAt`, `growthOf`, `stageReady`); a gate whose campaign is not loaded is ignored.
- `game-core.js`: the XP hold, story cap and last-answer top-up use the gate Pip is waiting at; the stage loop waits at every unread gate.
- `adventure-ui.js`, `app.js`: "ready to fly" texts, dynamic hold XP and question count, "Fly with Pip: back to …", chapter 10 locked until Pip flies; hover, sky battles, sky scenery, Flying Pip picture by `src`.
- `adventures.css`: hover, shadow, hovering creature, guardian cloud; reduced motion stops the bobbing.
- `docs/adventures/dark-wizard`: chapter 10 `needsStage: 3`; `hr-door` mid page 2 and `hr-home` now fly; prompts `hr-door-a` and `hr-home-b` show Flying Pip.

## Pictures (parent, ChatGPT)
15 pictures listed in [CHATGPT_PICTURES.md](CHATGPT_PICTURES.md): Flying Pip, the flying rider, three skies, ten story pictures (the cover reuses `fly-wings-a`). [add-pictures.py](add-pictures.py) converts them; the rider is cut out with rembg, then staff tip and mouth are measured and set in `Content.flight.rider`, and `Content.dragonStages[3].src` and evolution frame 3 point to `pip-stage-4.webp`.

## Voice
[make-voice-request.js](make-voice-request.js) → `voice-request.json` (718 free Kokoro clips: 378 words, 320 meanings, 20 questions) for `story-voice.yml`; the manifest is then loaded in `index.html`.

## Status (30 November 2026)
Implemented and tested on branch `claude/pip-learns-to-fly`; **not merged or deployed**, waiting for the pictures. `tests/pip-flies.test.js` passes except "every picture of the chapter is in the game". `tests/pip-flies-browser.cjs` passes in headless Chrome at 1194×834, 820×1180 and 844×390 (gate, parking, reader, evolution, return to the parked quest, a sky battle against the wind fish, a ground fight against the cave troll), with missing pictures. Physical iPad not checked.
