# Next 1,000 reading words (words 1001–2000)

Research record · 10 December 2026 · **Proposed list.** The words aren't playable yet: they have no sentences, distractors, meanings or voice. Machine-readable list: [NEXT1000_READING.json](../curriculum/NEXT1000_READING.json). Scripts and inputs: [curriculum/next1000](../curriculum/next1000).

## Why now

Chapters 15–16 use the last 53 of the 1,000 words that Artus had not yet met as targets (report of 10 December 2026). New chapters need new target words. The parent asked for the next 1,000, chosen by comparing several independent sources, so that he builds the widest possible reading capacity.

## Method: four independent kinds of evidence

Every candidate is scored against four families of evidence. A word enters the list only if at least **two families** support it.

| Family | Question it answers | Sources |
|---|---|---|
| A. Children's print | Does it appear often in the books children read? | CPB-Lex, a frequency list from 2,146 children's picture books (Green et al.). Top 5,000 word forms, ranked. |
| B. Everyday frequency | Is it common in English in general? | SUBTLEX-US Zipf (film subtitles, a close proxy for spoken English; Brysbaert & New) and wordfreq Zipf (a blend of written and spoken sources; Speer) |
| C. Development | Does a child of about 7–9 know it by ear and know what it means? | Kuperman, Stadthagen-Gonzalez & Brysbaert (2012) age-of-acquisition ratings (31,000 words); Brysbaert & Biemiller (2017) test-based norms, the school grade by which a word's meaning is known |
| D. Teaching lists | Do reading and language programmes for children choose it? | Fry 1000 Instant Words; Dolch 220; England's national curriculum (Year 1 and 2 common exception words, statutory Year 3–4 list); Cambridge Young Learners A1 Movers and A2 Flyers wordlists (written for children aged 6–12 learning English); the parent's original 1,000-word workbook (its 343 words that were set aside in October) |

Score = 0.35 A + 0.20 B + 0.25 C + 0.20 D, plus 0.08 for a form of a word he already has (helped, faster, quietly). Children's print weighs most because the goal is reading books. Development is next, because a word he already knows by ear is the easiest to learn in print. If a word has no developmental data, the other three families are used, scaled to the same range.

Inflected forms (helped, lived, liked, started, worked, happened, carried) take the evidence of their base word. Without this, the teaching lists, which only list base forms, would miss them. These forms are the commonest gap in the 1,000 so far: writing chapters 15–16 kept running into them. Derived forms are linked too (quietly → quiet, unhappy → happy, kindness → kind).

## Editorial rules

- **Already covered:** the current 1,000 words and their -s/-es/-ies forms, because the game treats those as the same word.
- **One plural, one word:** if a plural and its base both qualified, only the base is kept (89 merges, e.g. hours → hour).
- **British forms:** colour, favourite, neighbour, tyre, theatre and pyjamas, as narrated. American words with a British or existing equivalent are dropped: gotten, toward, trash, pants, flashlight, elevator, candy, mama, papa.
- **Excluded for this age and purpose** (229 entries, listed with reasons in `exclude.json`): adult or abstract text words that mostly come from the Fry list, whose source texts were for older pupils (state, nation, company, system, dollars), grammar terms (verb, noun, vowel), and violence (gun, war, kill, slave). died and dead stay, because fairy tales use them.
- **Holidays:** Christmas and Easter stay. North American picture-book holidays are dropped (Thanksgiving, groundhog, leprechaun, Valentine's).
- **Contractions:** 12 are in the list. he'll, she'll, I'd, who's, what's and where's are marked `storyGoldSafe: false`, because the story reader's word key would read them as hell, shell, id, who, what and where. They are fine in word practice but can't be gold words.

## What came out

- 1,000 words: 704 new words, 284 forms of words he already knows, 12 contractions.
- Support: all four families agree on 220 words, three on 518 and two on 262.
- 940 are in the picture-book top 5,000. 508 are on at least one teaching list (Fry 248, Flyers 188, parent workbook 181, Movers 107, national curriculum 69, Dolch 5).
- 869 have an age of acquisition of 7 years or less; 951 have meanings known by grade 4 or earlier.
- The 100 next-best words are kept as `runnersUp` for swaps (fan, desk, sunshine, splash, ambulance, jelly, bubbles, golden …).

## Introduction batches

The batches are in score order, 50 words each, so the most useful words come first. Within and across batches, the order of teaching should still follow spelling patterns and the needs of each story. It isn't a fixed lesson sequence.

1. left, being, might, born, started, helped, mean, working, picked, heart, faster, worked, game, having, used, far, wrong, moved, miss, holding, helping, special, taking, using, job, building, giving, myself, part, lady, falling, mind, waiting, older, growing, asking, loved, written, front, dear, carefully, free, mine, saying, class, riding, needed, bit, line, carried
2. surprised, dance, grown, important, happened, team, eating, longer, liked, course, keeping, earth, wonderful, shopping, point, clothes, smell, save, quietly, singing, check, loud, uncle, trying, bringing, joined, poor, wife, lived, breaking, living, happen, seeing, meeting, drop, covered, slow, quick, pulling, finding, human, fastest, seat, race, learned, forward, starting, wished, skin, noise
3. spoke, visit, size, blow, upon, washed, paint, beat, straight, hurry, wide, captain, pass, least, passed, instead, climbing, cause, helpful, except, age, neck, remembered, able, fair, putting, pushing, crying, cross, since, higher, leaving, washing, showed, planted, christmas, meant, ring, imagine, art, fat, strange, fit, card, letting, fine, sight, shown, past, minute
4. hour, matter, feed, kindness, waited, rose, corner, spread, earlier, bottom, kindly, speaking, stayed, view, surely, busy, believed, circle, oldest, sang, south, finger, laughing, block, missing, add, board, calling, stuck, dropped, named, smaller, dancing, drinking, sooner, greatest, spot, wishing, badly, lit, history, pleased, driving, band, corn, ended, watching, turning, library, knowing
5. either, placed, following, mostly, spend, shoulder, eaten, speed, lift, picking, teach, lasted, changed, colder, winning, though, staying, west, rich, harder, stronger, burn, planting, travel, hoping, cutting, edge, force, chance, rather, storm, stepped, notice, machine, match, string, difficult, useful, watched, fishing, north, unhappy, cleaning, opening, heat, practice, chair, danger, moving, planet
6. answered, sharp, reached, medicine, arrived, interesting, died, further, littlest, colour, cooking, asleep, dreaming, study, lifted, appeared, fear, talked, warming, mix, warmer, roll, loving, cleaned, sounded, east, cooked, reach, list, appear, complete, agree, dressed, glad, safely, explain, language, hoped, sending, headed, difference, address, saved, learning, dreamed, terrible, dead, shape, watered, goodness
7. score, decide, darkness, yourself, raining, tea, famous, thankful, ear, enter, collect, naughty, waved, thanked, standing, actually, arm, exactly, disappear, market, silent, simple, row, sold, fix, parent, weight, repeat, several, highest, movie, stranger, believing, softly, taught, fighting, flat, amazing, showing, begun, leg, exciting, owned, daughter, rise, possible, loudly, nice, danced, entered
8. racing, waving, smiling, arrive, serve, closer, prove, paid, taller, guide, lucky, rolled, tripped, tied, sail, taste, deeply, remembering, science, noticed, rocking, kicked, coffee, quite, soil, coast, handed, deeper, thick, rocked, signed, clock, stopping, chose, shall, telling, counting, beauty, hearing, cannot, die, joining, shouting, farther, catching, sharing, continue, dropping, larger, backed
9. easily, prepare, lying, you'll, changing, hate, popular, strongest, hardest, pool, tie, blew, rained, joy, throwing, hardly, ahead, listened, mile, valley, interested, laid, blanket, fill, grand, saving, counted, missed, differently, continued, exercise, spent, happily, louder, promise, boring, happiness, raised, decided, unkind, suit, added, dried, protect, clearly, breath, i'd, copy, younger, married
10. trained, pizza, measure, lighting, dangerous, planned, track, favourite, repeated, snowing, wondered, interest, heading, breathe, sorry, expect, camping, wouldn't, anger, tallest, shine, insect, jungle, darkest, sticking, describe, finishing, rang, completely, natural, return, scored, touched, wondering, cage, happier, calendar, thrown, probably, club, closing, hunt, visiting, player, passing, century, prize, worn, meal, wearing
11. temperature, filled, kicking, husband, speech, wore, visited, horrible, daddy, date, easier, snowed, agreed, correct, winner, truly, length, dinosaur, final, circled, experience, forgotten, toe, landing, painting, cared, shadow, flag, painted, design, fought, skipped, ringing, fed, circus, unfair, gather, shaped, blowing, disappeared, clown, shorter, chest, offer, pumpkin, downstairs, happening, model, salad, raise
12. losing, stretch, opposite, travelled, perfect, upstairs, glue, planning, training, desert, checked, spotted, raced, wanting, rocket, sudden, melody, flow, brushed, kid, stomach, travelling, sailing, drum, master, explained, frightened, caring, resting, film, bone, happiest, strength, dressing, powerful, sheet, bow, crossed, burned, improve, penguin, feeding, hopping, smelled, hotel, future, knee, slip, sauce, excellent
13. hunting, neighbour, youngest, bored, waking, snowman, accident, searched, twice, instrument, lively, clearing, enjoyed, log, pointing, stage, sailed, forgetting, pointed, costume, vegetable, belt, landed, strawberry, sweater, delicious, beard, cost, solve, turkey, mixed, kiss, prepared, handful, mad, hopped, dreamt, teaching, easter, ordered, spending, burning, traffic, newspaper, sweetest, clever, noon, action, caused, dentist
14. oven, cute, guard, restaurant, possibly, trail, umbrella, invite, nowhere, served, experiment, goal, truth, icing, invent, laying, forever, crossing, cereal, simply, o'clock, bunny, swinging, checking, drawn, cleared, mess, gift, helmet, he'll, hug, panda, forced, pie, police, whistle, artist, dictionary, horn, promised, secretly, cough, gym, luck, pepper, singer, beating, finest, invited, scissors
15. breathing, height, pirate, brushing, hurried, crowded, plain, setting, centre, fixed, distance, enormous, returned, sore, hiding, stuff, brighter, thoughtful, pilot, pound, slowed, belong, airport, blocked, pancake, awoke, smart, lazy, explore, noodles, swung, scary, jam, they'll, lined, tractor, adding, favour, enjoying, angel, tyre, tool, toothpaste, studied, imagined, toothbrush, marks, gathered, eagle, swallowed
16. brain, anyway, comic, envelope, glove, whispering, cartoon, rub, skate, totally, knock, steam, grandson, bite, leading, cheap, causing, cream, pot, spreading, scarf, couple, suggested, worry, entrance, themselves, escaped, gently, hall, none, basement, brightly, grandfather, necklace, reaching, actor, sprang, golf, comb, pain, sir, plastic, bug, spaceship, usual, tears, emptied, tough, trapped, offered
17. soldier, triangle, elbow, upset, woken, factory, clothing, herself, snowball, underwear, slipped, alive, turtle, ugly, magazine, backpack, shelf, belly, parrot, cooler, button, brightest, exit, scale, supermarket, treat, crazy, grandmother, dig, feather, grab, cloudy, kangaroo, bin, tour, blond, hang, mirror, camel, shut, chase, understood, shining, rat, bravely, festival, peace, reply, tower, whatever
18. she'll, bracelet, ordinary, invented, granddaughter, who's, welcome, unusual, expensive, normal, skill, uniform, trust, scare, instant, berries, tight, astronaut, hated, it'll, boom, stretched, bump, tongue, nuts, bunch, shampoo, grabbed, joke, stamp, headache, lips, what's, couch, discovered, swimsuit, museum, suggest, beetle, onto, celebrate, till, steak, borrow, knocked, expected, dust, basket, cheer, proper
19. pyjamas, tortoise, information, shake, boss, coloured, tune, purpose, choice, direction, safety, exact, octopus, fluffy, extra, milkshake, matching, fan, heaven, colourful, organ, original, desk, fixing, conversation, repair, mount, chart, bars, cell, column, tasted, splash, unfriendly, sunshine, luckily, jelly, where's, penny, worth, ambulance, crash, beyond, chat, merry, unit, sports, parade, puzzled, regular
20. yummy, bubbles, furry, replied, goose, southern, scream, frightening, battle, basic, lone, mask, golden, mummy, tape, hanging, engineer, reindeer, spin, arrow, terribly, cattle, kissed, striped, lied, meadow, excuse, you'd, claw, chess, searching, sticky, wise, leader, mention, actual, protecting, invitation, perfectly, closely, colouring, hung, flour, officer, knowledge, pile, evil, readers, theatre, passenger

## Limits

- The CPB-Lex list used is a public copy of the top 5,000 word forms (`williamhoza/personal-website`), not the authors' full dataset; the publisher's files were unreachable in October and again now. Its ranks are relative, and it is drawn largely from North American books.
- SUBTLEX-US and the age-of-acquisition norms are American. Kuperman's ratings come from adults estimating when they learnt a word. The test-based grades describe American pupils who speak English as a first language. Artus is learning English as a German speaker in an international setting, so these figures order the words; they don't predict his level.
- Weights and thresholds are editorial choices. The list is a well-supported selection, not a proven optimum.
- The YLE and national-curriculum lists were read from the official PDFs ([Movers](https://www.cambridgeenglish.org/Images/351850-a1-movers-word-list-2018.pdf), [Flyers](https://www.cambridgeenglish.org/vn/Images/351851-a2-flyers-word-list-2018.pdf), [national curriculum English, Appendix 1](https://assets.publishing.service.gov.uk/media/5a7de93840f0b62305b7f8ee/PRIMARY_national_curriculum_-_English_220714.pdf)) by a summarising web reader; a few entries could be missing.

## Implementation status (10 December 2026, branch `claude/next1000-words`, not released)

The parent asked for all 1,000 to be made playable, not just a first 100.

- Done and tested: 1,000 authored sentences (`curriculum/next1000-sentences.txt`, checked by `scripts/check-next1000-sentences.cjs`: each sentence contains its word, and other words are among the first 1,000 or up to 100 places ahead in this list). `scripts/build-next1000.cjs` compiles distractors, using the same fairness rules as the 800, and spelling or meaning tips into a NEXT1000 block in `content.js`. The output is reproduced byte for byte (`curriculum/next1000-content.json`, `curriculum/next1000-real-options.json`). The parent word map shows batches 9–18. `tests/next1000.test.js` covers it; the tests that counted 1,000 words now expect 2,000.
- **Voice (parent's choice, 11 December):** the free story voice, Kokoro af_heart, for all 1,000 words and their 1,000 example sentences. The first 1,000 keep their own recorded voice. Requests: `docs/adventures/next1000-words/` and `docs/adventures/next1000-sentences/`, made by `scripts/make-next1000-voice-requests.cjs`. They are split because one request would pass the voice workflow's time limit, which was raised to 150 minutes. The clips are recorded on GitHub into `assets/narration/next1000-*`. `assets/narration/next1000-voice.js` makes each clip findable by its plain text, as the word narrator looks words up, and never replaces an existing recording.
- **Save size (parent's choice, 11 December: compact the save):** word tables version 2 in `game-core.js`. Row values are written compactly and losslessly: times as base-36 seconds, battle ids, XP evidence pairs, days, error-position counts, retention counts and weekly 0/1 word maps. Duel and maths logs and the weekly parent evidence use the same rules. The largest daily save in the 90-day simulation is 983,817 characters (was 1,560,452; the limit is 1,000,000). Version 1 saves load unchanged and are written as version 2 at the next save. `tests/compact-v2.test.js` covers exact round trips, old saves, look-alike strings and refusal of damaged values. The margin is small (1.6 %).
- Voice check by ear (11 December): the parent listened to the 19 clips the checker could not confirm and marked you'll, she'll and lone for a redo; 'sees' from chapters 15–16 too. He asked Claude to choose among new takes: the 'exact sounds' takes, recorded into `assets/narration/next1000-fix` (loaded after the others). 49 new words already had a clip in the game's own voice (lone, merry, wore, storm …), and that clip is kept, so 951 words use Kokoro.
- Build `next1000-20261211-r1`. content.js, game-core.js, app.js and index.html have new cache versions.

## Next steps (not done)

1. Parent approves the list or swaps words (runners-up are ready).
2. Content for each batch, written as needed by the chapters, as was done for the 800: a sentence in context, fair distractors, a simple meaning, spelling notes and a voice clip (free Kokoro on GitHub). Chapters 17–18 need about the first 100 words.
3. content.js, progression and save checks; existing learner progress stays untouched.

## Sources

- Green, C., Keogh, K. et al. CPB-Lex, a lexical database from children's picture books; and Green, Keogh & Prout (2024), [The Reading Teacher](https://ila.onlinelibrary.wiley.com/doi/full/10.1002/trtr.2309).
- Brysbaert, M. & New, B. (2009). SUBTLEX-US word frequencies. Data from the LFTK package (PyPI `lftk` 1.0.9).
- Kuperman, V., Stadthagen-Gonzalez, H. & Brysbaert, M. (2012). Age-of-acquisition ratings for 30,000 English words. Data from LFTK.
- Brysbaert, M. & Biemiller, A. (2017). Test-based age-of-acquisition norms for 44 thousand English word meanings. Data from LFTK.
- Speer, R. wordfreq (PyPI `wordfreq`).
- Fry 1000 and Dolch 220: R package `lexicon` (trinker/lexicon).
- Department for Education (2013), National curriculum in England, English Appendix 1: Spelling.
- Cambridge English, Pre A1 Starters, A1 Movers and A2 Flyers wordlists (for exams from 2018).
- BlitzWord original workbook, `curriculum/BLITZWORD_CURRICULUM_200_1000.xlsx`.
