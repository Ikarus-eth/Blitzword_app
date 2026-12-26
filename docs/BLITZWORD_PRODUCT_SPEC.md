## Chapters 19–22: characters with flaws, and what courage is for — requested 26 December 2026

The parent asked for four more chapters that are engaging, exciting and fun, go deeper into the characters (flaws and good characteristics for all of them) and show that courage is tough but in the end good for oneself. He approved the fear-fair arc and that the hero himself makes the worst mistake.

- Courage is never "having no fear". A character is brave only when he is afraid and does it anyway; people without fear are shown as careless.
- The reward of courage belongs to the brave person: he sleeps, feels lighter, is known by his friends, or finds that the bad moment is short. It is not a prize from outside, and not every wrong is forgiven at once (Dex's grandmother does not forgive Max; Button comes back step by step).
- Everybody has one flaw and one strength; the story shows both in what they do and never explains the moral in a lecture.

## No word explanations inside stories; tappable titles — requested 13 December 2026

The parent read a chapter 14 story with Artus and found the lines that explain a word (“A shoe is what you wear on your foot.”, “A train is a lot of long cars…”) beside the point: Artus knows what these words mean; what he practises is reading them. Whether he understands the words and the text is checked by the questions. This replaces the 5 December rule that about two in five new words are explained in the sentence itself, and the 5 December wish that new words be “explained, not overdone”.

- **Stories never stop to define a word.** No “X is …”, “To X is to …”, “X means …” lines, in narration or in a character’s mouth. A new word is met in a sentence where the story makes it clear; the gold word card (tap) still shows its meaning. The space goes to the story: what characters do, feel and say, jokes, tension.
- **New creatures are shown, not defined**: how the animal looks and acts in the scene, from the characters’ point of view.
- **Word-check questions ask about the word in the story** (“Why could Jet not go down the slide?”), never for a dictionary definition (“What is a slide?”).
- Applied to everything Artus had not read on 13 December 2026 (report 15:24 Bali time, in tm-clue story 2 on page 2): chapter 14 from that story’s page 3, Jet Grows Up, and chapters 15–16 (unreleased). Stories he has read are unchanged.
- **Titles are tappable**: the story title on every page, the story-quest heading and intro, and the question heading are split into word buttons like the story text (`tappableText` with a `span` inside the `h1`), so he can hear any word he cannot read. Taps are recorded like other story taps.

## Story read-aloud recordings — requested 13 December 2026

- **In the story reader** every story page (first reads and rereads, not look-backs or questions) shows "🎤 Read aloud and record". Tapping it asks for the microphone once and records the story he is reading, **one clip per page**: turning the page saves that page's clip with the exact page text and starts the next. "● Recording · tap to stop" ends it; it also ends at the questions, when he leaves the story, when the app is hidden, and a page stops itself after 178 seconds. Clips under 1.5 seconds are dropped.
- **Words he taps** while a page records are kept with that clip and count as help (the narrator's voice can be in the recording).
- **Kept only on this device** (IndexedDB `blitzword_story_readings`, newest 150 clips; checked clips are removed first). Nothing is uploaded from the game, no XP or gate depends on it, and it is not in the game save or backup.
- **Parents → Reading recordings → Story read-alouds** lists each reading with date, pages and time; every page can be played and saved as a file. "Check with Azure" joins consecutive pages (0.4 s silence between them) into pieces of at most 170 seconds and 500 words (one page alone up to 179 s), and assesses and saves each piece as an ordinary reading sample: title "<story> · pages a–b", the joined page texts as passage, assisted when he tapped words, reread for replays. Each piece is one of the service's 10 daily checks. A result that could not be saved is kept and retried without another Azure check. Deleting removes the clips from the device only.

## Jet grows by XP; Jet Grows Up — requested 5 and 7 December 2026

- **Jet's XP** is every XP Artus earns from 5 December 2026 (`rewards.xpDays`, device-local dates), so nothing earned before the build is lost. Nothing new is saved for it except `rewards.jetBonus`, a top-up his story can give. Forms (`Content.jet`): Little Jet 0, Big Jet 15,000, Ride on Jet 45,000, Flying Jet 70,000. Big Jet needs no story (chapter 13 part 1 tells how Jet grew; parent's decision of 7 December). Ride on Jet needs its own story (Jet Grows Up); Flying Jet comes with the last right answer of chapter 22, whose last quest tells how he grows (26 December 2026). A form whose story is not read, or not in the build, stays out of reach (Jet's XP stops one short of it), and the story tops Jet up if he has less.
- **Jet Grows Up** (`jet-grows`, five story-only parts, 1,626 words, 20 questions, 10 new words shown as dotted stretch words with meanings): set after chapter 16¾. Pip is away teaching the 99 babies; Jet cannot carry Artus far; Grandma's old saddle (a girl called Bramble rode on Grandma when she was a young dragon) and her rule "a dragon grows when somebody needs him"; Sunny is lost in the hills in the rain; Jet carries Artus over the wild river to her and grows on the way; the old saddle fits. The order is fixed and does not depend on XP (parent, 22 December 2026): chapter 16¾, then Jet Grows Up (tab 16⅞), then chapter 17. It opens when 16¾ is finished and quests pause until it is read; its last right answer takes Jet to at least 45,000 and Ride on Jet. Finish buttons lead straight to the next story. Pip's XP is never held or topped up for Jet's story.
- **Jet is the companion in the camp**: the camp button shows Jet's picture, form and XP; the growth panel shows Jet on top and Pip below. Fights and guardians still show Pip (word fights are off).
- Pictures through the art queue (`art/jet-grows`: Ride on Jet `jet-stage-2` and 10 story pictures). The story is loaded in `index.html` only once they are merged.

## Harder, fair story questions — requested 7 December 2026

The parent saw 34 of 35 story questions right first try (report of 7 December, 15:39 Bali time, after the reading safeguards) and asked for more challenging questions that improve comprehension without tricking him. From chapter 13 on (all 98 chapter 13–14 questions rewritten before he reached them), and for every new chapter:

- Ask about understanding, not matching: why something happened, how you can tell, what a word means in this place, what a character means by what they say, what comes next, or which detail answers the question. Avoid questions whose answer is a sentence copied from the page.
- The other answers come from the story itself: things that really happen or are said, but do not answer the question (for "Why did the kitchen smell like cake?": "Grandma put a cake on the table", "Sunny ate a biscuit"). No silly answers that can be ruled out without reading.
- Fair: exactly one answer is supported by the text, on the page the look-back goes to; no "which is NOT", no double negatives, no answer that depends on a later chapter. Word checks use the new word in its situation rather than repeating its definition.
- Question words stay within words Artus has met, names, the quest's targets and earlier story text (checked against the latest report); prompts at most about 80 characters, answers about 70.

## A replay never hides the next chapter; Pip story tabs — requested 5 December 2026

- A replay of a finished quest can be left in any phase, a word fight included (replaces the 1 November rule that a replay holds during a live fight); its fight is dropped and its treasure stays earned.
- When the quest in progress is a replay of a finished quest and a new quest is open, the hub's main button continues the story with the next new quest; "Keep playing again" stays available as a text button.
- The Pip stories appear among the chapter tabs where they happened: Pip Grows Up after chapter 6 as "6¾", Pip Learns to Fly after chapter 9 as "9¾". Chapters keep their numbers 1–12.

## Story word taps; chapters 11–12; Jet grows by XP — requested 5 December 2026

The parent wants to see, now that word fights are off, whether Artus understands the new words he meets in the stories, skips them, or taps them to learn them; to fit the next chapters to his current level; and (changed the same day) for Jet to earn his own XP and grow like Pip did.

- **Tapped words per reading**: each first-read entry in `storyReadings` now also keeps `tapped` (word → sound taps during the read), `meanings` (word → "What does it mean?" presses) and `newWords`: for every gold new word (`kind: 'new'`, the quest's targets when fights are off) and every dotted stretch word (`kind: 'stretch'`) in that story, how often it appears (`times`), the page of its first appearance (`page`), and how often he tapped it (`tapped`) or asked for its meaning (`meaning`). A gold word's card already shows its meaning, so a tap on it counts as reading the meaning. When the questions are done, `answerTaps` adds the words tapped while answering. Taps are listening support, not a test: a gold word with no tap was either known from the sentence or skipped, and the question below tells which.
- **Word-check questions**: from chapter 11 on, every story has at least one question that checks a new word in its sentence; the question carries the word (`question.word`, listed in docs/adventures/dark-wizard/word-checks.js). Its first-try result in `storyQuestions` is the comprehension evidence for that word.
- **Chapters 11 and 12** (Little Jet, The Storm King) are written for the report of 5 December 2026 (06:21 UTC): 14 quests, 9,258 words, 112 new targets (8 per quest) chosen from curriculum words he had never met; each new word appears at least twice in its quest; about two in five are explained in the sentence itself ("A barn is a big farm house…"), the rest are clear from context and from the gold word card. Stretch words: words not in that report and not yet taught, plus listed story words; at most 5 types per 100 words. Released 5 December 2026 with 28 Codex pictures from the art queue; both need Flying Pip (`needsStage: 3`).
- **Jet grows by XP (built 7 December 2026, see below)**: Jet is the companion from now on (growth panel, guardian); Pip stays in the stories as Flying Pip. Jet's XP is every XP Artus earns from 5 December 2026 (the daily XP record `rewards.xpDays`, device-local dates, so nothing earned before the build is lost). Stages like Pip's: Little Jet 0, Big Jet 15,000, Ride on Jet 45,000, Flying Jet 70,000. Each growth opens a short Jet story first (like Pip Grows Up). The Big Jet story opens at 14,000 Jet XP or when chapter 12 is finished, whichever comes first; if he has less than 15,000 then, its last right answer tops Jet up to 15,000 (as with Flying Pip). Chapters after it show Big Jet. Needs Jet's game pictures (jet-stage-0 first).

## Story quests without word fights; tappable answers; harder questions — requested 4 December 2026

The parent reported that Artus would like to try story quests with no word fights for a while, with the new words introduced inside the story, and that he is open to harder comprehension questions, provided he can tap the words in the answers, because some answer words are hard to read or understand.

- **Parents → Activities & settings → Word fights in story quests**, off by default (`settings.storyFights`). Switching it never changes saves or rewards. It applies to the fight-and-story campaigns (Thunder Mountain, Moon Key, Wizard's Tower, chapters 7–10); story-only chapters (Pip Grows Up, Pip Learns to Fly) and the older campaigns are unchanged.
- **Off**: a story quest is its two stories (tracker: Story, Story). The intro lists the quest's eight new words in gold and says there are no fights; intro texts drop their sentences about fights. A fight that is already running when fights are switched off is finished; after it, or after a lost fight, the next story follows (no retry). After the last answer the quest's creatures are marked as met in the Creature Book. Story XP is unchanged (100 per first read, 50 per first right answer, boosted as before); the fight XP is simply not earned.
- **New words inside the story**: the quest's target words have a gold glow in the text, questions and answers. Tapping one says it and opens its card titled "New word: …" with the meaning already shown (and a button to hear the meaning). Dotted stretch words stay as before.
- **On**: the 4 November order (fight, fight, story, fight, fight, story) as before.
- **Answers**: every word in a story answer is a button that says the word and opens the usual word card (sound, syllables, meaning); it does not choose the answer. A round button at the left of each answer, or the empty part of the row, chooses it. This applies to every story reader, fights or not. Answer words get recorded Kokoro clips where the stories still unread need them (otherwise device speech).
- **Harder questions** for the stories Artus had not read on 4 December 2026 (he was in the third fight of the chapter 9 finale): the chapter 9 finale end story now has four questions; Pip Learns to Fly keeps four per part (1,500 XP in all) but all 20 are rewritten; chapter 10 has three per mid story and four per end story (35). The new questions ask why, what someone means, what will happen, and what the reader can work out, with wrong answers taken from the same story. A short list of extra words is allowed in questions (`questionWords` in the Dark Wizard story source) because every answer word can be tapped.
- Without fights there is no word-recognition practice and no spaced review in battles; the story taps are the only word evidence. Switch fights back on to resume them.

## Story reading speed — requested 3 December 2026

The parent wants to see whether Artus's story reading speed grows over time. When the child finishes the first read of a story (presses I read it!), the quest record keeps one reading entry in `storyReadings` (the last 20 per quest): part (mid or end), title, start and finish time, words, active milliseconds, words per minute, word taps, whether it was a replay, and per page the words, active time and Next-button wait. Active time is the time a page was open during the first read, including going back to an earlier page, without the 3 s-per-word play-time cap. Word pop-ups, time with the app hidden and any gap over 3 minutes are left out, as for play time; questions and look-back pages are not reading time. `complete` is false when a page's time is below 90% of its Next wait, which means a gap was dropped; `floor` counts pages left within 15% of the wait, where the wait may have limited the speed (the wait allows at most about 120 words a minute). The entries travel in the existing progress report; nothing changes on screen and no XP or play time changes. Silent reading speed is not oral reading speed and does not show that every word was read.

## Minimum reading time per story page — requested 29 November 2026

The parent saw Artus press Next page twice and skip a page. In every story reader (story quests, Pip Grows Up and later campaigns), the forward button on a page the child has not yet passed (Next page →, or I read it! on the last page) stays disabled for half a second per word on that page, at least 10 and at most 30 seconds (current pages: about 14–30 s, most 25–30 s). A green fill grows across the button while it waits. Pages already read, going back and look-back pages after a wrong answer are not held. Tapping words does not restart the wait; reopening the app restarts it for the newest page. The value can be changed in `adventure-core.js` (`STORY_PAGE_MIN_MS_PER_WORD`, `STORY_PAGE_MIN_MS`, `STORY_PAGE_MAX_WAIT_MS`).

## Pip Learns to Fly, Flying Pip in fights and sky battles — approved 30 November 2026

The user asked for the flying evolution to come with a story chapter that is "sophisticated and grand", for Pip to hover in fights, for some sky battles with flying animals, for flying pictures in the later stories, and makes all pictures himself in ChatGPT. Mini-games stay separate.

- A second story gate, **Pip Learns to Fly** (campaign `pip-flies`). Changed by the parent the same day: it is **independent of XP**. It opens only when chapter 9 (Pip and the Boy in the Ring) is finished; there is no XP hold, so Pip's XP keeps growing past 70,000 while he stays at Ride on Pip, and the growth panel says "Pip will learn to fly after chapter 9". Once it is open, new quests pause until it is read (as for Pip Grows Up); banner and gate texts say "Chapter 9 is done! Pip is ready to fly".
- **Chapter 10 shows Pip flying and opens only after Flying Pip** (`needsStage: 3`).
- Five story-only parts (1,973 words, 4 questions each): the wind sings a song only Pip hears; a great red dragon crosses the moon and drops a scale the red of Pip's egg; the journey to the tallest mountain and the ice bridge; the Sky Gate that opens for two who trust each other; Rubi, queen of the sky dragons, is Pip's mother (a storm took the egg); Pip chooses Artus; the Sky Jump (fighting the wind fails, trusting it works); the first flight over every earlier adventure; the dragons' ring of fire; gold wing edges; "two homes". It starts where chapter 9 ends (Max has taken Oren across the sea, so Pip must learn to fly) and ends flying home to get Oren; chapter 10 begins when they come home.
- Story XP is not boosted: 100 per part and 50 per first right answer, 1,500 in all, added on top of whatever Pip has. The last right answer makes Pip fly; if he has less than 70,000 XP then, it tops him up to 70,000 so the growth panel stays consistent. The evolution lines stay "My wings are big. I can help you." (recorded clip).
- Stretch words (dotted, tap to hear) are the words not in Artus's report of 30 November 2026 or the chapter 7–10 targets, excluding plain endings of known words; at most 7 types per 100 words.
- **Flying Pip in fights**: from stage 3 the rider hovers in every fight, about 46 px above the ground (less on small screens) with a slow bob and a soft shadow. From then the fights use the flying rider painting (wings spread, gold edges).
- **Sky battles**: a quest fight against a flying creature (21 families: moths, owls, bats, griffin, falcon, kingfisher, firefly, heron, crane, raven, wasp, phoenix, pelican, wind fish, wisp, and from chapters 9–10 woodpecker, puffin, cockatoo, cicada, swan) is a sky battle once Pip flies: one of three sky pictures (morning, sunset, storm) instead of the place, "Sky fight", "… is up in the sky. Fly, Pip!", the creature hovers, a guardian stands on a little cloud, no ground shadow. Ordinary fights are unchanged apart from the hover.
- Story: [docs/adventures/learning-to-fly](adventures/learning-to-fly/). Release record: [RELEASE.md](adventures/learning-to-fly/RELEASE.md).

## Painted fire for Pip — 12 November 2026

The user found the drawn fire silly and asked for it to be made with fal.ai. Pip's fire breath is now three painted flame frames and a painted burst (fal.ai nano-banana edit, 4 images, about $0.16), made transparent and stored in `assets/battle-fire/`. The flame grows from Pip's mouth with a soft tip, flickers between the three paintings, and bursts on the enemy. Its thickness is capped so it fits short phone screens. The same painted fire is used when Pip stands beside Artus (Big Pip, every second right answer and the winning hit) and while Artus rides him. The lightning stays as before. With two shields, a second friend of the same kind as the enemy being fought is swapped for another friend on screen.

## One guardian at a time, creature facing and the riding attack — approved 12 November 2026

The user asked for only one guardian in fights, for creatures to face the right way, and for the riding attack to look great. This supersedes the 4 November rule that a second shield stays with the same friend as ×2, and the 11 October layout that showed the quest companion and the shield friend together.

- **One guardian on screen**: always the one who blocks the next hit. With two shields, the second shield's friend has replaced the first; the next hit is blocked by the second friend, who then goes home, and the first friend comes back. With one shield, the first shield friend guards. With no shield, the quest companion guards (once per quest, as before).
- **Order of protection**: shields now block before the companion. Previously the companion's once-per-quest block came first, which meant the friend on screen was not always the one who blocked.
- **The second friend** is a different creature from the first friend, the quest companion and the creature being fought, when the child has met one. The ×2 badge on the friend is gone; the shield icon by the hearts still shows ×2. Old saves holding two shields get a second friend when they load.
- **Facing**: 34 creature paintings face right in their art (listed in `content.js`, `artFacing`). Every enemy now faces left towards the hero, and every guardian faces right towards the enemy, before and after riding.
- **Riding attack**: drawn by `rider-fx.js` on one canvas in about 1.1 seconds. The staff charges, a forked flickering lightning bolt hits the enemy, Pip breathes a stream of fire from his mouth onto it, and a ring with sparks and embers bursts on the hit. A blaze (three right in a row, or the winning hit) is a wider, longer flame with a bigger burst and a small screen shake. Reduced motion keeps only the staff glow and the hit.
- **While riding**, the one guardian walks beside Pip's front legs, below the spell and the fire.

## Story quests: Pip and the Wizard's Tower — approved 14 November 2026

The parent saw that Artus was nearly through the Moon Key (seven of eight quests done on 14 November 2026) and asked for another big chapter like it, with a wise old wizard and a big friendly giant in the story, and pictures from fal.ai for at most $2.

- Sixth campaign, after the Moon Key and before the Pip Grows Up tab: eight story quests in the Moon Key order (fight, fight, mid story, fight, fight, end story; 10/11/12/14 health; no clues). Story: Gus, a shy giant farmer, brings a letter from Oren, a very old and slightly silly wizard. The Star Stone on top of Oren's tower gives light and magic to the land and needs a new spell every hundred years, but Oren can no longer read the small letters. Artus calms the flying books by reading to them, finds two lost pages (one in the snow, one in the roots of an old talking tree), and reads the four-word spell, sounding out the long word letter by letter. Oren gives him a gold star.
- Oren and Gus are original characters. They are not the characters from any book or film and carry none of their names, places or signature looks (no half-moon glasses, no school of magic, no black-bearded groundskeeper in a long coat).
- Length: 3,575 words in 16 stories (mid stories 4 pages and 164–215 words, end stories 5 pages and 226–293 words); two questions per mid story, three per end story, 40 in all.
- Each quest pre-teaches eight new curriculum words (64 in all, none taught in earlier campaigns). Checked against Artus's progress of 14 November 2026 07:40 Bali time (414 secured or kept words, 23 learning): 86.2% of the text is known, 91.8% with names; the rest are pre-taught targets, four story words outside the curriculum (tower, beard, boom, hello) and seven tappable curriculum words used 17 times (stairs, eyes, face, years, slowly, sound, head).
- Every word is tappable with a meaning; each word form, meaning and question has a Kokoro af_heart clip recorded free on the GitHub runner.
- Pictures: to stay inside the $2 budget there is one fal.ai painting for every two story pages (four per quest) plus a cover. New teaching pictures for the targets giant, pocket, hat and page; letter and word have none, because their pictures would need printed letters.
- Sources, prompts and the shipped-art record: [docs/adventures/wizard-tower](adventures/wizard-tower/). Release record: [RELEASE.md](adventures/wizard-tower/RELEASE.md).

## Pip Grows Up and riding Pip — approved 12 November 2026

The user asked for Pip's next evolution to come with a story chapter, and for Artus to ride Pip from then on. Choices made by the user: riding at 45,000 XP and flying at 70,000 XP; quests locked and Pip's XP held until the story is read; four parts of about 1,000 words; a team attack in fights.

- At **44,000 XP**, while Pip is below the riding stage and the story is unread, every ordinary XP award stops at 44,000 (parent XP included) and no new quest can start. The camp shows a glowing-Pip banner and a sixth campaign tab, **Pip Grows Up**, which opens by XP rather than by finishing Moon Key and never blocks later campaigns.
- A quest that is already open can be continued. If it is between fights (intro, story or retry), its next fight shows "Pip is glowing!" instead, and starting the story **parks** the quest; after the story, the parked quest is resumed before any other quest. A running fight is finished first.
- The chapter is four story-only parts (no fights, no hearts): read every page, then three questions; a wrong answer sends the child back to the page, as in story quests. Every word is tappable, with meanings for new words.
- Story XP is not boosted: 100 for reading each part and 50 per first right answer, 1,000 in all from 44,000. Until the last answer, story XP stops at 44,999; the **last right answer** of part 4 takes Pip to at least 45,000 XP and he grows at once ("Watch Pip grow" opens the evolution scene; its lines are "Hop on my back. We can go far.").
- Stages are now Small Pip 0, Big Pip 15,000, **Ride on Pip 45,000** (the saddled art), **Flying Pip 70,000** (until its own art exists it shows the saddled picture; the evolution lines reuse "My wings are big. I can help you."). Saves already past 45,000 at the old Bigger Pip stage are not held or sent back. The Ride and Fly reading speeds still unlock at stage 3, unchanged.
- In fights, from the riding evolution, the mage hero is drawn **riding Pip** as one picture in the hero's place; the separate Pip is hidden. Every right answer is a team attack: Artus's lightning from the staff plus Pip's fire breath from his mouth; three right in a row, or the hit that wins, is a bigger blaze. Wrong answers use the existing hit and shield reactions.
- Story: [docs/adventures/growing-up](adventures/growing-up/). Release record: [RELEASE.md](adventures/growing-up/RELEASE.md).

## Automatic cross-assistant progress access — approved 8 November 2026

Use the existing GitHub repository for automatic progress sharing with Codex and Claude. Because it is public, publish only authenticated encrypted reports on a separate data branch; keep reading and deployment keys server-side/private. Reopening the paired app retries the copy without a new pairing or changing the local save. Both assistants use the same project instructions. See [access, retry and deletion rules](progress-sync/GITHUB_MIRROR.md).

## Story quests: Pip and the Moon Key — approved 8 November 2026

The parent reported that Artus has only a few steps of Thunder Mountain left and asked for at least 120 minutes of new content, with much longer stories that he can read almost fluently from the words he knows and learnt in recent battles, every word tappable, with recorded voice made the way Juna's spelling app does it.

- Fifth campaign, after Thunder Mountain: eight story quests in the same order as Thunder Mountain (fight, fight, mid story, fight, fight, end story; 10/11/12/14 health; no clues). Story: the moon is gone because a black bird took the Owl Queen's Moon Key for her chicks, who are afraid of the dark; Artus, Pip and Jet travel by river, ship and storm to an island castle, befriend a lonely ghost girl, and Pip gives the chicks his magic blue coin as a night light.
- Length: 4,060 words in 16 stories (mid stories 4–5 pages, end stories 5 pages; 180–300 words each), about three times Thunder Mountain's 1,331. Mid stories have two questions, end stories three.
- Each quest pre-teaches eight new curriculum words in its fights (64 in all, none taught in Thunder Mountain). Text rule, checked against Artus's progress of 8 November 2026 (365 secured or kept words, 21 learning): every word is one of his known or learning words, a name, an already pre-taught target, or one of six story words outside the curriculum (tap, ring, beaver, turtle, dam, peep). On his known words alone 87% of the text is known; with names 92%; the rest are pre-taught targets.
- Every word is tappable as in Thunder Mountain, with a meaning written for every content word. Recorded voice: each spoken word form, each meaning and each question prompt has its own clip, recorded for free with Kokoro-82M (voice af_heart, the voice chosen for Juna's spelling app) on the GitHub runner, and a local Whisper model listens to every word clip. The reader plays the story's clip when it exists and the dragon is still called Pip; otherwise it uses the existing narration or device speech as before.
- Pictures: one fal.ai painting per page plus a cover, with character references for the new characters (Sam the sailor, May the ghost girl, the black bird and the Owl Queen).

## Story quests: more story, fewer fights — approved 4 November 2026

The parent found the first Thunder Mountain story great but asked for less fighting and more story: add mid-chapter stories, remove the clues (they were small story quizzes), and run each quest as fight, fight, story, then fight, fight, story.

- Each Thunder Mountain quest now has six steps: two fights, a mid-chapter story, two fights, the chapter's end story. The four logic clues are removed from these quests (other campaigns keep theirs). A lost story fight is simply fought again with four hearts, without going back a step.
- Six new mid-chapter stories (73–108 words, two pages, two questions each) tell what Jet did just before Artus and Pip reach each place, and the last one shows Grandma waiting. They follow the same text rule: every word is secured, a name, earlier story text or one of the part's eight pre-taught targets. The end stories are unchanged.
- Questions show the campaign cover instead of a page picture, so no picture gives an answer away.
- Reading XP (100) is earned once per story; quests finished before this change keep their end-story reward, so replaying one earns reading XP only for its new mid story. Saves in progress continue: a won fight followed by a clue becomes the next fight, or the story if it was the second or fourth fight.

## Story quests: Thunder Mountain — approved 2 November 2026

The parent reviewed Artus's export of 2 November 2026: 373 words introduced, 92 open (above the 15-word cap), accuracy 85–90%, but 6+-letter words only about half right, and the story pilot stalled on 5–10 words per page (piece, brought, star, space, fitted). Decisions: build one campaign that pre-teaches the words of a longer story in its fights, then lets the child read it alone with every word tappable, followed by questions he cannot guess; words may be pre-taught out of curriculum order; meanings may come from AI; new art via fal.ai; at least 90 minutes of material.

- Fourth campaign, after Sky Stars: six quests, one per story part (about 130 words, three pages). Each quest keeps four fights (10/11/12/14 health) and four short logic clues, then a ninth step: read the part, then answer three questions.
- Each part has eight target words (48 in all, all from the 1,000-word curriculum, mostly from his open words). In story fights two of three turns (one of two while struggling) show a target; unseen targets open even above the open-word cap, at most three unfinished at once (two while struggling). Outside story fights the cap is unchanged. Up to four words tapped while reading earlier parts join the next part's targets.
- Text rule: every word in a part is secured, a name, earlier story text or a pre-taught target, so coverage is 100% with pre-teaching and 83–91% on secured words alone. Question words and answers also come from the story.
- Every word is a button: it plays the recorded word (device speech where none exists) and opens a card with the word in syllables, the tricky letters marked, and a simple written and spoken meaning for this story. Meanings are pre-written for every content word, so no AI key is needed for this story. A tap is recorded as listening support for curriculum words.
- Reading to the last page earns 100 XP once; each question 50 XP once. A wrong answer costs no heart: the child must look back at the page that holds the answer and then try again. Options are shuffled once and saved. Reading time counts up to 3 seconds per word per page; questions up to 90 seconds each.
- Completion shows words read, words tapped and questions right first time; the campaign ending shows the whole story's word count.

## Automatic reading submission — approved 12 October 2026

Selecting a recording or stopping capture should submit automatically once connected. Preserve an unsent local recovery copy; explain pairing failures and offer connection on the reading page. Default to assisted practice, allow parent-supplied helped words and updates to comprehension/help context after upload without repeating speech assessment. Spoken parental help is not automatically separated by Azure; never interpret it as independent fluency. [Implementation](oral-reading/AUTO_UPLOAD.md). This supersedes the earlier explicit Send-button requirement.

## Visual and pronunciation correction — 12 October 2026

The parent reported overflowing button/step text, a broken friend chooser, undersized allies when an extra friend joins, and an incorrect “ate” pronunciation. Keep complete labels inside their controls, wrap crowded quest steps, scroll friend choices without shrinking their art, and keep the battle team readable with the extra shield friend. Standalone “ate” should clearly sound like “eight” (/eɪt/); its written spelling remains unchanged. Preserve learner saves, gameplay rules and approved artwork.

## Sky Stars connected reading — approved 12 October 2026

Add optional in-app recorded reading to all eight Sky Stars missions, targeting one 60–90-second sample daily with a two-minute microphone cap. Short complete passages, a comprehension question, explicit submission and private existing Azure report sync; separate first attempts, rereads and help. Preserve existing mission tasks, saves and rewards. Automatic scores never gate progress. [Implementation and limitations](oral-reading/SKY_READING.md).

## Oral reading uploads — approved 11 October 2026

Add a parent-only workflow for a supplied recording and passage, with Azure assessment and private progress-service results. Preserve gameplay, saves and pairing. Keep automated word matching, pronunciation flags and observed pauses distinct; do not claim human-verified reading accuracy, uncertainty or comprehension. Include assisted/reread context and recording date. Azure credentials stay server-side; recordings are sent to Azure but not retained by BlitzWord. Azure server credentials were activated on 12 October 2026; real-sample verification remains pending. [Scope and costs](oral-reading/RELEASE.md).

## Full available progress visibility — approved 11 October 2026

The parent authorized upgrading existing progress sharing so future reviews can read complete available history and compare progress over time. Preserve pairing, saves, privacy and current hosting. Retain acknowledged raw events outside the local rolling history; expose bounded authenticated reports and honest historical gaps. No new teaching activity, recording, scheduled review or public progress access is included. See [the history release](progress-sync/HISTORY_RELEASE.md).

## Teaching visuals and recorded audio 200–400 — accepted 11 October 2026

The user authorized generating the missing teaching visuals with ChatGPT and audio through fal.ai, keeping compute down. Cover one-based playable positions 200–400 inclusively; reuse existing assets and recordings. Meaningful shared scenes are allowed when each target is clear in context. Number quantities must be accurate. Display the new art on expansion teaching cards; preserve curriculum wording/order, learner saves, listening and local fallback. This supersedes the earlier deferral for these 201 words only; later words and chapter-four work remain separate. [Implementation, generation budget and verification](teaching-200-400/RELEASE.md).

## Automatic iPad progress sharing — 11 October 2026

**Deployed, verified and enabled; iPad pairing pending.** Frontend build `progress-sync-20261011-r2` is live after PRs #173/#174 and successful Pages run 38110487818; all four checked runtime/review files match tested source. The protected backend is enabled after explicit whole-site audience approval and live-tested without ChatGPT sign-in. The game adds one-time pairing, automatic foreground uploads, offline recovery, and Parents controls. Learning reports omit profile names/age and never overwrite the local save. A single-use pairing link has been prepared; the parent must open it on the actual iPad play context. No learner connection is claimed before its first confirmed upload. 388 game tests, 120 UI groups and five backend tests pass. [Status and verification](progress-sync/RELEASE.md).

## Parent checkpoint and teaching scope — 11 October 2026

**Accepted; production pending.** Before chapter-four design/build work, request the learner's progress export from roughly midway through chapter three, unless already provided, and adapt the chapter to that evidence. The next teaching batch must cover words 200–400 with visuals and recorded audio. All target pronunciations exist; 200 illustration targets, 199 unique sentence recordings and 198 unique tip recordings remain. Word introductions follow curriculum order; practice/reviews adapt independently of story progress. Automatic private progress sharing is proposed, not implemented. [Checkpoint, exact scope and sync proposal](adventures/ipad-support/CHAPTER4_AND_TEACHING_CHECKPOINT.md). No runtime change or paid generation accompanies this note.

## Review follow-up and map layout — 11 October 2026

Keep the current challenge and retreat: the parent reports frustration, voluntary retries and strong satisfaction after winning. Earned support for accurate/fast reading is the next design direction; exact mechanics remain proposed. Varied mission rhythm and visible endings are accepted directions for a proposed fourth major adventure after Sky Stars. Collection-count changes and learning-summary/reward presentation are not priorities. [Accepted scope and proposals](adventures/REVIEW_FOLLOWUP_20261011.md).

The authorized map-search layout collapses the standalone masthead during play, puts the picture beside written answers on larger screens, retains the clue in narrow/expanded views and offers direct answer navigation with preserved zoom. Gameplay and saves remain unchanged. [Implementation](wimmelbild/MAP_READING_LAYOUT_RELEASE.md).

## Third creature adventure — accepted 10 October 2026

Add a third major adventure in the current format: eight subchapters, nine tasks per subchapter and eight newly approved enemies. The first two adventures remain intact. The implementation is **The Sky That Lost Its Stars**, unlocked after Forest Lights and River Song. Every new subchapter contains four reading fights alternating with four riddles, followed by one continuous-picture search with three questions: 72 tracker tasks altogether.

Introduce Snow Owl, Frost Lynx, Snow Hare, Cloud Yak, Pinecone Marmot, Gale Falcon, Lichen Ibex and Aurora Elk using their already-approved artwork, battle movement and recorded names. Earn their existing Met/Clue/Star stamps and companion eligibility through normal play. Preserve four shared hearts, retreat, rewards, adaptive reading, prior campaign progress and pending saves. Eight distinct continuous mountain landscapes also serve as chapter scenes. New story and clue listening uses device speech; no paid narration batch is authorized by this addition. [Implementation, chapter plan and verification](adventures/star-trail/RELEASE.md).

## Target-word recording priority — 10 October 2026

The user approved the existing recordings and prioritized all 1,000 curriculum words over optional sentences. Generate the missing 669 standalone words and the six existing pronunciation-context sentences with fal.ai Multilingual v2, retaining the approved voice and existing recordings. Reuse the `I'll` capitalization variant. Other teaching sentences, tips, distractors and lore are deferred. Keep local speech for unavailable recordings and custom text. This decision supersedes the earlier all-content generation proposal; it does not authorize that larger batch. See [current status](CURRENT_STATUS.md) for verified implementation and deployment.

## Continuous scene replacement — accepted 10 October 2026

The latest user request replaces the four main-game ninth-task maps starting with The Sleeping Waterwheel with continuous high-detail scenes, following the accepted 4096×2731 ferry review. Three questions share each map and should require whole-picture exploration: distributed counting, behaviour, relationships and visual connections rather than repeated arrays of near-identical objects. Earlier four-panel artwork instructions are superseded for these four main-game tasks. Keep written-only answers, one life per wrong answer, pinch/zoom and saved progress. [Implementation scope](wimmelbild/RIVER_SEARCH_RELEASE.md).

## Shareable maps-only page — 10 October 2026

The user requested a separate sub-page for sharing the five map searches without the rest of the game. `assets/map-quest/` offers all five immediately, reusing the approved images, clues and zoom viewer. It loads no main-game runtime and contains no links into the main game. Its own local save never reads or writes learner progress. Each map starts with four lives; a wrong submission costs one. At zero, explicit retry restores four lives on the current clue, retaining solved clues. Completed maps can be replayed individually. This is navigation separation, not access control over the publicly hosted main game.

## Large ninth-task maps — accepted update, 10 October 2026

The Crystal Ferry and the following four River Song chapters each add one large search map as task nine, with three questions on the same map. Five new 3072×2048 maps are assembled from four native detailed sections each, explicitly authorized by the user. The image is for zoom/pan only. Answers must be selected from written choices below; remove picture answer selection in the earlier standalone journey too. Each wrong submission costs one shared life. The existing two-step retreat applies at zero, retaining solved questions and earned progress. Previously completed quests stay complete; replay uses nine tasks. Other quests keep eight. [Implementation rules and evidence](wimmelbild/NINTH_TASK_RELEASE.md).

## New enemy artwork decisions — 10 October 2026

The user requested four looks for each of 46 retained enemy concepts, with only Artus and Juna voting. Artus determines selection; tied highest scores express uncertainty and Juna chooses among those tied looks. If all four Artus scores are below 3/5, exclude that enemy. Missing scores or unresolved ties remain pending. This phase decides final appearance only: no game integration is authorized. [Review rules and scope](enemies/FINAL_LOOK_REVIEW.md).

## Standalone Dragon path — 10 October 2026

The user selected map mockup 3 and requested a standalone mini-game launched from the chapter-selection home, with successive increasingly detailed Wimmelbild scenes and pinch-to-zoom. One scene must identify a dragon from multiple attributes, including red/pink scales, a long tail and black stripes.

Implemented direction: four linked scenes (harbour, tree village, dragon valley, castle treasury), untimed clues and written answer choices, written-only selection with explicit confirmation, correct answers opening the next scene, and non-punitive clue-specific feedback. Both the creature-campaign and Word-trails homes expose **Dragon path**. Independent local progress, completion and replay never mutate the main learner save, curriculum, XP or health. Separate mini-game saves are not included in the main backup. Read-word audio, clue listening, optional hints, pinch/drag/wheel/keyboard zoom and a big-picture view support independent play. [Scope and checks](wimmelbild/RELEASE.md).

## Accepted curriculum expansion — 9 October 2026

The parent approved 800 additional written forms for broad beginner-book reading, prioritising everyday vocabulary and including written numbers. This supersedes the historical future-expansion and fantasy-filter limits below. The playable pool is now 1,000: the unchanged Core 200 allocation plus the accepted [800-word pool](../curriculum/NEXT800_FIRST_BOOKS.json). Adaptive practice opens them using existing success/review rules, independently of story completion; no purchase gate is added. Stories are separate work.

Each new word has a contextual sentence, rotating fair-choice pool, short spelling/meaning/word-family tip and pronunciation through existing audio fallback. New cards use text and number symbols/counters; new generated artwork and paid narration are not part of this release. Context-sensitive pronunciations use their example sentence. Parent reporting includes all 1,000 and preserves case for names and contractions. Existing learner evidence, pending questions, XP and story progress remain intact. Local save encoding is losslessly compacted; exported backups remain readable ordinary JSON. See [release details](NEXT800_RELEASE.md).

## Riddle timing and XP — 7 October 2026

## Twice-skipped words — 9 October 2026

In each reading fight, track question-mark help separately for each word. After its second question-mark response, that word must return after at least two other word responses, ahead of ordinary practice selection. Hide its question mark for the rest of that fight and reject further help submissions in the game logic. The learner must choose an answer; an incorrect choice uses normal damage and correction/teaching and satisfies this required attempt. Keep the enemy at a minimum of one health while any required attempts remain, so other words cannot finish the fight first. Defeat still works normally. Counts and pending attempts survive pause, Home, reload and backup, and reset with a new fight. Apply to both creature-quest and Word trails reading fights; guided demo and assessment retain their help rules. Existing learning history and earned progress are preserved.

Accepted request: credit longer riddle thinking, increase riddle XP, base fight/riddle boosts on total eligible time and add a parent-controlled 1,000 XP adjustment. The 50 XP amount and once-per-riddle reward are implementation defaults. This supersedes the historical separate/non-rewarding campaign-riddle rules below.

Campaign riddles now count foreground thinking time up to three minutes per riddle per quest. The cap survives hints, retries, pause and reload; background tabs and suspended timers are excluded. Reading, multiplication and campaign-riddle time jointly unlock the ten-minute daily reward, returning-day bonus and existing 1.75× boost. First solved riddles award 50 XP (88 boosted), including hints/listening, but answer reveals and replays award none. Parents has a gated **Add 1,000 XP** button, with exact unboosted awards recorded separately from learning evidence. No automatic compensation or reconstructed historical time is applied. The independent Story adventures pilot retains its own timing/save rules.

# BlitzWord — Current Product Spec

## Ship and kind shark chapter — 7 October 2026

The user requested that chapter six centre on the ship and shark from the ship/shark teaching moment, explicitly specifying a kind shark. Forest Lights chapter 6 becomes **The Ship and the Kind Shark**: a helpful sea guide leads the wooden ship through a safe passage, finds the ruby seed and returns it to the forest harbour. Four linked riddles cover route order, subtraction, elimination and action sequencing. The shark is a narrative friend, never a battle opponent. Keep the existing four forest-creature reading encounters, health and learning rules, mission ID `oak-heart`, prerequisites, earned records and river unlock. Old pending oak riddles remain resolvable after reload/backup; new clues use distinct IDs. New Listen passages use device speech fallback. [Implementation and art](adventures/KIND_SHARK_RELEASE.md).


## Finish chapter and riddle narration — 4 October 2026

The user approved finishing the remaining 31 chapter reading sentences and 48 riddle Listen passages and deploying the result. Reuse the already-paid chapter sentences; record the riddles in George's current voice within a 6,000-character generation cap, reusing the repeated ordering instruction. Preserve the approved wording, learner saves and all current gameplay. Custom dragon-name text stays local, and device speech remains the fallback for unavailable audio or unknown saved text. This does not include teaching-word alignment or additional unspoken UI text. The user authorized deployment without a separate pre-deployment listening gate; no physical-device or pronunciation approval is implied. [Implementation and budget](NARRATION_STORY_RIDDLE_RELEASE.md).

## Focused, lower-budget narration — 4 October 2026

The user requested a cheaper solution, then explicitly authorized creation and deployment of wrong-answer feedback, Word-trail battle intros, new creature-mission encounters and the reusable practice-turn prefix. Reuse already-paid audio and existing word recordings; join whole recorded labels/words where full clauses are absent. Preserve the current wording, chosen/target comparison, gameplay, saves and local fallback. Use George with the existing Multilingual v2 settings. This focused deployment request supersedes the earlier requirement to finish the entire draft narration batch and obtain a separate pre-deployment listening approval. It does not claim physical-device or human pronunciation approval. Chapter reading sentences, riddle listening and teaching alignments remain outside this release. [Budget and implementation](NARRATION_BUDGET_RELEASE.md).

## Quest clarity and collected teammates — 4 October 2026

The parent’s playtest feedback asks for easier introductions while keeping the challenges, fewer lives carried into later story steps, a clear remaining-step count, explained book symbols, and choosing collected animals to stand on the child’s side.

Implementation defaults: new creature quests start with **four shared hearts** across four fights and four clues. Superseded on 6 October: each wrong riddle submission costs one shared heart. At zero hearts the current fight can be retried with four hearts; solved clues and discoveries stay. New quests refill the pool. Existing pending quests inherit their saved battle health and maximum, including a quest parked in Word trails; no saved heart is removed during migration. Word trails retains its existing proportional-health rules.

Show all **eight steps** (Fight / Clue repeated four times), completed count, steps left and the treasure endpoint on quest screens, encounters and results, with compact progress during fights. Book stamps have plain labels and a legend: **◆ Met**, **✦ Clue**, **★ Star**. Preserve existing stamp records.

One already-met animal can be chosen for the team in the book. It is visible beside the hero and Pip during creature-quest fights and in quest/results/camp views. It automatically stops **one otherwise damaging unaided mistake per quest**, before spending an earned shield. The answer still counts as a miss for learning; this help awards no XP and deals no enemy damage. Help requests and other non-damaging answers do not spend it. Changing animals, retrying or reopening cannot recharge it; a new quest can. An old favourite remains selected. Approved existing artwork is reused, with still characters during reading. All 48 riddle definitions, curriculum, XP and adaptive-reading rules remain unchanged. Shorter intros, goals, endings and transition copy use simple sentences. [Rules and verification](adventures/QUEST_CLARITY_RELEASE.md).

## Accepted creature-campaign revision — 3 October 2026

The user approved replacing the default easy read-and-pick-picture segments with light deduction riddles, adding a Pokédex-style Creature Book, and arranging shorter fights into connected missions. Build two campaigns for roughly two hours total. Existing campaigns may change, but learner saves and concurrent work must remain intact. Implemented scope is two campaigns with six missions each, four 8–12-hit fights and four untimed riddles per mission, branch choices and one treasure endpoint. Mission completion depends on tasks, never a ten-minute gate. Original gated chapters remain accessible as Word trails. Reading challenge stays adaptive independently of authored reasoning difficulty and optional support.

The Creature Book covers all 20 current enemy families. Meeting, solving a clue and winning a guardian encounter earn separate persistent stamps; location clues support deliberate collecting and a favourite can join camp. No random drops or duplicate grind. New families can be added later. Riddles preserve first-choice evidence, have hints/listening/worked solutions and save partial ordering. Collection, riddles and both inactive/active gameplay contexts travel in main backups. The approved curriculum and earned growth remain intact. [Implementation and pacing assumptions](adventures/RELEASE.md).

The user also enabled cheap fal.ai artwork generation. The repository secret is actually named `AL_AI_API`; see [the provider setup](FAL_AI_IMAGES.md). Secrets stay on the generation runner. Reviewed images are deployed as static assets.

Status: approved decisions and playtest feedback through 4 October 2026. Start with [current status](CURRENT_STATUS.md) for the implemented behavior and outstanding work. Earlier sections and dated milestones retain design history; later approved updates supersede conflicting terminology, growth gates, curriculum limits and release status.

## Source-of-truth order

1. Latest explicit user decisions determine intended behavior.
2. Current repository code and verified deployment determine what is implemented; [current status](CURRENT_STATUS.md) records the checked checkpoint. This specification records approved direction and dated changes.
3. Named reference images for visual direction.
4. Earlier chats and superseded mockups only when they do not conflict with the above.

When implementation differs from this spec unintentionally, treat it as a discrepancy to review rather than silently redefining the product.

## Current rule map

- A chapter is one map field: at least ten active minutes, three reading wins, a completed number duel and its learning objectives. A campaign contains five chapters; seven campaigns contain the fixed Core 200.
- Growth is XP-only at **15,000 / 45,000 / 70,000**, except that riding at 45,000 also needs the Pip Grows Up story (12 November 2026), with whole XP awards, ten visible steps and the returning-day bonus. Earned forms and learner saves remain preserved. See [point 9](#point-9-whole-xp-and-slower-growth--24-september-2026).
- Practice uses rotating reviewed distractors; the 26 reading-check items use fair fixed sets. All 34 story sentences/picture pairs are approved and deployed. Their earlier review gates are closed.
- Narration recovery and gate pronunciation review are complete. The 4 October focused release covers corrections and battle introductions; story/riddle recordings and synchronized highlighting remain separate. Draft #80 is retained as historical paid work, not a current quota report.
- Points 1, 2, 3, 4, 6, 7 and 8 and the later point 9 are complete; point 5’s final narration batch remains open. Number-duel changes remain discussion items; the enemy extensions were authorized on 25 September; native/commercial packaging is later work. See [current status](CURRENT_STATUS.md#outstanding-work-and-ownership).

## Full-screen campaign map — 25 September 2026

The user requested that the campaign Home illustration fill the screen, with readable controls over the artwork, and explicitly rejected the dark green frame shown in their iPad photograph. This supersedes the earlier inset map board and separate green header/footer.

Use the existing approved campaign art edge to edge within the app viewport, maintaining the artwork's proportions with cropping where necessary. Float compact warm parchment controls with dark forest ink and restrained gold borders above it. Controls respect device safe areas. This is a layout change, not a browser fullscreen request; the previously removed fullscreen button stays removed. Preserve saves, chapters, XP, curriculum and approved characters. The initial Play-panel composition is superseded by the following refinement.

### Decluttered map controls — 25 September 2026

The user's follow-up removes the confusing “Today · 0 / 1 chapters”, duplicate “Home” label and separate Play panel. The current chapter's gold marker and full name are one direct continuation button, with a small forward arrow. Use **Hidden Nest**, the existing fifth chapter name, instead of its abbreviated “Home”. Other chapter markers may reveal their names and locked/explored state; only the current chapter resumes play. Chapter numbers use crisp text without a blurred shadow.

Keep parent access in a small gear at the lower-left. Each opening asks a new subtraction question with a three-digit first number, both operands written in words, and a digit answer. The implemented range is 300–999 minus 40–249, always positive; an example is “five hundred and twenty-six minus one hundred and forty-eight”. Blank or non-integer answers do not unlock it.

Use the current movement icon as the speed launcher; tapping it opens a compact dropdown of the existing seven choices. Preserve timing, calibration and locked speeds. Tapping the hero portrait opens the existing hero selection; remove the separate Hero text button. Keep that portrait reachable on narrow screens, placing it below the upper-right tools where necessary. Campaign beads and Pip XP remain. Earned completion/returning rewards can appear after earning them, while compact layouts show only the active XP boost. These are presentation and entry changes; daily rewards and learner progress keep their existing rules. See [implementation and verification](MAP_CONTROLS_RELEASE.md).

## Hero articulation study — 25 September 2026

The user approved a first archer prototype after discussing 2D skeletal animation versus 3D models. Prepare one male archer from the approved Rowanfire lineup with separate shoulders, elbows, wrists, legs, head and equipment. Demonstrate raising the bow, drawing to the cheek, aiming at an enemy, releasing the arrow with bow/string movement, and recovering. Provide normal speed, slow motion and individual pose inspection in a separate review page. Preserve the current 1,200 ms feedback window and 660 ms impact timing as the integration target; production characters still remain still during reading and answer selection.

This approval covers the archer study, not automatic adoption of all six new hero appearances. Review movement and identity before extending it to knight, mage or female appearances and before replacing the playable game's renderer. The study may be served through the existing GitHub Pages workflow. It must not read or write learner saves. Keep all original approved art.

The user rejected the initial study's arm movement. Correct the prototype before expanding its scope: raise the undrawn bow, draw the hand toward the cheek while the elbow moves outward/back, keep the bow arm extended through release, let the drawing hand follow backward, then lower the arms. Review the transitions as well as the named poses. Mechanical continuity alone is not visual approval. See [the correction record](heroes/ARCHER_ARM_CORRECTION.md).

The user also rejected r2 with close-up evidence of disconnected hands, split arms and apparent duplicate-hand anatomy. Treat both prototypes as visually failed; passing geometry tests or deployment verification does not override that rejection. Reassess the artwork/animation method before extending it. The user then said “go” to pursuing one authored 2D archer animation exported as complete character frames. This authorizes preparation of the replacement study; no new animation has yet been produced or visually accepted. [Animator brief](heroes/ARCHER_ANIMATOR_BRIEF.md). See [the failure assessment](heroes/ARCHER_ARM_CORRECTION.md#visual-rejection-and-reassessment).

The user also asked about making the boys' faces and hair more distinct. This is a pending visual direction discussion, not approval of a replacement lineup. Keep the head independently replaceable so a later approved face can be carried into the animation without rebuilding the limbs. See [the prototype record](heroes/ARCHER_PROTOTYPE.md).

## 1. Product thesis

BlitzWord is for children who can already handle basic letters/sounds and simple words but still expend too much effort reading. Their comprehension and interests can be well ahead of what they can comfortably read alone. The product trains accurate, confident word recognition and retention through competitive battles and visible progress without using babyish material.

Reading is the gameplay action. The child should not complete educational tasks merely to unlock unrelated entertainment.

## 2. World and chapter-one story

The provisional world is a mysterious forest. A child-selected hero protects creatures, rescues a hatchling dragon companion, and searches for its stolen siblings.

The dragon companion starts with the name **Pip**. Once Pip appears, Pip must remain the same recognizable character across battles, teaching scenes, story moments, rewards, and later growth stages. The child can rename Pip later in the game; renaming changes the displayed name only, never Pip's visual identity or progression.

Under the current terminology, the first campaign contains about 30 target words across five chapters. Growth depends on cumulative XP, not campaign completion: thresholds are 15,000 / 45,000 / 70,000, with naming unlocked at the first evolution. Existing movement and purchase locks remain separate. Growth must feel like the same dragon maturing, not a replacement character. Story progress does not require 30-day retention; retention continues in later practice.

The campaign map is the campaign Home screen. Show visible story milestones and permanent Pip XP with the next growth stage and its threshold. See [whole XP and growth](XP_PACING_RELEASE.md) and section 27’s chapter rules. Point 9 supersedes section 27’s original XP thresholds and calendar projections. Section 23 and `CAMPAIGN_MAP_AND_GROWTH.md` describe the earlier map milestone.

## 3. Onboarding and starting screens

### Approved setup

Use one compact parent-and-child setup flow that captures:

- child name or nickname;
- age;
- gender presentation for avatar selection.

The hero uses the child's entered name throughout the game. Treat the name as local display data; do not include it in analytics or logs unless a future privacy design explicitly approves that.

### Starting screen direction

The selected starting-screen direction is the previously approved option A. Required copy/detail from that review:

- primary caption: `Win the reading battle`;
- minimize explanatory text;
- green primary button should not contain a written word.

The earlier setup mockups were retired on 23 September. Use the current app and [active artwork references](BLITZWORD_REFERENCE_IMAGES.md); no replacement attachment or reconstructed mockup is required.

### Hero selection

Offer Mage, Knight, and Archer. Each has two gender-differentiated appearances, for six hero appearances total. They have identical gameplay ability and reading difficulty. Hero switching can be allowed later.

Approved visual direction: **Option 17 — Rowanfire Companions**. This establishes the shared art direction. The original `00a_heroes_character_bible.png` remains authoritative for the three female identities; the male revision below is authoritative for the boys. The shared visual language combines forest greens, natural leather and wood, warm cream cloth, and restrained ember-red accents so the heroes belong naturally beside Pip's Ember Guardian design. Rowan leaves/berries and related woodland motifs may appear as small identifying details, but should not become decorative clutter.

Class-specific visual anchors from the selected direction:

- Mage A/B: forest-and-ember robes, natural wood staff, warm orange ember light, subtle rowan/leaf details;
- Knight A/B: practical silver armour, red scarf/cape accents, red-and-gold botanical shield language, grounded forest materials;
- Archer A/B: predominantly forest-green clothing and leather equipment with small red/rowan accents, simple wooden bow and quiver.

Do not reinterpret Option 17 as a general palette prompt. Use the exact identities from the applicable current reference: the 21 September male lineup for the boys and the original Option 17 sheet for the girls.

### Approved male hero revision — 21 September 2026

The approved complete male lineup is `assets/rowanfire-boys-2026-09-21.png` in `Ikarus-eth/Blitzword_app`. It replaces all earlier male hero depictions, including the boys in the original Option 17 character bible and the five comparison sheets. The final combined lineup is authoritative; the comparisons only record how it was selected.

| Hero | Hair colour | Hairstyle | Face and outfit |
| --- | --- | --- | --- |
| Male Mage | Ash blond | Soft medium-short waves | Approved sheet 4 face; final lineup's Rowanfire robes and ember staff |
| Male Knight | Golden blond | Short and tousled | Approved sheet 4 face; final lineup's armour, red scarf and botanical shield |
| Male Archer | Chestnut | Soft side-swept fringe | Approved sheet 4 face; final lineup's green cloak, leather equipment and bow |

Preserve the final lineup's exact face, skin tone, child proportions, clothing, equipment and hair identity in every later screen or illustration. Female Mage, Knight and Archer retain their approved Option 17 identities. Pip retains the Ember Guardian identity.

The original `00a_heroes_character_bible.png` remains authoritative only for the three female heroes. Earlier onboarding, battle and teaching mockups were retired on 23 September; they are not active composition/flow references and their male characters must never override this revision. If an attachment conflicts with this section, follow this section and the final male lineup. Do not generate new boys from an old six-character sheet.

### Character coherence rule

The six heroes are six fixed, reusable characters, not six prompts that may be reinterpreted from scene to scene. Maintain an authoritative visual reference for each hero covering face, hair, skin tone, body proportions, outfit silhouette, materials, signature colours, equipment, and age range. Every onboarding screen, battle, teaching image, story illustration, victory/defeat scene, and later marketing mockup must use those same identities.

Class differences should read immediately through silhouette and equipment while all six remain part of the same visual world:

- Mage: consistent robe/cloak language and staff/wand family;
- Knight: consistent armour, shield/sword language, and proportions;
- Archer: consistent bow/quiver language, cloak, and proportions.

Do not casually change hairstyle, face shape, costume construction, weapon design, or signature colours between generated assets. Pose, expression, camera angle, lighting, weather, and minor dirt/damage may change.

Pip follows the same rule. The approved visual direction is **Ember Guardian**, preserved in the production assets listed in [active references](BLITZWORD_REFERENCE_IMAGES.md#ember-guardian-pip--approved-identity). Historical character-bible filenames record provenance; they are not missing attachments to recreate. Preserve its orange/ember scale palette, cream underside, darker wing membranes with warm flame-like markings, horn structure, facial identity, dorsal spines, tail form, and overall silhouette across every scene.

Pip's growth should visibly shift from a young companion toward a protector. The hatchling can remain approachable and youthful, but each later stage should become less baby-like through a longer muzzle, stronger neck and shoulders, larger wings, more confident stance, and more pronounced horns/spines. The rideable stage should read as a strong, capable guardian rather than an oversized cute hatchling, while remaining unmistakably the same Pip.

Use `Pick your hero`, not `Choose your hero` or `Continue`.

After hero selection, the child can enter an optional first battle before assessment. The primary route is `Try a battle`; `Reading check first` remains a secondary route. Both routes lead to assessment before the personalized campaign.

## 4. Optional first battle before assessment

The first optional encounter is a guided taste of the game, not a substitute for assessment.

Current direction:

- forest path;
- help a fox get past a small thorn creature;
- one short spoken introduction instead of a separate story-text screen;
- one guided example with an illustrated, narrated teaching sentence;
- roughly six battle turns;
- begin self-paced;
- preserve the separation of word exposure, masking, answer selection, and feedback;
- the first independent mistake is explicitly a practice turn and does not remove health;
- subsequent independent mistakes can remove hearts and defeat is possible;
- guided/helped answers do not cost health and do not count as independent mastery evidence;
- after a completed or lost encounter, proceed to assessment.

## 5. Assessment

The adaptive reading check is implemented. Its 26 reviewed fixed answer sets were deployed in PR #79; the earlier design-review gate is closed. Preserve the existing item routing, calibration, stopping rules and saved questions. This section records the design purpose; [the fixed-set release](ASSESSMENT_CHOICES_RELEASE.md) and `game-core.js` define the verified implementation.

### Assessment purpose

The initial assessment should feel like the actual game, not like a separate school test.

The core mechanic must remain the BlitzWord battle mechanic:

1. fixation;
2. word shown briefly on a scroll;
3. neutral fixed-size mask that does not reveal word length;
4. four written answer choices on scrolls;
5. a `?` button for `I’m not sure`;
6. feedback after the answer.

There should be no separate `hear a word and choose it` mechanic. Do not make the assessment audio-led.

### Child flow

- Skip the earlier parent-scored read-aloud screen entirely.
- Start directly with very easy visual-recognition items, then adapt upward depending on performance.
- The child should never need to read instructions. Any instructions should be visual and/or narrated very briefly, but the assessment itself is based on seeing a written word briefly and then selecting it.
- Keep the same interaction pattern throughout the assessment. Do not redesign the screen between easy, phonics, and harder questions.
- After the assessment, go directly into the first encounter. No child-facing results screen.
- The parent summary can exist later in the parent area, but it should not interrupt the child flow.

### Visual design

Follow the established BlitzWord visual direction and the selected battle flow.

- All words and answer choices appear on parchment scrolls.
- Use the same forest/adventure visual language as the rest of the game.
- Do not introduce generic cards, modern quiz UI, or parent-control looking chrome.
- The assessment should be visually calmer than combat but clearly feel like the same game world.
- Keep the screen readable and stable. Calmer does not mean a different mechanic.

### Opening words and progression

Begin with simple familiar candidates such as:

- `you`
- `cat`
- `car`
- `can`

These are not necessarily the final exact first four, but they represent the intended starting difficulty.

Then make words progressively harder by adding different spelling patterns and sounds.

Potential theme-fitting harder candidates include:

- `fox`
- `map`
- `rock`
- `tree`
- `green`
- `ship`
- `cave`
- `dragon`
- `forest`
- `star`
- `shark`
- `night`

Prefer words that fit the fantasy/forest/game world where possible. If educational coverage requires a less thematic word, educational value takes priority.

### Distractor philosophy

This is a critical design rule.

The child must not be able to solve the task by noticing only:

- first letter;
- last letter;
- word length;
- rough word shape.

Each target gets three close distractors. For practice questions this is superseded by point 2: each word has 5–7 candidates and each question draws three; see [Rotating wrong answers](#rotating-wrong-answers-point-2--approved-23-september-2026). The reading check uses the [26 fair fixed sets](ASSESSMENT_CHOICES_RELEASE.md), with shuffled answer positions.

Prefer real words where possible. Ideally, two or three of the four options are real words. When suitable close real-word neighbours do not exist, use one or two plausible made-up forms.

Examples from the deployed fixed reading-check sets (asterisks mark constructed distractors in this review only):

| Target | Wrong answers |
|---|---|
| can | con, cap, cop |
| cat | cut, bat, but |
| rock | rack, lock, lack |
| night | light, nought, lought* |
| you | your, yau*, yaur* |

The [complete reviewed table](ASSESSMENT_CHOICES_RELEASE.md) and `content.js` are authoritative. The earlier illustrative choices were superseded by the fairness review.

Made-up words are acceptable in this recognition task because they are distractors, not teaching targets. They must never accidentally duplicate a real curriculum word.

### Adaptive scope

Assessment length should depend on both accuracy and time spent.

- A child who struggles on early words such as `can` should not be forced through a long assessment.
- A better/faster reader should receive more questions and harder patterns.

Working direction:

- struggling child: roughly 8–12 scored items;
- typical child: perhaps 12–18;
- strong child: more and harder probes, never more than 25.

These ranges explain the design intent. The implemented `shouldStopAssessment` and `adaptAssessment` rules govern actual counts and adaptation; they are not pending design work. The assessment stops using its saved evidence, not a fixed checklist. Do not visibly label difficulty or tell the child they are moving up or down.

### Difficulty varies on two separate axes

1. Word complexity
   - simple CVC words;
   - close vowel contrasts;
   - consonant blends / digraphs;
   - long vowels;
   - r-controlled vowels;
   - more complex multi-letter patterns;
   - eventually somewhat longer words.
2. Exposure duration
   - start generous;
   - shorten only when accuracy supports it;
   - if performance drops, move back toward a comfortable duration.

Do not change both dramatically at once if that would make the result hard to interpret. The purpose is to find a reasonable starting region, not the absolute shortest exposure the child can survive.

### Assessment outputs for v1

Even if the app cannot yet fully use all the data, store useful item-level observations.

At minimum, the assessment should influence:

- which words enter the child’s initial practice pool;
- which words are treated as already familiar;
- which words require more repetition;
- starting exposure duration;
- whether certain spelling patterns appear to need additional practice.

Keep observed data separate from inferred ability.

Examples:

Observed:

- `rock`, correct at 1500 ms;
- `lock`, incorrect at 1500 ms;
- selected `rack`;
- response time 2.3 s.

Inference:

- possible difficulty distinguishing this vowel/spelling contrast.

Do not turn one mistake into a phonics diagnosis.

### Curriculum consequence

For v1, use the full reviewed curriculum/library as the source pool rather than restricting personalization to only a tiny fixed 20-word subset.

The current release uses fixed chapter assignments within the reviewed Core 200, with the first campaign containing about 30 targets. Reading-check observations personalize familiarity, repetition and initial exposure rather than constructing a new chapter vocabulary. Selection of a personalized chapter from a wider library was earlier design direction, not an implemented feature.

### Teaching moments after assessment

Assessment itself does not become a teaching screen. When the child later needs support during practice, use the teaching-moment flow in Section 7: reviewed sentence + illustration, synchronized narration/highlight, combat paused, no health cost, and delayed recheck after intervening material.

### Historical assessment design checklist — resolved

The following review items were resolved by the existing reading-check implementation and the later fair fixed-set release:

- exact first 8–12 candidate target words;
- final distractor sets;
- thresholds for increasing word complexity;
- thresholds for shortening exposure duration;
- early-stop logic for struggling readers;
- continuation logic for stronger readers;
- exact learner-model fields written afterward.

This list does not authorize another assessment redesign. Any future change must preserve mechanic consistency, reading validity, calm presentation and saved questions.

## 6. Selected battle screen: scroll flow

The earlier `02_battle_scroll_flow_SELECTED.png` mockup is retired. Preserve the current scroll implementation and [active spiral/character references](BLITZWORD_REFERENCE_IMAGES.md).

The selected direction is an ancient scroll inside the battle scene. The scroll holds the target word during exposure and becomes a neutral mask before the answer tiles appear.

### Battle sequence

1. Encounter state shows hero, companion, enemy, hero hearts, enemy health bar, pause, and environment. Child-facing text is minimal.
2. Fixation briefly centers attention.
3. Word appears clearly on the scroll for the selected exposure duration. No answer choices are visible. Characters and combat effects stay still.
4. Word disappears behind a neutral mask that does not reveal word length. Do not use a number of question marks, dashes, blocks, or blanks matching the number of letters.
5. Four equal answer choices appear. Distractors should be confusable enough that precise reading is required; avoid answer-position or picture cues.
6. Correct independent answer: speak the target word, then animate the hero's attack and remove one enemy heart. Feedback stays brief and the next item continues quickly.
7. Wrong independent answer: speak/show the correct target, remove one hero heart, and animate the enemy reaction only after the answer is locked. The correction remains available until the child continues; replay is available.
8. Battle resolves when enemy health reaches zero or hero health reaches zero.

Battle reactions must never animate during fixation or word exposure. Teaching also pauses combat.

Approved spiral refinement — 24 September 2026: after the word disappears, the shared battle/reading-check mask uses tilted golden light ribbons, a warm diffuse glow and small star sparks, following the [user's spiral reference](references/golden-spiral-20260924.png). The artwork stays motionless, identical for every target and fixed at 180 × 110 CSS pixels. Word exposure, masking and answer timing retain their existing rules. Only the spiral is a new reference; the pictured scenery and character do not replace existing art.

## 7. Teaching moments

A teaching moment is supported meaning/pronunciation practice, not another test. Combat pauses completely.

### Trigger and return flow

Trigger teaching for:

- a newly introduced word answered incorrectly;
- repeated difficulty with a word;
- selected review moments where extra reinforcement is useful.

Replay/help never costs health. Do not retest the target immediately after teaching; insert intervening material first. A supported teaching response is not independent mastery evidence.

### Screen composition

Use one reviewed teaching card with:

1. one short sentence on parchment, usually about 3–7 words;
2. the target word in the sentence, yellow-highlighted and underlined;
3. one large illustration below the sentence;
4. replay and continue controls only;
5. no combat movement, health loss, or competing UI.

Narrate the complete sentence slowly and clearly in a calm, deep voice. Highlight the target word in sync when it is spoken. Keep the rest of the sentence visually neutral.

The companion should normally be the subject or central participant. Use the companion's current name dynamically; it starts as `Pip` but may be renamed later. The selected hero can be the central actor when that makes the concept clearer, as in `The hero sat on the rock.`

### Image teaching rule

Every image should teach through a tiny story: an obvious action, relationship, comparison, sequence, or interaction. The child should be able to infer the sentence meaning from the scene before hearing the narration.

- Concrete nouns: make the object unmistakable and show Pip/hero using or interacting with it rather than standing beside it.
- Verbs: show the most diagnostic instant of the action, e.g. jumping visibly midair between two surfaces.
- Relational/abstract words: encode the relationship explicitly; do not expect proximity alone to teach it.
- Remove decorative details that create competing interpretations.

Expressions, gaze, pointing, distance, body position, sequencing, and object scale are instructional tools and should be used deliberately.

### Approved concepts for difficult high-frequency words

Use these as teaching-pattern references, not mandatory sentence templates:

- `they`: several characters actively do the same thing together; Pip stays visibly separate from the group.
- `that`: a prominent object is clearly farther away and Pip points toward it.
- `this`: use a direct comparison; Pip points to the nearby/relevant item, e.g. two hats of clearly different sizes.
- `me`: make Pip unmistakably the referent/recipient, e.g. Pip points to itself or another character hugs Pip.
- `then`: show a visibly ordered two-step sequence, e.g. Pip eats, then naps.
- `think`: show visible pondering plus a thought bubble; the thought object exists only in the bubble, not physically in the scene.

### Asset development

Pre-generate and review teaching assets; no live image generation occurs during play. Recorded timing alignment is approved but incomplete in draft PR #80, so the synchronized-highlighting requirement above is not yet a production claim.

Use the existing teaching-card implementation and approved teaching assets for composition and tone, and the [active character references](BLITZWORD_REFERENCE_IMAGES.md) for the exact hero/Pip identity. The old teaching-card mockup is retired. Keep recurring characters visually coherent across all assets.

For visually obvious words, create the strongest concept directly. For abstract, relational, or ambiguous words, first compare three meaningfully different A/B/C concepts that test different teaching mechanisms rather than camera angles. Choose based primarily on whether a young child can infer the target meaning, whether sentence and image say exactly the same thing, and whether any misleading cue remains.

The Mentava list may supply candidate vocabulary and sound-pattern context, but its order is not a reading-frequency ranking and does not determine early-curriculum priority.

If teaching interruptions become frequent, reduce new-word introductions rather than compressing or skipping the teaching moment.

## 8. Daily practice and challenge structure

The earlier seven-minute challenge target is superseded. A chapter is one map field with a minimum of ten interaction-confirmed active minutes, three reading wins, a completed number duel and learning objectives. One chapter per day is the visible goal; further play and later review remain available. See [chapter pacing](SUCCESS_XP_RELEASE.md).

The stopping point should occur at a natural boundary. Do not force the child to continue until an enemy is defeated. Save unfinished fights exactly.

### Word mix

Each challenge mixes:

- retained/review words due for another independent check;
- currently unfinished words;
- difficult words receiving extra practice;
- new targets when capacity permits.

The 30 September automatic challenge rules supersede the earlier fixed field, daily cap/refill and three-preview limits. Target a tuneable 80–90% unaided-success band using the latest 20 usable checks; help requests are unsuccessful checks, interrupted displays are excluded. Above the band open more new words; below it reduce the unresolved set and prioritise support. Two separated successes move a word into delayed review without granting mastery. Learning may move ahead through the reviewed Core 200 independently of story gates. See [the complete rules and evidence](ADAPTIVE_READING_RELEASE.md).

Aim for a productive level of difficulty rather than a fixed error quota. Working hypothesis: familiar-word unassisted accuracy around 85–90% is a reasonable starting calibration range. The often-cited 85% rule does not directly validate an exact failure rate for young children's four-choice reading practice, so measure retention, frustration, and return behavior rather than optimizing blindly to one percentage.

## 9. Speed / movement system

The implemented movement ladder is Crawl (self-paced), Walk (1800 ms), Stride (1500 ms), Jog (1200 ms), Run (950 ms), Ride (600 ms) and Fly (350 ms). Crawl through Run are free choices. Ride/Fly require the existing final-form, free-campaign-completion and expansion-entitlement gates. Growth itself is XP-only; completing the free campaign does not automatically grant the rideable form. See [point 7](#point-7-optional-speed-guidance-and-quick-words--24-september-2026).

Movement level changes exposure speed, not curriculum difficulty or enemy strength. The story remains completable at the free movement levels.

### Speed nudges

Offer a slower/faster suggestion between battles, not while the child is reading. Initial calibration rule:

- suggest one step slower when recent independent accuracy on familiar words is below roughly 80%;
- suggest one step faster when it is above roughly 90% with enough observations;
- the child can decline either nudge;
- concentrated errors on specific words should trigger word-level support before assuming global speed is the problem.

The implemented rule uses 20 eligible recent answers, strictly below 80% for slower and strictly above 90% for faster, with word-concentrated misses handled first. Point 7 defines the full eligibility and offer-spacing rules. These are calibration choices to evaluate through real play, not measured learning outcomes.

## 10. Battle difficulty, routes, checkpoints, and defeat

The hero always has three hearts.

Enemy strength is primarily enemy health:

- minimum three hearts;
- stronger is always possible by adding hearts;
- weaker means fewer hearts, down to the three-heart floor.

Each independent correct answer removes one enemy heart. Each independent wrong answer removes one hero heart. Helped/teaching interactions do not deal damage.

### After every battle

After a victory, offer two visual choices:

- same-strength opponent;
- stronger opponent.

After a defeat, offer:

- same-strength opponent;
- weaker opponent, down to the three-heart floor.

Use large enemy portraits and simple visual strength cues rather than instructional text. Same strength usually means a different creature so repetition is avoided.

### Checkpoints

Secure a checkpoint after every two victories.

A defeat rolls campaign progress back to the previous checkpoint, so an unsecured earlier victory can be lost. This is intentional: defeat needs to hurt.

Never roll back learning observations, retention evidence, practice credit, unlocked permanent content, or dragon growth. Quitting or pausing is not defeat and should preserve the exact current fight state.

## 11. Enemy library

Build toward at least 100 different enemies / mythical-creature types so the child does not repeatedly see the same opponent.

Creature identity, size variant, and health are separate properties. Examples can include baby troll, adult troll, and giant troll, as well as unrelated creatures. Size should visually matter without determining the learning difficulty by itself.

Avoid recently encountered creature types when alternatives exist. Rematches may deliberately preserve identity when narratively useful.

Do not build 100 pieces of final art before the core loop works. Start the implementation with a small reviewed set and make the data model capable of scaling to the full library.

## 12. Chapter progression, reliability, and retention

The first free campaign contains five chapters and approximately 30 fixed targets. Each chapter is one map field with the ten-minute, three-win and number-duel requirements in section 8. The campaign learning/finale objectives are:

- all chapter targets have been introduced;
- at least about 80% meet the current reliability criterion under independent checks;
- the final chapter encounter is won.

Do not require a 30-day wait before story completion. There is no elapsed-day retention gate for story completion; the ten-active-minute minimum per chapter still applies.

Retention is continuous. Continue checking previously successful words over at least 30 days using expanding gaps such as roughly 1, 3, 7, 14, and 30 days. A miss shortens the next interval and may trigger more support. A chapter remains completed even if a later retention check fails; the word returns to practice.

Do not call short-term success long-term mastery. Record actual time since the last exposure/help when interpreting retention evidence.

## 13. Curriculum and distractors

Use reviewed curriculum pools rather than a pure frequency ranking. Frequency is one input alongside early-reader relevance, BlitzWord's forest/fantasy world, sound-spelling coverage, and usefulness for assessment and teaching moments.

Use these references when reviewing English vocabulary:

- 2024 Children's Picture Book (CPB) frequency data;
- Dolch 220;
- Fry 1,000 Instant Words;
- Mentava Alphabet Sounds examples for phonics/sound-comparison coverage.

Mentava is a source of candidate examples, not a validated BlitzWord curriculum or assessment.

### Working curriculum pools

| Tier | Working size | Role |
|---|---:|---|
| First free campaign | About 30 fixed targets across five chapters | Practice/review order adapts within the maintained chapter structure |
| Core curriculum | 200 words | First major pool combining high-frequency words, theme vocabulary, and broad sound-spelling coverage |
| Broader curriculum | 1,000 words | Future expansion pool; its first 200 are exactly the Core 200 |

These sizes are content pools, not developmental milestones. The assessment may sample from the wider reviewed curriculum rather than only the child's free-chapter words.

Current Core 200 coverage in [`curriculum/BLITZWORD_CURRICULUM_200_1000.xlsx`](../curriculum/BLITZWORD_CURRICULUM_200_1000.xlsx):

- all 100 inspected CPB top-100 words;
- 144 of the Dolch 220;
- 121 of Fry's first 200;
- 65 Mentava examples;
- at least one example from all 68 extracted Mentava sound/comparison groups.

After the approved theme filter, every extracted Mentava group still retains at least three usable examples. If the word lists change, re-check this coverage rather than assuming it remains true.

### Theme filtering

Default rule:

- prefer words that fit naturally into a fantasy/forest/adventure world;
- allow ordinary relationship/life words where child relevance clearly outweighs theme mismatch;
- generally exclude modern technology, transport, institutional, and technical vocabulary when good alternatives exist.

Approved exceptions and exclusions:

| Word | Decision | Reason |
|---|---|---|
| `car` | Keep | Familiar, useful, and valuable for assessment |
| `mom` | Keep | Highly child-relevant |
| `dad` | Keep | Highly child-relevant |
| `school` | Keep in 1,000, not Core 200 | Important everyday vocabulary despite weak theme fit |
| `bus` | Remove | Modern transport; not important enough to break theme |
| `train` | Remove | Modern transport; not important enough to break theme |
| `doctor` | Remove | Profession does not justify the theme break |
| `plane` | Exclude | Modern transport and unnecessary for coverage |
| `phone` | Exclude for now | Modern object; insufficient reason to override theme |
| `computer`, `android`, `astronaut`, `helicopter`, `taxi`, `x-ray`, `robot`, `rocket`, `whiteboard`, `vacuum` | Exclude | Clearly outside the current world and unnecessary for phonics coverage |

Keep content rules and reviewed vocabulary fixed, but personalize which words the child starts with, their order, repetition, review timing, teaching support, and which sound-spelling patterns receive extra attention. Do not generate unrestricted bespoke vocabularies per child.

For each independent four-choice check, distractors should reduce guessing by superficial word shape. Prefer close real words; use reviewed pseudo-words where needed. Do not use pictures, colours, answer position, or mask length as shortcuts, and never allow a pseudo-word to collide with a real curriculum word.

Optional phonics side quests can come later if repeated pattern difficulties justify them between encounters. Do not build a comprehensive phonics engine into v1.

Curriculum artifact: [the maintained workbook](../curriculum/BLITZWORD_CURRICULUM_200_1000.xlsx).

## 14. Character and asset consistency

Character coherence is a product requirement, not optional art polish.

The authoritative character-bible references are now:

- Boys: the approved `assets/rowanfire-boys-2026-09-21.png` lineup; it supersedes the male figures in the original Option 17 sheet.
- Girls: the approved Option 17 female identities preserved in `assets/hero4.webp` through `hero6.webp` and `assets/forest-characters.webp`.
- Pip: the Ember Guardian production references, including `assets/pip.webp`, `assets/pip-growth.png` and the four approved evolution frames.

Use the applicable sources together for any scene containing hero and Pip. [The reference guide](BLITZWORD_REFERENCE_IMAGES.md) records paths and provenance; historical bible/mockup filenames are not required attachments. The shared production palette is forest green / natural wood / leather / cream with ember-red and warm orange accents. Red should connect the heroes to Ember Guardian without overwhelming the forest setting.

Extend the bible over time with expression/pose references and scale references where needed, but do not redesign the core identities.

For every new generated asset, use the relevant approved references as the visual source. Reject assets that are attractive but depict a different-looking hero or dragon.

Enemy variety can be broad, but recurring enemy families should also be internally coherent. A baby troll, adult troll, and giant troll should clearly belong to the same creature family while differing in size, proportions, age cues, and details.

Do not bake child-facing text into illustrations. UI text, target words, teaching sentences, highlights, health, and controls are separate interface layers so they remain readable, localizable, and testable.

## 15. Commercial structure

This is later-phase product direction, not implemented purchasing or an entitlement granted by the web preview. Current web play includes the Core 200, with no native package or purchase/restore flow. The older free-chapter/personalized-target outline below is not the current chapter allocation, and its rideable-growth promise is superseded by XP-only point 9. Pricing and launch settings remain undecided.

Meaningful free chapter:

- onboarding;
- assessment;
- teaching;
- continuing practice;
- about 20–30 personalized active targets;
- parent summary;
- dragon grows to rideable stage.

Paid expansion:

- one-time purchase direction;
- initially expands toward the reviewed Core 200;
- unlocks Ride and Fly after the free chapter has been completed;
- includes additional self-contained content rather than requiring a subscription to retain already unlocked practice.

The 1,000-word list is a future curriculum pool, not a currently approved App Store package or pricing promise. Defer commercial packaging beyond the Core 200 until usage, learning, retention, and payment evidence justify it.

The commercial validation plan is to reach actual App Store users quickly, run modest acquisition tests, observe installs/activation/return/learning/friction/payment, and iterate the product every few days. Do not substitute beta signup counts for real installs and active use.

## 16. Parent and child separation

Child UI: minimal text, large visual choices, voice where useful, no purchase decisions.

The implemented Parents area includes learning evidence, progress, difficult words, recent practice, retention, sound settings and save-file backup/restore behind its arithmetic gate. Purchase/restore controls belong to the later commercial phase; save backup/restore is already implemented.

Do not market BlitzWord as diagnosing or treating dyslexia or other conditions.

## 17. Data and analytics

Keep learner observations language-specific. Separate raw observations from inferred ability state.

Track at minimum:

- task type;
- target;
- alternatives;
- first response;
- correctness;
- exposure duration;
- response time;
- assistance/support;
- date/time;
- battle context where useful;
- teaching exposure;
- later independent checks.

Measure whether teaching transfers to later ordinary reading items. Do not treat performance inside a supported teaching scene as proof of independent learning.

For commercial validation, distinguish installs, assessment completion, first-battle completion, active sessions, return, learning/retention, friction, and payment. Avoid unnecessary child identifiers in analytics.

## 18. Current implementation sequence

The original web sequence below is historical and completed through its gameplay stages, with chapter timing and terminology superseded by later updates. Current work is narration completion and device/listening verification. Native packaging and commercial launch remain later work and require their own authorization; see [current status](CURRENT_STATUS.md#outstanding-work-and-ownership).

1. Build the approved onboarding/start screens and local child profile.
2. Build one complete selected scroll battle encounter with save/resume, correct/wrong feedback, victory/defeat, enemy health, and one reviewed teaching moment.
3. Build the adaptive assessment handoff.
4. Connect encounters into the roughly seven-minute challenge, opponent choices, speed nudges, and two-victory checkpoints.
5. Connect the 30-word free chapter and dragon growth.
6. Package for iPad/TestFlight and verify persistence, offline behavior, audio, orientation, parental gate, privacy, and one-time-purchase restoration.
7. Launch publicly only after explicit release approval, then run small acquisition tests and iterate from observed use.

## 19. Historical open questions from the initial specification

This list records the original decision backlog, not current missing features. Implemented assessment, teaching, speed and curriculum rules should not be reopened from this list. See [current status](CURRENT_STATUS.md) for remaining work and its ownership.

- Final exact chapter-one 30-word set.
- Exact teaching-trigger thresholds and how many retries before/after teaching.
- Exact assessment stopping rules and parent result presentation.
- Exact mapping of Crouch/Walk/Run/Ride/Fly to exposure durations.
- Exact enemy-heart progression step after choosing stronger/weaker.
- What the second option becomes when the child is already at the three-heart enemy floor.
- Final paid expansion price and App Store launch market/campaign settings.
- Final art production pipeline for the 100-enemy library.

## 20. Historical milestone: Implemented practice slice — 21 September 2026

Option A adds persistent returning play and one approximately seven-minute challenge using six reviewed targets: sat, rock, tree, green, fox and cave. This milestone does not complete the planned 30-word free chapter. The remaining curriculum and all older observations are preserved; this practice selector is limited to words with reviewed teaching support.

Implemented: Continue adventure; individual answer saving; unfinished battle and assessment resume; pause/background handling; recoverable local saves; teaching/correction support records; two-intervening-answer rechecks; due review gaps; session summaries; free self-paced demonstration; optional self-paced campaign practice; and idempotent checkpoint/defeat handling. At the three-heart floor, defeat offers one same-strength opponent rather than a duplicate weaker choice. The approved assessment item pools and numeric adaptation rules are preserved, with interrupted attempts separated from independent calibration evidence.

Four Pip illustrations live in `assets/teaching/`. See `TEACHING_SLICE.md` for exact word-to-sentence mappings, asset paths, prompts, review and limitations. These replace the portrait-on-rock teaching placeholder for this slice. The male and female hero references remain unchanged. Pip is now visible beside the hero portrait in battle.

The broader chapter, full battle-scene artwork, dragon growth, parent reporting, remote analytics, native iOS packaging, payments and offline asset caching remain unimplemented. Browser speech highlights the spoken target when word-boundary events are available; voices without those events retain the static highlight and underline.


## 21. Historical milestone: Forest and first-battle repair — 21 September 2026

The opening form now includes hatchling Pip in an illustrated mystical forest. Native name entry disables autocorrection and spellcheck. Battle uses full-length approved hero appearances, Pip and Thornling with separate word, answer, health and pause regions. Four equal choices and a separate `?` help action are always available during selection. Help is supported practice without damage.

Wrong answers open the reviewed teaching image and highlighted sentence directly, replacing the intermediate correction modal. The optional demonstration has a maximum of seven total attempts including the guided example, then a saved handoff to the existing reading check. Victory and defeat can end it sooner. Assessment logic is preserved. Natural-pitch device narration and narrator choice replace pitch-shifted speech; prerecorded narration is still pending. See `FOREST_REPAIR.md` for assets, verification and limitations.


## 22. Historical milestone: First-session feedback implementation — 21 September 2026

The latest corrections are recorded in `FIRST_SESSION_FEEDBACK.md`. They supersede the previous direct-to-example wrong-answer flow. Show the actual selected word and correct target first, hold for a tap, then show the teaching illustration. Add a clear narrated/visual reading-check entry and Chapter 1 encounter handoff without changing assessment scoring. Show introduced-word progress toward 30 separately from checkpoints and retention. The current six-word slice cannot yet complete that chapter.

Use distinct visual creature choices with short labels and hearts. Never repeat a won creature more than twice consecutively; the current five-species selector avoids the two most recent encounters altogether. Size grows with health within safe scene bounds, without changing reading exposure. Directed attacks and impact effects occur only after an answer. Remove the generic Adventure combat label and provide Home with exact save/resume behavior.

The supplied Core 200 excludes `sat`. New practice uses `on` and “Pip is on the rock.” Preserve historical `sat` evidence and pending saved teaching/questions. Do not infer that example words from reference art automatically belong in the early curriculum.


## 23. Historical milestone: Campaign map and Pip growth — 22 September 2026

This update supersedes the earlier no-map direction and introduced-word chapter meter. Campaign Home is an illustrated map of Lantern Trail, Fox Crossing, Old Grove, Lantern Ruins and Hidden Nest. Chapter progress counts permanently explored story areas out of five; local word/practice progress and checkpoints remain visible separately. Reading-check completion explicitly introduces the map before the first campaign word. Home always preserves the exact current activity.

The first two independent correct campaign answers per target award 5 XP each. Demo, assessment, help and speed give no extra XP. Repetition beyond those two credits cannot farm XP. Mistakes and defeat never remove XP or an earned form. XP is a game reward, not a reading score or proof of retention. Existing qualifying campaign observations recover credit once on migration.

Stages: Hatchling 0 XP; Young 60 XP; Growing 180 XP; Rideable 300 XP plus final Chapter 1 victory. Forms follow the approved Ember Guardian bible. Cleared areas stay cleared after later practice errors. Current first-area completion requires all six words introduced, at least five with two practice successes, and the two-win checkpoint secured. The planned finale additionally requires all chapter words introduced, at least 80% with two practice successes, and all playable areas explored.

Only Lantern Trail has reviewed playable content. Four later locations are previews labelled Coming soon. The current practice slice can reach Young Pip; it cannot complete the chapter or reach the two later stages through repeated battles. The remaining 24 words, their teaching support, area-specific encounters and final boss remain future work. The existing teaching illustrations continue to depict hatchling Pip; later-form teaching variants are not part of this update.

See `CAMPAIGN_MAP_AND_GROWTH.md` for art provenance, verification and deployment status.


## 24. Historical milestone: Active play release — 22 September 2026

The user's latest requirements supersede the prior six-word limit and rapid/capped growth rules. All five Chapter 1 places now have six fixed Core 200 targets and teaching support. The final guardian is playable, followed by unlimited review across the chapter. Correct independent review answers continue to earn 1 XP. At most six new targets are introduced per approximately seven-minute challenge; challenges can be repeated today without a daily cap.

The first new dragon form requires 250 XP, 250 interaction-confirmed practice minutes and 14 elapsed days since practice began. All conditions are required. Later forms require 750 and 1,500 XP/minutes respectively, remain subject to the 14-day minimum, and rideable Pip additionally requires chapter completion. Previously earned forms/XP are preserved. This explicitly replaces the earlier expectation that a single day's chapter completion grants a rideable dragon.

Parent reporting uses an idle-aware local activity ledger, with older foreground/waiting totals kept separate and excluded from growth. Unconfirmed intervals are discarded on 30-second inactivity, blur/background or suspended timers. The dashboard explains conservative undercounting and device-local scope. See `ACTIVE_PLAY_RELEASE.md` for exact rules, curriculum provenance, artwork and tests.

## 25. Historical milestone: Child interface and multiplication revision — 22 September 2026

The user's post-release feedback requests less text and fewer simultaneous progress measures. The campaign home now emphasizes one selected destination and its play button; a compact Pip portrait, XP badge and single growth bar remain. Detailed growth gates, practice counts and historical timing belong in Parents. The child growth bar is limited by every remaining gate, not XP alone. Setup labels and continuation buttons are shorter. The fixed neutral mask is a static galaxy identical for every word. Normal correct feedback uses the revealed word and combat reaction, without the green check badge. Supported answers remain labelled Practice.

Pip now hops and sends a small ember alongside selected successful attacks, celebrates a final blow, and recoils from enemy attacks. These effects never change damage and only occur after an answer. Reading exposure and answer selection remain free of combat animation and one-shot effects. The continuous battle mix described below supersedes the earlier soundscape silence rule. Reduced motion suppresses movement.

Crawl, Walk and Run are selectable on the map and in pause. Crawl is untimed; Walk uses 1,800 ms; Run uses 950 ms. Until the child chooses a mode, the existing assessment-calibrated exposure is retained. A saved question keeps its recorded exposure; changes apply to new questions. Ride (600 ms) and Fly (350 ms) additionally require rideable Pip, chapter completion and the existing paid-expansion entitlement. No payment flow or entitlement grant is added. Assessment itself is unchanged.

New multiplication rounds award +1 point per correct answer and −1 per wrong answer, including scores below zero. PR and enemy targets use net score. Correct responses still grant permanent XP; mistakes never subtract earned XP, story progress or reading observations. Existing PRs are preserved, and a round already in progress retains its original scoring rules until it finishes. A remaining-time ring supplements the numeric countdown. A synthesized forest ambience and gentle last-ten-second tones can be muted; ambience/effects fade for narration, pause, background and reading selections.

The missing shared teaching illustrations were a confirmed SVG visibility bug: setting the SVG's `.hidden` property did not remove its `hidden` attribute. Visibility now toggles the actual attribute. All existing artwork remains unchanged.

The fullscreen button introduced at this milestone was removed at the user’s request on 23 September 2026 because it was buggy. The app has no fullscreen toggle, fullscreen event handlers or unavailable-fullscreen notice. The existing web manifest and Home Screen presentation remain unchanged; the operating system controls the status bar. No learner data is cleared or moved to another browser context.

Core 200 means a mixed curated curriculum, not the 200 most frequent words. In the supplied workbook, water is Fry 84; bird is included for phonics and theme. The current chapter's 30-word selection is unchanged.

Prerecorded deep male narration is still pending. `NARRATION_CORPUS.json` contains the complete deduplicated fixed-word, teaching-sentence, correction and encounter recording list. `node scripts/prepare-narration.cjs` reproduces it without making network calls. No recordings or premium narrator are claimed until generation, listening review and integration have completed.

### Recorded narration update — 22 September 2026

The recorded-voice milestone added 165 local MP3 clips in a British adult male voice for its then-current content. This is not complete prerecorded coverage of the now-playable Core 200 or new stories. Playback waits for audio completion before attacks, stops on pause/Home/background, and uses browser speech for unrecorded text or playback failure. Recorded target highlighting stays static because verified word-boundary timing is unavailable. Expanded narration remains outstanding. See [narration history](NARRATION_RELEASE.md) and `NARRATION_GENERATION.json` for provenance and limits.


## 26. Historical milestone: Core 200 and combat-boundary update — 22 September 2026

The latest requested release makes all 200 approved words playable in seven chapters and 35 places. See `CORE200_RELEASE.md` for exact curriculum, progression and verification. Battles, including the demo, now end only at zero hero or enemy health. The seven-minute target waits for the combat boundary. Pausing preserves the living encounter. Chapter completion opens the campaign map. Creature variants have fixed three-point HP intervals and recent appearance families are excluded from opponent choices.

The child interface uses a short chapter title, a single control toolbar, a visible hero map marker, a static warm spiral, immediate speed selection, and a bundled reading font without ligatures. Tapping Pip shows separate XP, active-minute and elapsed-day meters. The after-battle screen shows total earned XP and XP progress towards growth. Existing growth gates and paid movement locks remain intact. No learner data is reset, assessment redesigned or purchase entitlement granted.

## 27. Success XP and chapter pacing — approved 23 September 2026

This section records the 23 September chapter rules and original XP calibration. Point 9 later supersedes its growth thresholds, fractional reward calculation and calendar projections; the chapter minimum/objectives remain. See `SUCCESS_XP_RELEASE.md` for that milestone’s rules and `XP_CALIBRATION.json` for reproducible model outputs. A battle is one encounter (one creature or a shared-health group); a chapter is one map field; a campaign is one map of five chapters. New chapters require at least ten interaction-confirmed active minutes and finish only at a resolved battle/duel boundary. Three reading victories, a completed number duel and the existing word-practice objectives are required; extra battles fill a chapter that is still under ten minutes. One chapter per day is the visible goal. Seven campaigns retain all 200 words, and review chapters continue afterwards.

Evolution depends only on cumulative XP: 3,000 / 8,900 / 13,400. Remove minimum minutes, elapsed days and campaign completion from evolution, while preserving earned forms and separate movement/purchase locks. The first evolution unlocks the child's choice of companion name. Correct unaided reading earns 3 XP, with once-only new-word and delayed-retention bonuses, reliable faster-review bonuses and chapter accuracy rewards. At ten active minutes each local date, award 20 XP once and apply a visible but small ×1.75 multiplier to correct-answer XP for the rest of the date. No penalty is imposed for stopping early or missing a day. No new pet is added yet.

The model aims for evolution at two, six and ten weeks at fifteen active minutes daily, and full growth in three weeks at forty-five minutes daily. These are calibration targets, not time gates or guarantees for individual children. At that checkpoint distinct field artwork and expanded narration were still pending. All 35 backgrounds and the 34 story picture checks have since shipped; only narration completion/device review remains open. See [current status](CURRENT_STATUS.md).

## Chapter-story implementation — 23 September 2026

This historical milestone introduced a short illustrated narration followed by one simple untimed sentence and child confirmation. The confirmation was subsequently replaced by the approved two-picture check in point 6; see [current story rules](#point-6-approved-sentences-and-picture-checks--24-september-2026). The initial guided encounter keeps its existing introduction; the other 34 map fields have saved story transitions. Pause, Home, Rest and reload preserve the phase and pending battle. Optional Listen records help without creating mastery, XP or chapter-time evidence. The chosen dragon name is used in the story. Map/progress labels distinguish the campaign from the chapter within it. Existing approved scene and character art and the current speech fallback are reused. See `CHAPTER_STORIES_RELEASE.md` for migration and verification details.

## Soundscape and remaining work — 23 September 2026

The adaptive forest soundscape is implemented and deployed, including scene music, result cues, speech priority, cancellation and independent saved controls. It is separate from the unfinished expansion of prerecorded narration. See [soundscape behavior](SOUNDSCAPE_RELEASE.md).

The twenty selected enemy families and all 35 chapter backgrounds were subsequently deployed. Creature-specific health ranges and group/age variants were originally proposals; the user approved implementation and deployment on 25 September. See `enemies/GROUP_ENCOUNTERS_RELEASE.md`. An additional dragon is an optional future idea. This documentation update adds no gameplay or audio changes; [current status](CURRENT_STATUS.md) tracks the remaining work and verification limits.

## Chapter scenery — 23 September 2026

All 35 chapter fields have distinct setting artwork selected by stable area ID. Existing campaign-map scene indices remain unchanged. Encounter, battle, story, result and duel presentations use the saved active chapter, including old encounters across campaign boundaries. Artwork loads on demand and falls back to the forest without delaying reading. This is presentation only: learner saves, curriculum, scoring, XP, shields, narration and enemy behavior remain unchanged. See [chapter scenery](CHAPTER_SCENERY_RELEASE.md) for the complete mapping and verification status. This supersedes earlier statements that distinct field scenery is outstanding.

## Durable saves: backup file — approved 23 September 2026

Point 1 of the approved plan makes learner saves durable in two releases: first a backup file (1b), then a smaller save (1a). The backup file works as follows.

- Parents → Backup → **Save backup file** writes the whole save to one dated JSON file, `blitzword-backup-<child name>-<date>-<time>.json`, with the export time and build marker. On a touch device that can share files, such as an iPad, it opens the share sheet, which offers Save to Files. Otherwise the browser downloads the file. Cancelling the share sheet saves nothing.
- **Restore from file** accepts only a BlitzWord backup file or a raw BlitzWord save. It refuses other files, backups from a newer version and unreadable saves, and then changes nothing. Before anything is replaced, the parent sees the name, XP, introduced words and cleared chapters of both the backup and this device, plus a warning when the backup has less progress, and must confirm.
- A confirmed restore first keeps the current save in `blitzword_state_v1_before_restore`. Only the latest kept copy is retained. If storage is too full for the copy or the restored save, nothing changes. The app then reloads from the restored save.
- Reset this device also erases the kept copy.
- When a save fails because storage refuses it, the grown-up save-problem dialog also offers **Save backup file** for the progress still in memory. It is not offered when another tab saved newer progress or when the save cannot be read.

## Durable saves: smaller save (point 1a) — approved 23 September 2026

The save keeps recent raw history and rolls older history into totals, so it stays small however long the child plays.

- Raw lists keep the newest 500 reading answers, 200 teaching events, 200 help events, 50 completed sessions and 30 number duels. Per-word summaries (`learning.words`), the assessment, current activity, XP, forms, chapters, shields, settings and the daily time and XP ledgers are kept in full.
- Older entries roll, oldest first, into `archive`:
  - daily and per-word answer totals: attempts, unaided, correct, helped, due reviews and their results, retention by gap since the word was last seen (1, 3, 7, 14 and 30+ days), response-time count, sum, minimum and maximum, and quick answers (correct in under 1.5 s at 950 ms or faster);
  - per word: counts of each wrong choice, which letter positions differed (start, middle or end; vowel or consonant) and teaching and help counts;
  - session totals, including the older time kept for Parents;
  - for number duels, every duel's time, score, correct, wrong, target and result, plus per-fact totals.
- Parents totals and answer counts include the archive. Existing saves migrate in place on load; nothing earned or set is lost.
- The play tick saves at most every 10 seconds. Answers and other meaningful events, pause and leaving the page save at once. The new save is written before the previous one is copied to `_backup`, so a smaller save frees space first; if the copy does not fit, the older backup stays.

## Dragon evolution scenes — approved 23 September 2026

Each earned growth milestone gets a warm glow-and-reveal scene inspired by creature evolution games, preserving Pip’s Ember Guardian identity. Four original generated character images cover the existing four forms. The scene waits until combat and any pending number duel are resolved. A recorded introduction leads to Watch; one continuous glow and reveal lead to two short untimed sentences. The child reads first, may tap Listen, and confirms with I read it. First growth offers naming afterwards. Later scenes use the chosen name in their heading; first-person reading lines keep their recordings valid after renaming.

Pause, Home, Rest, backgrounding and reload preserve the current phase. Reduced motion omits transformation movement; Skip advances the animation to reading. Existing earned forms, XP, learning records and movement/entitlement locks are preserved. Evolution, reading confirmation and replay award no XP, mastery or active-play time. Watch again in the growth panel replays an earned form at a safe boundary. See [evolution scenes](EVOLUTION_RELEASE.md) for assets, recordings and verification.

## Layered enemies and health timing — 24 September 2026

Twenty user-selected base enemy families now use painted parts with articulated 2D attack, hit, defeat and celebration reactions. Enemies stay still during reading and answer selection. Damage remains committed immediately; visible health and shield consumption wait until the shared attack impact timing. Existing strength tiers, learner saves, narration fallback and scoring remain compatible. See [the layered enemy release](enemies/LAYERED_ENEMIES_RELEASE.md) for the selected identities, assets and limits.

That art-only release retained tier-based health. The 25 September group-encounter approval supersedes it with the curated HP ranges and proportional age forms in `enemies/GROUP_ENCOUNTERS_RELEASE.md`; three player hearts and one damage per independent mistake remain.

## Rotating wrong answers (point 2) — approved 23 September 2026

Practice questions no longer show the same three wrong answers every time.

- Each practice word has 5–7 reviewed wrong-answer candidates. Each question draws three.
- Every drawn set passes all of these:
  - the target's first letter alone, last letter alone, first and last letters together, and word length each match at least two of the four options;
  - every letter of the target appears, at the same position, in at least one wrong option, so one letter cannot solve the question (same-position sets such as night/light/right/might are rejected);
  - picking the option most like the other three (lowest total edit distance, a swap of neighbouring letters counting as one edit, ties split evenly) finds the answer at most half the time.
- Across all words, that "middle option" guess finds the answer no more than about 35% of the time. To keep it low, a word with two or more sets where the guess works at most one time in three draws only from those sets.
- Real words and pronounceable made-up words are preferred. A made-up word is never a curriculum word (the workbook's 1,000 words), and rude, violent or unkind words are never used.
- "a" and "i" are shown with three other single letters.
- A question already saved keeps its options.
- The later fair fixed-set decision closes the reading-check choice: all 26 reviewed sets are deployed, with shuffled positions. See [the accepted follow-up](#fair-fixed-reading-check-choices--24-september-2026).

## Scheduling, daily cap and refill (point 3) — approved 23 September 2026

The user authorized point 3 on 24 September 2026. A correct recheck of an overdue established review within 24 hours of help schedules the word for 24 hours after that help, without advancing its retention stage.

After three independent correct practice answers on the local date, a current-chapter word is skipped in ordinary selection for the rest of that date. Freed turns go in this order: due reviews; introduced older words not seen today, least recently seen first; up to three distinct words from the next chapter while recent independent accuracy is at least 80%; then current-chapter words at one faster exposure step. Next-chapter words count as introduced, keep the three-word preview limit across sessions and use the same three-correct daily limit during preview practice. Here a chapter is one map field, including when that field crosses a campaign boundary.

The exposure ladder is 2200 / 1800 / 1500 / 1200 / 950 ms. Faster refill is per question, one step from the current selected/calibrated speed; it does not change the saved speed setting. Crawl stays self-paced, Run does not exceed 950 ms through refill, and Ride/Fly keep their existing entitlement locks. An already saved question keeps its exact exposure and options. The next date permits ordinary practice again.

The existing last-eight-independent-answer accuracy measure, two-intervening-answer help spacing, ten-minute chapter minimum and all chapter objectives remain. Previews do not unlock the next chapter. Daily counts persist independently of raw-answer compaction; legacy counts are recovered from retained evidence without changing existing progress or inventing missing archived evidence. See [implementation, tests and reproducible simulation](SCHEDULING_RELEASE.md).


## Contrast corrections and adaptive teaching (point 4) — authorized 24 September 2026

After a wrong choice, show the chosen word above the target on the existing correction parchment. Align their letters and highlight only differences in both rows; an inserted or omitted letter has an empty aligned slot. Speak both words: “You chose rack. The word is rock.” Replay repeats the comparison without another hit. The correction waits for Continue.

The saved `q.needsTeaching` decision controls Continue: show the full picture card only for a newly introduced question, at least two consecutive independent misses, or a due review answered incorrectly. A first miss on an already introduced word stays brief, including when the word has no independent correct answer yet. Help (“?”) and interrupted/supported wrong answers apply the same conditions but do not increment the independent miss count. A help request shows only the target, with no invented chosen word or difference highlights. Supported correct answers never open a correction or count as mastery.

Correction/help still records support and requires two intervening items before a recheck. Health, shields, XP evidence, chapter objectives and saves keep their existing rules. Narration finishes before an attack; replay, Continue, Pause and Home cancel pending reactions safely. A last-heart miss still resolves the battle after its correction/teaching route.

New combined contrast phrases use the existing device-speech fallback. The approved shield prefix still plays first; target-only help can reuse the existing “The word was X.” recordings. No narration recordings or approved artwork are replaced. The separate narration workstream can record the stable new wording later.


## Point 6 review gate — 24 September 2026

This historical preparation gate is closed. The user subsequently approved all 34 child-read story sentences and picture pairs and authorized their implementation in PR #66. [The approved set](STORY_SENTENCE_REVIEW.md) and the following section record the accepted content. The existing approved point 6 behavior remains: use earlier chapter targets, permit at most one tap-to-hear untaught word where necessary in early chapters, show a two-picture meaning question, reveal the correct picture after a wrong choice and continue, award no XP, and record the result for Parents. All 34 sentences and picture pairs must be approved before gameplay implementation.


## Point 6: approved sentences and picture checks — 24 September 2026

The user approved all 34 sentences and their exact picture pairs in [PR #66](https://github.com/Ikarus-eth/Blitzword_app/pull/66) and authorized implementation. This supersedes the pending content-approval status above. [The complete set](STORY_SENTENCE_REVIEW.md) is unchanged from the reviewed PDF: 31 sentences use only targets from strictly earlier map fields, plus the dragon name; entries 01, 03 and 04 each allow one tap-to-hear word: jump, the and look. Some early lines recap familiar scenes because new location and grammar words have not yet been taught.

The existing spoken introduction remains, followed by the untimed sentence and “Which picture shows what you read?” Two approved pictures appear without reviewer labels. Their positions are shuffled once and saved with the sentence, so returning to the same scene preserves the question. The sentence never plays automatically. Listen speaks the whole sentence; an underlined exception word speaks only that word. Each kind of listening is saved separately.

The first picture choice is recorded immediately and cannot be replaced by a second tap. Either choice reveals the matching picture and offers Continue; a wrong choice never requires a retry. The scene awards no XP, health change, word mastery or chapter time. Parents shows first-choice outcomes and listening, explicitly noting the 50% chance level and that these checks do not establish independent reading. Earlier completed confirmations remain completed and are labelled as having no picture check; unfinished old intros/read phases migrate in place, retaining their pending battle and any earlier Listen help.

An unavailable picture or a request that has not loaded after eight seconds offers Continue without fabricating an answer. Save failures retain the existing save-problem flow. Pause, Home, Rest, backgrounding and reopening retain the current scene, choice order, feedback and help. No approved art or narration recordings are replaced. Point 7 still requires the next go.


## Point 7: optional speed guidance and quick words — 24 September 2026

The user authorized point 7 after the verified point 6 release. The approved rules are optional between-battle suggestions using at least 20 recent familiar-word answers, two intermediate exposure steps, correct current-speed highlighting and a per-word quick marker in Parents. The provisional names used for the new steps are **Stride (1500 ms)** and **Jog (1200 ms)**, with a long walking stride and a bent-arm jog as simple line icons. These names/icons are presented for review at this point's stop.

The free choices are Crawl (self-paced), Walk (1800 ms), Stride (1500 ms), Jog (1200 ms) and Run (950 ms). Ride (600 ms) and Fly (350 ms) retain all existing stage, free-campaign-completion and expansion gates. The Speed panel selects by effective exposure, including an unset choice that inherits the reading check. A 2200 ms reading-check result is shown as a highlighted current-pace note rather than falsely selecting Walk; it remains unchanged until the child chooses a speed. Each change affects future questions; even the older self-paced checkbox preserves an already saved question. The per-question faster refill remains independent of the chosen pace.

Initial, tuneable suggestion details:

- Use the latest 20 unaided, uninterrupted campaign answers at the current chosen/calibrated exposure. A word is familiar before the answer if the reading check found it familiar or it already has two independent correct answers. New-word, helped, demo, assessment and different-exposure refill answers do not enter this sample. Existing history has no reliable familiar-at-the-time field, so old saves start collecting new suggestion evidence without discarding any history.
- Below 16/20 correct (strictly below 80%) suggests one available movement step slower. Above 18/20 (strictly above 90%) suggests one faster. At 16–18 correct there is no offer. From the special 2200 ms calibration, the adjacent choices are Crawl and Walk. Crawl can suggest Walk; Run cannot suggest a locked Ride. No automatic setting change occurs.
- If the two words with the most misses account for at least 60% of all misses, suppress a slower-speed offer and keep the existing word corrections and repeated-miss teaching first. This concentration rule is a conservative implementation threshold, not a validated learning claim.
- Save the offer with the battle result. Try, No thanks, or choosing another opponent can continue. After an offer, require 20 new qualifying answers before another. A pace change starts a fresh sample, while selecting the same pace preserves its sample. Pending offers and responses survive reopening; they never interrupt a reading question or a number duel. The sample stays bounded at 20 entries.

Quick means an independent correct campaign answer in under 1500 ms after the choices appear, at a positive exposure of 950 ms or faster, with a finite positive response time and no timing interruption. Parents shows a historical **Quick recorded** marker and the count, separately from **In review**. This is evidence of one or more past quick answers, not a claim of mastery or retained reading. Accurate slow words remain in the existing spaced-review schedule, and quick words also continue to receive reviews. Retained raw answers and the existing per-word archived quick totals provide the evidence without a new unbounded log; earlier archived totals are preserved as recorded. New compaction rejects zero, negative and invalid timings for quick evidence. XP, chapter requirements and saves keep their established rules. Point 8 requires the next go.


## Continuous battle soundscape — 24 September 2026

The user reported that music was audible for only 1–3 seconds between words and requested a better concept and implementation. Battle audio now establishes one restrained forest background for the whole encounter: the existing plucked/padded bed continues through fixation, word exposure (including untimed reading), masking, answer choices, correction and combat. These phases do not restart the loop or increase its level. Battle flute and percussion remain quietly in the background instead of returning at full strength after each answer.

Spoken battle feedback smoothly lowers music and forest ambience to 40% of their current mix level and then recovers slowly; it does not switch them off. One-shot effects remain blocked throughout unanswered reading and narration, and queued effects are cancelled when either begins. Teaching, the reading check, chapter-story reading and evolution reading retain their quiet presentation. Pause, backgrounding, mute, Quiet play and saved independent volume controls still override the background. No learner records, curriculum, answer timing, XP, narration recordings or artwork change.

See [the soundscape release](SOUNDSCAPE_RELEASE.md) for mix settings, checks and deployment status.


## Point 8: parent learning view — 24 September 2026

The user authorized point 8 after the verified speed-guidance release. Parents keeps the existing arithmetic gate and now puts learning first, with sound settings at the bottom. This is a reporting change: no learning schedule, reward, chapter requirement, assessment choice or learner save is reset.

The map contains the exact 200 playable curriculum words, grouped by the seven campaigns, with search and state/quick filters. Colour is also expressed in text. The states show the highest recorded evidence:

- **New:** no saved introduction, observation, teaching, help or reading-check record, and no higher milestone.
- **Learning:** encountered without a higher recorded milestone.
- **Secured:** the existing saved word milestone (`securedAt` / `wordXPClaimed`), normally three separated independent successes across two battles. Earlier grandfathered milestones remain.
- **Kept after 7 days / 30 days:** an independent correct campaign answer whose saved pre-question gap is at least 7 / 30 full 24-hour days since the most recent known answer or help. A later miss remains visible and returns through the existing review rules; it does not erase historical evidence.
- **Quick** remains the separate point 7 marker and count. Neither quick nor a retained milestone removes a word from review or asserts mastery.

Tapping a word opens its history: practice totals, independent correct/helped answers, teaching/help counts, quick counts, available dates, mix-ups, differing letter positions and all retained individual practice/demo/reading-check/teaching/help events. Archived events remain in totals; individual events that were already compacted are not reconstructed. The first retained practice date is not labelled as a known introduction date. Recent response times and saved gaps are shown when available. Closing history returns focus to its word.

Tricky words shows the ten most common target → chosen pairs and the ten slowest words by mean valid independent response time, with sample counts. Correct and incorrect independent timings are included; helped, interrupted and non-positive timings are excluded. Letter-position counts preserve the existing direct positional comparison: start/middle/end, and vowels a/e/i/o/u versus consonants. One wrong choice can contribute several differing positions; these are descriptive counts, not diagnoses. The selected word's history also shows its own mix-ups and position counts.

Weekly retention shows the current and preceding eleven local Monday–Sunday weeks. Each word contributes its **first qualifying campaign check of that week**, after at least 24 hours without a known answer or help. Correct and unaided succeeds; wrong or helped does not. Interrupted displays are excluded. Later retries or more successful days cannot improve the same word's result for that week. The table shows successful words / checked words and their percentage. A week with no qualifying checks shows no score, not 0%.

New questions snapshot their gap when prepared, using the latest recorded word answer, help and assessment exposure. Leaving an already prepared/shown question and returning days later does not lengthen that snapshot. The answer also saves its local week. The snapshot and week are reporting evidence only. Existing pending questions keep their original choices and timing; without a gap snapshot they do not fabricate a delayed-retention result.

Earlier saves keep their raw records, archive totals and milestones. Earlier answer timestamps or aggregate gap buckets cannot reliably establish whether a question was already shown, whether another exposure intervened, or which word had the first qualifying check of a week. Such records do not generate new 7/30-day claims. Weeks with potentially qualifying older evidence that cannot be resolved are explicitly unavailable. New compacted evidence stores one first outcome per word/week plus the first qualifying 7/30-day dates, preserving the same report after raw-history compaction. It does not recreate missing old events.

The sequence through point 8 was subsequently deployed and verified. Point 9 was separately authorized and deployed as recorded below; point 10 remains parked. This parent-view milestone did not itself authorize either later point.


## Point 9: whole XP and slower growth — 24 September 2026

The user reported about 1,000 XP earned by their son during 30 minutes and wanted progression closer to the effect of 200 XP. The latest decision is to keep whole-number XP, increase Pip's growth thresholds instead of reducing awards to fractions, and use the round cumulative thresholds **15,000 / 45,000 / 70,000 XP**. This supersedes the earlier 3,000 / 8,900 / 13,400 thresholds and their calendar projections. Keep incentives for longer, faster and accurate play, and add a modest reward for consistency. Point 9 is now authorized; point 10 remains parked.

Implementation details within that direction:

- Normal correct independent reading remains 3 XP; after ten interaction-confirmed active minutes on the device's date it earns 5. Reliable Run-or-faster review remains 4 XP before the boost and earns 7 after it, using the existing secured-word and 18-of-20 accuracy conditions. Correct multiplication earns 1 before and 2 after. Boosted totals round to whole XP; the child sees **XP boost**, not a fractional multiplier. Incorrect/helped/demo/assessment answers keep their existing zero-XP rules.
- New-word, delayed-review and chapter-accuracy bonuses remain 8, 4 and 10/5 XP under their existing evidence requirements. Ten active minutes still earns 20 XP once, and the boost lasts for the rest of that date with no play cap. These milestone awards are not boosted.
- At that same ten-minute milestone, award 10 returning XP for each of the preceding six local dates with at least ten confirmed active practice/math minutes, capped at 50 XP today. Recent days may be nonconsecutive. No earned XP is removed for a gap; dates naturally leave the seven-day window. Today must qualify; repeated answers, reloads, midnight and already-awarded old daily rewards cannot duplicate the award. Existing verified recent time can qualify future bonuses, but there is no retroactive payout.
- Ten static visible steps divide the interval to the next growth. The map, result and growth panel reuse their existing progress bars; result/panel text states whole XP to the next step. Steps are a display of existing XP, not extra XP, new forms or learning milestones. No animation is added during reading.
- Existing total XP, historical awards (including old fractional residues), forms, names, queued evolution scenes, saves and entitlement locks remain. New awards and visible XP are whole numbers. An already-earned form retains its old starting XP for its step display until the next evolution; it is not demoted or repriced. Newly earned forms use the new thresholds as their starting points. Chapters retain the ten-minute minimum and learning objectives.

The 30-minute reference guides growth pace; it is not a fixed session payout, a cap or a guarantee for another child. The updated reproducible model varies answer cycle, accuracy and session length, and distinguishes model forecasts from observed play. See [the release record](XP_PACING_RELEASE.md). A spellbook, extra pets, number-duel redesign and other unchosen options are not part of this change.


## Reload, Pip crops, reading check and narration — 24 September 2026

The user authorized all three audit priorities in one batch, with deployment followed by a single completion report: (1) false reload conflict and Pip atlas bleed, (2) fair fixed answer sets for the 26 reading-check items, (3) remaining story/enemy/comparison recordings and synchronized teaching-word highlighting using the ElevenLabs key already stored in GitHub. This supersedes the earlier stop-for-go between these three points. Existing learner saves and parallel work remain protected.

The reload handler must compare the current primary save against the version loaded/written by this page, rather than trusting the value in a delayed storage event. True competing writes and removal/clear still block; notifications for another storage area or backup keys do not. Each grown Pip image clips the atlas to its selected cell, including when the SVG is letterboxed. Artwork, growth thresholds and save formats stay unchanged.


## Fair fixed reading-check choices — 24 September 2026

The user's request to fix all three audit priorities authorizes the recommended fixed-set correction for all 26 reading-check items. Apply the same letter/length and one-letter-giveaway checks as practice and prevent a similarity shortcut from outperforming chance across the check. Keep fixed options with shuffled positions, existing targets/levels/calibration, and saved pending questions. [Reviewed table and validation](ASSESSMENT_CHOICES_RELEASE.md).

## Group encounters — approved 25 September 2026

Implement the previously discussed 20-family HP table, shared-health groups and growth stages. See [the exact ranges](enemies/GROUP_ENCOUNTERS_RELEASE.md). Two, three or five members share total encounter HP, distributed as evenly as possible; damage consumes one member at a time. One wrong independent answer triggers one collective enemy attack and costs at most one player heart (or one shield). Member retirement and the visible health reduction occur at the existing 660 ms impact. Reading phases stay still; pause/reload never restores spent enemy HP.

Keep Same/Stronger/Easier selection and the saved difficulty. At 3 HP retain tiny training encounters; do not jump a beginning reader to 15 HP to meet a population percentage. At 15–25 HP select only variants whose approved range contains the chosen total. The UI stops offering increases above the catalog maximum of 32; older stronger battles and saved strength remain valid. Balanced visits rotate all eligible families and forms. Age forms reuse the approved painted parts with larger relative heads, shorter limbs/wings/tails and staged golem foliage; this is a 2D rig change, not replacement character artwork.


## Final character artwork and animation gate - 29 September 2026

Use the [final character artwork document](artwork/README.md) for the later complete character-image update. It records 20 enemies, six heroes and four Pip stages, including the user's final hero choices (Mage girl Current, Knight girl C, Archer girl A). Establish and visually review smooth character motion using ChatGPT internal tools first. The user has deferred game image replacement until that movement approach is worked out. Existing gameplay, production images, growth stages and learner saves remain unchanged in this documentation update.

## Optional five-story pilot — 30 September 2026

The chapter-selection Home screen has an extra Story adventures button. The optional pilot uses fixed Artus and Pip characters, relatively simple words, and increasingly difficult reading clues, riddles and maths across five stories. The text remains available while making picture choices. All stories are unlocked; a Next story button suggests the progression. There is no Listen, speech or audio in the pilot. Main-game narration remains unchanged.

Track first checked choices and hints separately from retries, show gentle rereading help, and offer an assisted explanation after a first try. Keep pilot saves separate, award no XP, health, mastery or chapter-time credit, and preserve the main adventure on entry/return. The pilot is not part of main-game backup yet. Existing approved scenes and selected enemy stills may be reused in this pilot; no new bitmap generation was needed. See [the release and content ladder](STORY_PILOT_RELEASE.md).

## One illustrated rescue journey — 30 September 2026 revision

The five-story pilot is now one fox-cub rescue through five stations. Each pair of reading and maths choices must contribute to the same immediate task: torch supplies, bridge pegs, gate keys, basket ropes, then the correct tower door and its code. Keep the overall reasoning difficulty and simple wording. The unrelated final gem-sharing task is removed.

Use integrated story-specific paintings with Artus and Pip fully present, rather than generic backdrops, portrait badges or pasted enemy cards. Six final images cover the five stops and reunion. Show them uncropped; on phones the scene precedes the story text. Main-game audio and characters remain unchanged; the pilot stays silent. Preserve old pilot results under their original key; the revised journey uses separate v2 progress so old choices cannot count as new evidence. See [rescue content and artwork](story-pilot/RESCUE_RELEASE.md).

### Tower riddle coherence — 30 September 2026 correction

The final story must show the same Sun–Moon–Star order in the tower illustration, sign cards and answer doors. A truthful sign can refer to a different door; make this distinction clear in the story and hint. The answer remains Sun with code 56. Keep v2 progress and other question orders, normalizing only the final door row to physical order. See [the correction](story-pilot/DOOR_RELEASE.md).


## Automatic reading challenge — approved 30 September 2026

The user requested implementation of adaptive progression after reviewing the save export and asked for automatic adjustment toward an optimal accuracy (suggesting 70–80% as a question). The implementation uses an initial 80–90% tuning band centred near 85%, not an empirically established optimum for this task. This supersedes historical fixed-field selection and three-preview rules. See [exact thresholds, spacing, mastery safeguards, migration and verification](ADAPTIVE_READING_RELEASE.md).

New reading battles use hero hearts proportional to encounter length (`max(3, ceil(enemyHP / 4) + 2)`), so adding unfamiliar words does not require near-perfect accuracy to survive a long opponent. The demo remains at three hearts; existing pending battles keep their exact saved health and question. Enemy catalog/ranges, individual heart damage, earned shields, story requirements, XP and learner history remain. Parents reports the adaptive sample separately from delayed-retention evidence. No automatic speed increase, new vocabulary, artwork or replacement comprehension activity is included.

## Harder challenge, champion enemies and reading-riddle time — approved 2 October 2026

The parent reported the game was still not challenging enough and that the child only fought the Storm Griffin at 32 HP, then accepted the proposed defaults. This supersedes the 80–90% band and the 30 September exclusion of automatic speed increases.

- Target 75–85% unaided success. Familiar words (at least two unaided correct answers) flash one ladder step faster per challenge step (1800/1500/1200/950/800/650/500 ms): +1 step after 10 counted answers above the band, −1 after 5 below it. New words, Crawl and demo keep the chosen pace; the saved speed setting and Ride/Fly locks never change. Speed XP follows the chosen pace. Parents shows the current familiar-word flash time. Do not tell the child about steps.
- Keep `max(3, ceil(HP/4)+2)` hearts and the 32-HP ceiling. Add a fourth champion form (26–32 HP) to every family except the Storm Griffin, reusing approved animated art: 15 "Mighty" creatures plus 5 Moon Moths, 5 Acorn Imps, 5 Lantern Wisps and 3 Fern Wolves. Existing IDs and ranges stay. After a win at 32 HP, offer two different families at Same strength.
- Record story-adventure (reading riddle) time from taps, counting gaps up to two minutes and excluding hidden or longer gaps, in the story save. Parents shows it separately; it does not count towards active play, growth, chapter time, the daily bonus or backup.

See [rules and verification](challenge/CHALLENGE_CHAMPIONS_RELEASE.md).

## All-enemy animation and temporary male-mage roster — 30 September 2026

The user accepted the aimed-staff motion, requested the remaining enemy and group animations with low API costs, and explicitly authorized deployment. Only the male Mage is selectable and displayed for now. Preserve every saved hero/gender preference so re-enabling the roster later does not lose it. Use all 20 selected enemy identities across the existing 60 variants and 2/3/5-member groups. Each family has attack, hit, defeat and victory frames. Younger stages reuse the same complete artwork at uniformly smaller sizes to control cost; their old independently enlarged heads are superseded for these sprites. Groups reuse one family asset with independent member state, one target and one committed hit per answer.

Keep the aimed solo staff cast and distinct braced Pip-assisted cast, 1,200 ms feedback and 660 ms impact. No movement runs during reading. Preserve HP ranges, adaptive reading, XP, curriculum, saves and the existing Pages route. Total generation reserve, including prior experiments, must stay below $10; local playback has no API charge. [Release and verification](enemies/ALL_ENEMY_MOTION_RELEASE.md).

## Fight artwork correction — 3 October 2026

The hero must have clean transparent edges without a blue keying fringe, both at rest and throughout combat animation. Pip must look friendly and neutral outside his own attacks; a determined expression during an attack is allowed. Preserve the approved character identities, motions, growth stages and learner saves.

## Pip B and still-image resolution — 3 October 2026

The user selected mouth/chin alternative B (Natural dragon jaw) for small Pip's friendly resting battle face. Keep his existing attack and return-to-neutral behavior. Audit still-image source dimensions and improve the visibly soft campaign imagery while preserving the established scene subjects, map controls and saves. Seven standalone map files replace full-screen atlas enlargement; six enhanced scenes also replace the same low-resolution images in chapter presentations.


## Fight companion and riddle feedback — approved 5 October 2026

Keep the collected animal visibly separate from the hero and Pip during battles, including landscape. Remove the persistent “On your side” and shield-explanation captions beneath it; retain the name and the existing protection event. Correct creature-riddle submissions show a persistent large checkmark, “Correct!” and checked answer cards; ordering answers also highlight the completed sequence. Bring the feedback into view and keep the explicit Continue action. Assisted reveals say “Answer revealed”, preserving first-answer and help evidence. Existing saves, artwork, combat and reward rules remain.


## Companion size and riddle usability — approved 6 October 2026

The battle animal must be sized between Pip and the hero, with no visible title/caption underneath. Keep separate character lanes. Number answer options display their label once. Wrong submitted riddles lose one shared quest heart; incomplete answers, hints/listening and worked reveals do not. Duplicate submission without a new selection does not charge again. At zero hearts, explicitly rest and retry the same riddle with the saved maximum hearts, keeping earlier solved clues, first-answer evidence and spent companion protection. Correct answers and revealed solutions put a large next-step button directly in compact success feedback; the old clue/choice section is hidden in this completed view. Retry, help and ordering controls have large touch targets.

Battle and assessment answer words always fit inside their buttons. When the longest of the four words (for example breakfast or playground) would overflow, all four buttons shrink to one shared font size, so a smaller button never hints at the answer. Short-word rounds keep the full size, and the size is recalculated when the screen rotates or the reading font finishes loading.


## Boy-and-book chapter and defeat setback — approved 6 October 2026

The user identified the bottom-right panel of `assets/teaching/core-teaching.webp` as the boy and map-book reference, then explicitly chose replacement of the fifth Forest Lights adventure. Replace The Laughing Vault with The Boy and the Map, using that boy, book and warm painted style in four story scenes. Retain the stable mission ID and old pending puzzle definitions; preserve previous learning and unlocked chapters. Other chapter images are not replaced by this release.

On a reading defeat show a persistent loss screen with the hero and Pip retreating sadly. Creature-quest defeat in either a fight or riddle returns two steps on the eight-step tracker, clamped at the first step. This implementation interprets two parts as one fight plus one riddle (not two pairs). Apply it once on explicit retry, restore four hearts and preserve XP, collection stamps, first-answer evidence and spent companion help. This supersedes same-fight/same-riddle retries. Word trails retains its separate checkpoint rules. New chapter voice lines use the established speech fallback until recorded narration is separately requested.

## Earned lightning feedback — 9 October 2026

Show one brief gold lightning bolt over the answered word immediately after a correct answer qualifies for the existing Quick marker (Core.quickAnswer). The pulse lasts 600 ms, runs alongside existing feedback without delaying the next question, and never previews an answer. Reduced motion uses a stationary brief symbol. Slow, helped, interrupted, incorrect, demo and assessment answers do not earn it; resumed feedback does not replay the reward. No scoring or save rules change.

## Approved creature expansion — 10 October 2026

The user authorized implementing Artus’s final-look ratings, graphics, voice-overs and Creature Book entries, with low compute. This supersedes the earlier review-only restriction for these selections. Artus rated all 184 options: 45 families have a unique highest rating of at least 3/5; Ore Ant is excluded (all four 1/5), with no tie requiring Juna. Preserve the exact selection evidence in `enemies/ARTUS_FINAL_RATINGS.json`.

Register the 45 families, including the white Snow Owl, and prepare four single-creature strength variants each. The Creature Book has 65 entries with existing Met/Clue/Star and companion rules. New entries remain undiscovered and unavailable as teammates until earned in future chapters. Keep the existing 20-family encounter pools, chapters, saves and reward rules unchanged. Use transparent painted atlas cutouts and brief whole-image attack/hit/retreat/celebration movement; no motion during reading. Reuse recorded narration clauses and the approved George voice for new names, lore and encounter lines. New chapter stories, scenes, riddles, placement and unlock/balance work are deferred.


Current standalone update (10 October 2026): the Hidden Atlas now shares the four continuous 4096×2731 River Song maps and their twelve varied questions, with temporary German translations and no voice. Crystal Ferry is unchanged. See [release notes](wimmelbild/SHARED_CONTINUOUS_RELEASE.md).


## Earned shield animal, tablet feedback and capped map time — approved 11 October 2026

Latest parent decisions supersede earlier green-check feedback and map-time rules. Implemented rule details, audio inventory and the proposed vocabulary-aware fourth adventure are in [the iPad follow-up](adventures/ipad-support/DESIGN_AND_AUDIT.md).

Creature quests grant one held shield after eight consecutive independent correct answers, or six consecutive existing Quick answers; help pauses, misses reset. At most one grant per fight and two per quest, surviving retry/reload. Legacy duel shields occupy the held slot. A second chosen met animal represents the earned shield, joins when earned and leaves when consumed. Remember its choice; retain the original companion's separate once-per-quest block and the four-heart/two-step-retreat challenge. Keep separate landscape lanes for all creatures.

Use forest-green, parchment and gold modal feedback after riddle/map answers, including wrong answers and completion. Provide readable next actions, focus containment and no reading-time credit while a popup is open. Raise small fixed UI type to at least 18 CSS px and use larger clue/answer text, assuming a landscape iPad.

Map time is capped at 30 seconds per clue, 90 seconds per map per quest, within the existing riddle-time/daily-boost accounting. Retry/reload cannot refill a clue's cap; existing recorded time remains. Ordinary riddles keep their three-minute cap. Map first solves still earn 50 XP (88 boosted), even after hints/listening; misses/repeat solves grant none. The standalone Atlas has no learner XP/time integration. Fourth-campaign implementation and paid teaching generation remain proposals, not shipped content.

## Parent activity controls and readable dashboard — 11 October 2026

Stories (fox-cub rescue and Dragon path) and the original Word trails campaigns default off for new and existing saves. Parents → Activities & settings has independent switches to restore them. Main creature adventures remain available. Settings only change access: learning evidence, XP, saved battles, cleared chapters and each standalone save are retained. Disabled stories also redirect bookmarked entry points to the main game; the separate shareable Hidden Atlas is unchanged.

The gated parent dashboard now has Overview, Learning details, and Activities & settings sections. Readable typography, narrower paragraphs, responsive cards and expandable rule explanations replace the single long page. All reports, sharing, backup, sound and XP controls remain available.


## Huge standalone expert maps — 14 October 2026

The user requested two huge, very difficult maps with six riddles each and explicitly approved assembling generated sections with image-processing tools. Add these to the standalone Hidden Atlas, retaining the original maps and independent saves. Use dense continuous scenes, cryptic multi-step observation, written answers, English/German coverage and deeper zoom. Keep four lives per map and retained solved riddles on retry. [Implementation and evidence](wimmelbild/expert/RELEASE.md).

## Expert-map search clarity — 14 October 2026

The user’s playtest correction supersedes cryptic expert riddles: difficulty should come from finding objects across the huge picture, not parsing metaphors, arithmetic or guessing malformed details. Each expert map retains six short, direct visual searches with location guidance in optional hints. Repair the flute, market figures and any ambiguous answer artwork. Do not ask players to distinguish cello from violin. Preserve earned progress and lives across clue revisions; clear only pending answer selections. [Revision record](wimmelbild/expert/clarity/RELEASE.md).

## Turtle Race mini-games — 24 October 2026

The user requested a roughly 60-second race in which Pip faces a turtle: read a simple sentence quickly, then tap an answer; wrong answers set Pip back and right answers advance him. Three mechanics are offered so the child can choose and the parent can see which engages him; one is a fight where a slow or wrong answer costs a life and a fast right answer costs the enemy a point. Images and voice-over use minimal compute. Implemented as the standalone, save-independent page `assets/turtle-race/` with Turtle Dash, Flash Dash and Shell Duel, adaptive difficulty and device-local engagement stats. Reuse approved Pip and Brook Turtle art and existing sentence recordings; new narration is limited to short George lines. [Rules, content, cost and checks](turtle-race/RELEASE.md).

The user then asked for an extra button on the Home Screen. The adventure hub shows an always-visible Turtle race button beside the Creature Book, independent of the parent activity switches; it saves before leaving. The Turtle Race picker has a Home link back to the game.

## Turtle Race levels — 25 October 2026

The user asked for different difficulties in all three Turtle Race games, which the child chooses and moves up through slowly so he wins first. This supersedes the automatic between-race adaptation. Each race has five fixed turtles (Sleepy, Little, Brave, Speedy, Champion). Only level 1 starts open; beating the hardest open turtle opens the next. The child picks any open turtle, and the game suggests but never forces the next one. Levels 1–2 are forgiving: short sentences, no slipping back, and extra time and hearts. [Level table and checks](turtle-race/RELEASE.md).

## Turtle Race time in active play — 25 October 2026

The user asked for Turtle Race time to count in active reading time on the general Parents dashboard. Active race time (questions on screen only) is added to "Active play today" and "Total active play", with its own card and daily column. It does not count towards the daily XP boost, and story riddle time keeps its earlier separate treatment.

## Turtle Race mistake pause, expert tiers and heart loss — 25 October 2026

The user asked that a mistake pause the race so the child sees it, and that a lost heart be clearly visible. A wrong or slow answer now freezes the race until "Got it". During the pause the key word is highlighted and the right answer explained.

The user also asked for ten more levels, including expert levels tough for a 10-year-old, answering in different words without reusing the word. This supersedes the five-turtle limit: each race has fifteen turtles in three tiers. Easy 1–5 is unchanged. Hard 6–10 uses core sentences with answers in other words. Expert 11–15 uses new longer sentences with answers in other words. Turtles still open one win at a time, and a parent "Open all turtles" option serves an older player. [Details](turtle-race/RELEASE.md).

## Turtle Race split into main and expert games — 26 October 2026

The child mastered turtles 1–5, but other-words answers were far too hard. This supersedes the 15-turtle ladder in the main game. The BlitzWord Turtle Race has ten turtles: 1–5 as before, and 6–10 with the same rules and a second set of different words. The former levels 6–15 move to a standalone expert game at `assets/turtle-race-expert/` for an older reader, with its own save and no link into BlitzWord. [Details](turtle-race/RELEASE.md).

## Turtle Race: at least 60 minutes of masterable content — 26 October 2026

The user asked for at least 60 minutes of race content the child can master, noting that he masters turtle 5 of a set after several attempts once he knows its words. The main race has four word sets of about 50 recorded sentences. Each set uses the same five-turtle rules, for twenty turtles per race; sets follow curriculum order. Per-set "sentences mastered" (two right answers, latest right) is shown to the child and parents. [Details and time estimate](turtle-race/RELEASE.md).

## Turtle Race sentence milestones follow dashboard retention — 26 October 2026

The user asked that race "mastered" follow the BlitzWord retention concept. Race sentences use the dashboard states New, Learning, Secured, Kept after 7 days and Kept after 30 days. Secured means three separated right answers across two races. Kept means a right answer at least 7 / 30 full days after the last answer. Due sentences return as checks mixed into later races, at most one in four questions. Milestones are never erased by a later miss. [Details](turtle-race/RELEASE.md).

## Turtle Dash answers in other words — 27 October 2026

The child had learned to scan for the one choice that appeared in the sentence. Main-race Turtle Dash now answers in other words at two levels per word set: simple other words for turtles 1–2 (one to four easy words) and short descriptions for turtles 3–5. A right answer never reuses a content word of its sentence. Flash Dash, Shell Duel and the expert race are unchanged. [Details](turtle-race/RELEASE.md).

## Turtle Dash turtles 21–30; replays are not reading time — 27 October 2026

This supersedes the same-morning rewording of Turtle Dash turtles 1–20. Those turtles keep the sentence words. Turtle Dash adds turtles 21–25 with simple other words and 26–30 with short descriptions, across all four word sets. Only races against a turtle not yet beaten count as race reading time; replays are recorded separately and never reach the BlitzWord dashboard. [Details](turtle-race/RELEASE.md).

## Turtle Race opponents by row — 27 October 2026

Each row of five race levels has its own opponent from the approved enemy art: turtle (1–5), hare (6–10), fox (11–15), lynx (16–20), falcon (21–25, Turtle Dash) and leopard (26–30, Turtle Dash); the expert edition races turtles at 1–5 and ravens at 6–10. Every row uses the Sleepy, Little, Brave, Speedy, Champion ladder of names. Rules, sentences, unlocks, saves and reading time do not change. [Details](turtle-race/RELEASE.md).

## Turtle Dash other words use known words — 28 October 2026

Other-words answers in Turtle Dash 21–30 use only words the child already reads: the BlitzWord 200 list and the words of the main-race sentences, questions and choices. These rows ask for 3, 4, 5, 6 and 7 steps and never slip Pip back, because reading other words takes longer. [Details](turtle-race/RELEASE.md).

## Turtle Dash other words: slower ladder of 35 turtles — 28 October 2026

This supersedes the ten other-words turtles. Turtle Dash turtles 21–55 form seven rows that change one thing at a time: two choices, then three; first words, then first and new words, then all four sets; short meanings, then long meanings. Each row starts at two or three steps, rises to at most six, and never slips Pip back. Results on the old turtles 21–30 are dropped once, so the child starts the new ladder at turtle 21. Five more approved creatures take the new rows (bear, seal, owl, otter, stag). [Details](turtle-race/RELEASE.md).

## Quest shields after a lost fight — 28 October 2026

This supersedes "two per quest, surviving retry/reload" from 11 October 2026. A retry after a defeat restores the shield allowance (up to two per attempt, one per fight, one held). After the first lost fight in a quest, five accurate answers in a row or four quick ones earn a shield instead of eight or six. The team animal's once-per-quest block and chapter battle shields are unchanged. [Details](adventures/SHIELD_AFTER_DEFEAT_RELEASE.md).

## Open-word cap — 28 October 2026

At most 15 words may be open (introduced but not yet secured, shown as Learning on the Parents dashboard). At or above 15, no new word opens; turns cycle through due reviews, finishing open words and easier secured words, and new words return below 15. [Details](OPEN_WORD_CAP_RELEASE.md).


## Expert race turtles 11–20 — 29 October 2026

The user asked for more expert levels. This supersedes the ten-turtle expert race. The standalone expert race has twenty opponents per race: 1–10 as before, Master 11–15 with 40 new longer sentences (12 words or more) using rarer words, and Grandmaster 16–20 mixing both long sets with faster clocks. All answers stay in other words, each expert sentence tests a different key word, and the main BlitzWord race is unchanged. [Details](turtle-race/RELEASE.md).

## Shell Duel clock from rounds; expert turtles 21–30 — 30 October 2026

The user found the 60-second Shell Duel clock ran out before a win was possible and asked that duel time follow the number of rounds and the length of a round. This supersedes the fixed 60 s for Shell Duel in both editions: the clock is (shells + hearts − 1) × (question time + 0.65 s), rounded up to 5 s and at least 60 s, so a duel is decided by shells and hearts. Turtle Dash and Flash Dash stay 60-second races. The user also asked for more expert levels: the expert race has 30 opponents, adding Champion 21–25 (40 new sentences of 16 words or more with the hardest words) and Legend 26–30 (all three long sets mixed). [Details](turtle-race/RELEASE.md).

## Playing a finished quest again — 1 November 2026

A replay of a quest whose treasure is already earned never blocks other quests. Outside a running reading fight, choosing any open quest leaves the replay; the earned treasure, stamps, XP and evidence stay. A first attempt still has to be finished or retried before another quest starts. [Details](adventures/QUEST_REPLAY_RELEASE.md).

## Pip's size in fights — 4 November 2026

The user found Pip still very small during fights and asked to fix the size ratio. Small Pip's art now stands about half the hero's height in every battle layout (plain, quest animal, shield animal, both; iPad and phone, landscape and portrait), up from about a quarter in quest fights and about a third elsewhere. Later forms grow by their existing stage scale (Big, Bigger and Ride on Pip reach roughly 55, 62 and 70 % of the hero), which quest fights previously ignored. Pip stands in the front lane beside the hero; the quest and shield animals keep their enlarged widths and stand in a back row. This supersedes the 7 October rule that the battle animal is sized between Pip and the hero; the animal may now appear smaller than Pip. Artwork, attack motion, rules and saves are unchanged.

## Two shields at once — 4 November 2026

The child wants to be able to earn a second shield. This supersedes "one held" from 11 and 28 October 2026. Up to two shields can be held at once, in creature quests and chapter battles alike; quest and duel shields share the two slots. The quest meter keeps running while one is held (still one per fight and two per attempt). A second quest shield stays with the friend already on the team, shown as a ×2 badge, and the friend leaves after the last shield is used. [Details](adventures/TWO_SHIELDS_RELEASE.md).

## Reading clock in the top corner — 4 November 2026

The user asked that the child can see his current active reading time in the top corner of the screen. A small clock (book icon, minutes:seconds) sits in the top-right row beside the game buttons on the home hub, map, quests, Creature Book, teaching, placement check, battles, number duels, results and summaries. It shows today's active play: the same sum as the Parents card "Active play today" (battles, teaching, number duels, placement checks, quest riddles and story quests, plus first-time Turtle Race time). It includes the running time of the question on screen so it ticks while he reads; if that time is later discarded as idle, the clock holds its value rather than stepping back, and Parents keeps the exact figure. It resets each local day. It is hidden on name setup, hero choice, Pip's evolution scene and the Parents dashboard. Rules, XP, the daily boost and saves are unchanged. The Turtle Race and story-pilot pages keep their own screens without the clock.


The user asked on 19 November 2026 for 35 new creatures, each in three styles for Artus to vote on, at most $1 of generation cost. The vote page uses Storybook, Elemental and Champion styles and the October final-look decision rules (Artus decides; Juna only breaks his ties; all below 3/5 excludes). It is artwork review only; chosen creatures enter the game only through a later campaign. [Details](enemies/NEW_CREATURES_VOTE.md).

On 20 November 2026 the user rejected the fal.ai creature sheets as off-style and approved ChatGPT ImageGen pictures (one picture per look, warm painted storybook style on parchment) as the standard for new creature concepts. The vote page shows 13 such creatures.

## Chapters 7 and 8: Pip and the Dark Wizard — 21 November 2026

The parent asked for the next two chapters as one story arc: a dark wizard takes Pip's friend; someone seems to help but leads them into a trap; in the fight the wizard accepts killing his own helper while the hero escapes; the wizard is beaten, but it is unclear if he can come back. Jet is the friend taken (parent's choice). The helper's death is told gently and not shown in pictures.
- Stories are longer than before (about 600 words per quest); questions are harder (why, how, feelings, order, wrong answers using words from the same page). Artus answered 74 of 75 story questions right first time before this change.
- Stretch words: story words Artus does not know yet, other than this quest's battle targets, are marked with a dotted underline and can be tapped to hear them. Battle targets stay unmarked so he reads them himself. Keep marked words few (at most about 7 per 100 words).
- The parent declined more review turns in battles (21 November 2026); new words keep their share. Story reading is the main check of older words.
- Story pictures for this arc come from ChatGPT, kept few: one picture per story part. The eleven creatures Artus chose on 20 November are cut out of his chosen pictures without redrawing.

## Story reading safeguards (6 December 2026)
Parent's decision after Artus rushed through stories (pages left the moment Next unlocked, few gold-word taps, first-try answers down from 71% to 34%):
- A story question earns 50 XP when right the first time and 10 XP after a miss and look-back (more during an XP boost). Every question of a story part right the first time adds a 50 XP careful-reader bonus. Growth stories keep 50 XP per answer. The question screen says that right the first time gives the most XP.
- After a wrong answer the answers stay locked until he has looked at the page again ("Look at page N", then "Back to the question"); closing the dialog no longer allows a guess.
- When Next is pressed within 2 s of unlocking on three new pages in a row, a "Slow down, reader!" message appears and the rest of that story waits 1.5 times as long per page (at most 45 s). A slow turn resets the streak. Each reading record keeps `fastTurns` and `slowed`.

