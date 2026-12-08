# Art queue: chapter pictures from the ChatGPT plan, without pasting

Claude writes down which pictures a chapter needs. Codex, signed in with the parent's ChatGPT Plus plan, makes them one at a time with built-in image generation (gpt-image-2, counted against Codex usage, no API key and no fal.ai cost), looks at each result, retries if it does not match, and commits the finished WebP files to GitHub. The parent only starts Codex (or lets a Codex automation start it). No pasting prompts, no downloading, no zips.

This replaces the `CHATGPT_BATCHES*.txt` paste-in-ChatGPT flow used for chapters 7–10.

## Flow

1. **Claude** creates branch `art/<batch>` from current `main`, adds `art-queue/<batch>.json` (format below) and any new reference files the queue needs, runs `python3 scripts/art-queue.py check art-queue/<batch>.json`, and pushes. The branch is made from `main` so it does not touch voice requests or start any workflow.
2. **Codex** (desktop app or CLI, in the local clone of this repository) is told: `Process the BlitzWord art queue.` It follows the Codex steps below. A Codex automation can repeat this every hour so that a run cut short by the usage limit continues later.
3. **Claude** pulls `art/<batch>`, looks at every picture, sets any bad one back with `redo` (Codex makes it again on the next run), then merges `art/<batch>` through a pull request into the branch named in `for` (the chapter's task branch, or `main` when the chapter is already there but unreleased). The art branch is never merged into `main` by itself and never deployed on its own.

## Codex steps

1. `python3 scripts/art-queue.py pending`. If it prints `No pictures waiting.`, stop and say so. Otherwise it names the branch to work on first (priority order from `art-queue/PRIORITY.txt` on main).
2. For the branch it names first: `git switch art/<batch>` (create the tracking branch if needed) and `git pull --ff-only`. Never work on `main`.
3. Take the pending pictures in order, one at a time: `python3 scripts/art-queue.py next art-queue/<batch>.json`. It prints the full prompt, the reference files and the checklist.
4. Generate exactly one image with built-in image generation (`$imagegen`), attaching every listed reference file from the working tree as an input image. Never ask for several pictures in one generation. Never switch to an API key or another paid service; if built-in generation is unavailable or the usage limit is reached, stop after committing what is finished and report that.
5. Open the result and tick the checklist honestly: one single painting (no collage, panels or grid), no text, the named characters present and matching their references, nothing from "does NOT show". If anything fails, generate again with a prompt that names the specific problem. At most 3 attempts per picture per run.
6. Passed: `python3 scripts/art-queue.py finish art-queue/<batch>.json <id> <generated-file> --attempts <n>`. Failed three times: `python3 scripts/art-queue.py flag art-queue/<batch>.json <id> --attempts 3 --note "<what kept going wrong>"`.
7. After every picture: `git add` the WebP and the queue file, commit `Art queue <batch>: <id>`, `git push origin art/<batch>`. Committing each picture keeps the work if the run stops.
8. Keep going without stopping to report or to ask: next picture, and when this branch has nothing pending, run step 1 again and go on with the next branch. Stop only when `pending` prints `No pictures waiting.`, or when image generation or the usage limit stops you.
9. At the end report: done, flagged (with reasons), still pending, and why you stopped (finished, usage limit, or an error with its exact message).

Codex must not edit game code, merge, deploy, or touch other branches during an art-queue run.

### Codex automation (optional)

In the Codex app, Automations → New, project BlitzWord, run in a worktree, every hour, prompt:

> Process the BlitzWord art queue as described in art-queue/README.md: run `python3 scripts/art-queue.py pending`, start with the branch it names first, and keep going picture after picture and branch after branch until no pictures are waiting or the usage limit stops you. If no pictures are waiting, archive with nothing to report.

Project automations need the Codex app open and the computer awake (on a Mac: System Settings → Battery/Energy, prevent automatic sleeping while the display is off, or run `caffeinate -di` in a Terminal while Codex works). A run usually stops early for one of three reasons: the Codex usage limit (ChatGPT Plus has a rolling limit; image generation uses it up fast), the computer sleeping, or the run ending its turn to report. The hourly automation covers all three, because every run starts again from the queue files on GitHub: pictures already pushed are never made twice. Since 8 December 2026 `pending` lists batches in priority order (`art-queue/PRIORITY.txt` on main), so the urgent batch is made first even when a run is cut short.

## Queue file format

```json
{
  "batch": "ch11",
  "for": "claude/chapter-11",
  "output": { "width": 1248, "height": 832, "quality": 84 },
  "style": "Warm painted picture-book style for a 7-year-old, exactly like the finished picture reference.",
  "globalReferences": [
    "docs/adventures/dark-wizard/reference-sheet.png",
    "assets/adventures/dark-wizard/dw-trail-a.webp"
  ],
  "items": [
    {
      "id": "rm-sleep-a",
      "out": "assets/adventures/dark-wizard/rm-sleep-a.webp",
      "references": ["assets/enemies/approved-20261129/dugong.png"],
      "prompt": "Night in Oren's tower. Old Oren sits by the window under a blanket, grey and tired. Artus and Pip stand by him, worried. …",
      "mustShow": ["old Oren in a chair under a blanket", "Artus", "Pip", "small open black box with a black ring"],
      "mustNotShow": ["Max", "Jet"],
      "status": "pending",
      "attempts": 0,
      "notes": ""
    }
  ]
}
```

- `for` is the chapter branch the pictures will be merged into (information for Claude).
- `output` is the final size (an item may override it with its own `output`, for example a square portrait); `finish` crops the generated picture to that ratio from the centre and saves WebP.
- `globalReferences` are attached to every picture; `references` only to that picture. A reference may be another item's `out` (for example a new character drawn first); `next` then holds the later picture back until that one is done. Paths are repository files, so Codex attaches the actual image files rather than links.
- Each `prompt` describes one scene. Name who appears; the script adds the style, the "do not show" list and the single-picture/no-text rules.
- `status` is `pending`, `done` or `needs-review`. `finish` also records `sha256`, `sourceSize`, `generatedAt` (Bali time) and `method`.
- To ask for a picture again: `python3 scripts/art-queue.py redo art-queue/<batch>.json <id> --note "Pip must be flying, wings open"`; the note is added to the prompt.
