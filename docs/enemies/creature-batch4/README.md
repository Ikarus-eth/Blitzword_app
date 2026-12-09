# Creature vote batch 4: 30 creatures × 3 looks (7 December 2026)

Requested by the parent on 7 December 2026: a new vote page with 30 more creatures, three looks each, pictures made by ChatGPT through the art queue (Codex on the ChatGPT plan, no fal.ai cost).

## Why now (and how urgent)

Report captured 7 December 2026, 15:41 Bali time: 87,422 XP, 85 quests done, chapter 12 (`sk-stars`, step 2). All 96 creature families are placed in campaigns; chapters 11–14 reuse earlier creatures. Word fights in story quests have been off since 4 December (last battle record 4 December 22:45 Bali time), so creatures are currently only met in stories, not fought. New creatures are therefore not blocking anything; they are stock for chapter 15 onwards or for when word fights come back.

## Species

Lion, Gorilla, Orangutan, Rhino, Hippo, Giraffe, Crocodile, Komodo Dragon, Meerkat, Kangaroo, Koala, Platypus, Red Panda, Sloth, Tarsier, Toucan, Flamingo, Hummingbird, Penguin, Walrus, Mammoth, Narwhal, Orca, Manta Ray, Seahorse, Jellyfish, Anglerfish, Pterodactyl, Ankylosaurus, T-Rex.

None is among the 96 families in the game or the rejected Stick Insect, Nautilus and Ore Ant. Closest relatives already in the game: Orca (Surf Dolphin), Walrus (Glacier Seal). Several were among the 35 fal.ai concepts of 19 November that were withdrawn before voting for being in the wrong style; they have never been shown in the ChatGPT style.

## Pictures

- Queue: `art-queue/creatures-batch4.json` on branch `art/creatures-batch4`, written by `make-queue.py` in this folder (descriptions per look are there).
- Looks as before: A Storybook (natural painted animal), B Elemental (one glowing power), C Champion (light gear, no weapons).
- Each picture gets one style reference, `art-queue/references/creature-look-{a,b,c}.webp`: the Hyena A/B/C vote pictures with their caption strip cut off. The new pictures have no caption (art-queue rule); the vote page labels the looks.
- Output: 1254 × 1254 WebP q90 in `assets/creature-expansion-batch4-20261207/`.

## After Codex has made the pictures

1. Look at all 90; `redo` any that copy the hyena, show text, cut off the animal or miss the look.
2. Branch `claude/creature-vote-batch4` from main, merge `art/creatures-batch4` into it.
3. Rebuild the vote page with review id `new-creatures-20261207` (the builder must accept the WebP originals and write the method line for this batch), set `KEY` in `assets/new-creatures-vote/review.js` to `blitzword-new-creatures-20261207-v1` and `REVIEW_ID` in `selection.js` to match, so the 29 November votes (already recorded in `docs/enemies/creature-votes/`) do not carry over.
4. Update `tests/new-creatures-vote.test.js` (30 creatures, keys), run `npm ci --ignore-scripts` and `npm test`, PR, deploy with the existing Pages workflow, verify the live page.

Status (9 December 2026): all 90 pictures done by Codex and checked by Claude, none redone. Vote page rebuilt on `claude/creature-vote-batch4` (steps 2–4); deployed and verified live 9 December 2026 (PR #308, merge 56ec4e9, live check run 48399179754, 96 files).
