# Story read-aloud recordings — 13 December 2026

**Deployed 13 December 2026** (PR #316, merge `cd0d187`, Pages run 49076702785; live byte check pending). Build `story-read-aloud-20261213-r1`.

## Why
The parent wants to find out whether automatic speech scoring catches Artus's real reading mistakes before building an app that listens and helps. The first step is recordings of him reading the story text he is already reading, with the exact text next to each recording.

## What it does
- Story reader: "🎤 Read aloud and record" under the page. While on, each page is one clip (MediaRecorder, AAC on iPad). Turning the page saves the clip; the questions, leaving the story, hiding the app or "tap to stop" end it. A page stops itself at 178 s. Tapped words are stored with the clip.
- Clips stay in this browser's IndexedDB (`blitzword_story_readings`, newest 150 kept). The game uploads nothing.
- Reading recordings page (Parents): "Story read-alouds" lists readings, plays and saves each page, and "Check with Azure" assesses them in pieces of consecutive pages (≤170 s, ≤500 words) through the existing token and report endpoints, so results land in the private progress service and the encrypted report like other reading samples.

## Limits
- A whole chapter is not one recording: pieces are joined pages, and each piece is one of the 10 daily Azure checks (Free F0: 5 audio hours a month).
- The narrator's voice for tapped words can be in a clip; those words are noted as help and the piece is marked assisted.
- Same limits as other readings: Azure's word matching and pronunciation flags are automated estimates; listen before trusting them. Rereads are marked.
- Audio lives on the iPad only. On iPadOS, a home-screen web app keeps its own storage, so open the Reading recordings page from the game's Parents screen on the same iPad.
- iOS may route audio differently while the microphone is on; the app asks for `play-and-record` during recording and returns to `playback` after. Not checked on a physical iPad.

## Verification
- `tests/story-recorder.test.js`: piece building (time, words, gaps, skips), storage, pruning, no-microphone behaviour.
- `tests/ui-flow.cjs` group "story read-aloud": button, page text, page turns, taps, stop at the questions.
- `tests/story-read-aloud-browser.cjs` (Chrome with a fake microphone; run with a static server on port 8769 and `PLAYWRIGHT_MODULE`/`CHROME_PATH` set): two real MediaRecorder clips with a tap, stop when the story panel leaves, listing and playback, one joined mocked Azure piece saved and marked, phone width.
- Manual headless check of the game: the button records on a Moon Key story page, a word card keeps recording, stop saves one clip with the tap.
