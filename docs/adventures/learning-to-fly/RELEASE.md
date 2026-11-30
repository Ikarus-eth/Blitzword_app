# Pip Learns to Fly, Flying Pip and sky battles — 30 November 2026

Rules: [product spec](../../BLITZWORD_PRODUCT_SPEC.md#pip-learns-to-fly-flying-pip-in-fights-and-sky-battles--approved-30-november-2026).

## Why now
Artus's report captured 30 November 2026, 00:07 Bali time: 48,431 XP, riding Pip since he read Pip Grows Up on 28 November, in chapter 7 (dw-jungle, 48 quests done). First built with a hold at 68,500 XP; the same morning the parent changed the rule: Pip flies only after chapter 9, independent of XP. Chapter 9 is unreleased (waiting for its pictures), so this chapter ships with or after it. The parent's choices: a story gate that feels grand; hovering in fights; some sky battles with flying animals; flying pictures in the later stories; he makes the pictures in ChatGPT; mini-games separately.

Pip Grows Up was finished in about four minutes on 28 November (07:39 to 07:43 UTC for parts 1–4), before the minimum page time existed (29 November). That minimum (10–30 s per page) now applies here too.

## Story
It opens right after chapter 9, which ends with Max taking Oren to the old school across the sea; the story starts there (they cannot cross the sea) and ends flying home to get Oren. Chapter 10's first line now reads "When Artus and Pip came home, Artus told Grandma and Jet everything."

Five story-only parts, 1,973 words, 20 questions (why, how, what came first, feelings), 46 new meanings: The Song in the Wind; The Road to the Sky; The Dragons Above the Clouds; The Sky Jump; Wings of Gold. Source [story-source.js](story-source.js), meanings [glossary-source.js](glossary-source.js) , stretch lists [stretch-words.json](stretch-words.json), build `node docs/adventures/learning-to-fly/build-campaign.js` → `assets/adventures/pip-flies/campaign.js`.

Word check against the 30 November report plus the chapter 7–10 targets: 86.7% of the 2,467 word tokens (story and questions) are known words or names; 95.2% counting plain endings of known words (wings, dragons, looks). Pip Grows Up on the same check: 92.2% and 95.8%. New words kept on purpose: trust, edge, scale, shadow, far, storm.

## Implementation
- `content.js`: `growths` (Pip Grows Up: hold 44,000 → stage 2; Pip Learns to Fly: no hold, `after: 'ring-memory'` → stage 3); `flight` (stage, sky-battle families, three sky pictures, flying rider slot).
- `adventure-core.js`: gates generalised (`gate`, `gateAt`, `growthOf`, `stageReady`); a gate whose campaign is not loaded is ignored.
- `game-core.js`: the XP hold, story cap and last-answer top-up use the gate Pip is waiting at (no hold when the gate has none); the stage loop waits at every unread gate; `dragonProgress().storyWait` explains a wait in the growth panel.
- `adventure-ui.js`, `app.js`: "ready to fly" texts, dynamic hold XP and question count, "Fly with Pip: back to …", chapter 10 locked until Pip flies; hover, sky battles, sky scenery, Flying Pip picture by `src`.
- `adventures.css`: hover, shadow, hovering creature, guardian cloud; reduced motion stops the bobbing.
- `docs/adventures/dark-wizard`: chapter 10 `needsStage: 3`; `BLITZ_OUT`/`BLITZ_CHAPTERS` build a trial copy for tests; `hr-door` mid page 2 and `hr-home` now fly; prompts `hr-door-a` and `hr-home-b` show Flying Pip.

## Pictures (parent, ChatGPT)
15 pictures listed in [CHATGPT_PICTURES.md](CHATGPT_PICTURES.md): Flying Pip, the flying rider, three skies, ten story pictures (the cover reuses `fly-wings-a`). [add-pictures.py](add-pictures.py) converts them; the rider is cut out with rembg, then staff tip and mouth are measured and set in `Content.flight.rider`, and `Content.dragonStages[3].src` and evolution frame 3 point to `pip-stage-4.webp`.

## Voice
[make-voice-request.js](make-voice-request.js) → `voice-request.json` (718 free Kokoro clips: 378 words, 320 meanings, 20 questions) for `story-voice.yml`; the manifest is then loaded in `index.html`.

## Status (30 November 2026)
Implemented and tested on branch `claude/pip-learns-to-fly` (draft PR #277); **not merged or deployed**: it waits for its 15 pictures and ships with or after chapter 9. `tests/pip-flies.test.js` passes except "every picture of the chapter is in the game"; `tests/pip-flies-after-ch9.test.js` loads a trial chapter 7–10 build and the 29 November roster and checks the chapter-9 rule at 61,000, 76,000 and 82,000 XP. `tests/pip-flies-browser.cjs` (same trial, served by route) passes in headless Chrome at 1194×834, 820×1180 and 844×390: growth panel wait at 78,000 XP, banner, reader, evolution, a sky battle against the wind fish and a ground fight against the cave troll, with missing pictures. Physical iPad not checked.
