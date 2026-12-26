// Builds assets/adventures/dark-wizard/campaign.js (chapters 7 and 8) from the reviewed story, questions and glossary.
// Run: node docs/adventures/dark-wizard/build-campaign.js
const fs = require('fs');
const path = require('path');
const story = require('./story-source.js');
const Qs = require('./questions-source.js');
const glossary = require('./glossary-source.js');
const senses = require('./senses-source.js');
// BLITZ_OUT and BLITZ_CHAPTERS (e.g. 7,8,9,10) build a trial copy elsewhere for tests; the default is the live file.
const OUT = process.env.BLITZ_OUT || path.join(__dirname, '../../../assets/adventures/dark-wizard/campaign.js');
const dir = 'assets/adventures/dark-wizard/';

const meta = {
  'dw-storm': { name: 'The Black Smoke', place: 'Grandma’s House', families: ['frost-bison', 'storm-griffin'], goal: 'Find out what is on the roof.', item: 'A piece of black smoke', symbol: 'lamp',
    intro: 'Something is on the roof in the night! Learn the new words, then read part 1.', ending: 'You read part 1! A dark wizard took Jet.' },
  'dw-trail': { name: 'Oren’s Plan', place: 'Oren’s Tower', families: ['red-phoenix', 'snow-owl'], goal: 'Ask Oren for help.', item: 'The silver torch', symbol: 'lamp',
    intro: 'Oren knows about Grax. Learn the new words, then read part 2.', ending: 'You read part 2! The journey to rescue Jet begins.' },
  'dw-jungle': { name: 'The Wild Forest', place: 'The Wild Forest', families: ['sun-tiger', 'guard-okapi'], goal: 'Follow the black smoke.', item: 'Clean blue water', symbol: 'leaf',
    intro: 'The smoke goes into a wild forest. Learn the new words, then read part 3.', ending: 'You read part 3! Sun the tiger showed them the way.' },
  'dw-camp': { name: 'A Young Man at the Camp', place: 'The Sand', families: ['star-camel', 'digger-aardvark'], goal: 'Cross the hot sand.', item: 'A little black stone', symbol: 'star',
    intro: 'There is only sand, everywhere! Learn the new words, then read part 4.', ending: 'You read part 4! Can you believe Rook?' },
  'dw-tunnel': { name: 'The Fire Mountain', place: 'The Fire Mountain', families: ['lava-triceratops', 'crest-cassowary'], goal: 'Go through the secret tunnel.', item: 'A broken chain', symbol: 'stone',
    intro: 'Rook knows a secret tunnel. Learn the new words, then read part 5.', ending: 'You read part 5! The black island is in the sea.' },
  'dw-trap': { name: 'The Trap', place: 'The Black Island', families: ['wave-pelican', 'chest-mimic'], goal: 'Get into the castle.', item: 'The truth about Rook', symbol: 'chest', chapterFinale: true,
    intro: 'A long bridge goes to the castle. Learn the new words, then read the end of chapter 7.', ending: 'You finished chapter 7! But it is a trap…' },
  'wf-room': { name: 'Three Times', place: 'The Trap Room', families: ['cave-troll', 'moss-golem'], goal: 'Get out of the trap.', item: 'A secret door', symbol: 'map',
    intro: 'They are in Grax’s trap! Learn the new words, then read part 1 of chapter 8.', ending: 'You read part 1! The secret stairs go up to the tower.' },
  'wf-stairs': { name: 'Jet in the Tower', place: 'The Secret Stairs', families: ['wind-fish', 'briar-bat'], goal: 'Find Jet in the tower.', item: 'Jet, at last', symbol: 'key',
    intro: 'The stairs go up and up. Learn the new words, then read part 2.', ending: 'You read part 2! Rook wants to help.' },
  'wf-hall': { name: 'The Great Room', place: 'The Great Room', families: ['lantern-wisp', 'ink-raven'], goal: 'Get the black ring.', item: 'A map of the castle', symbol: 'map',
    intro: 'Rook has a plan. Learn the new words, then read part 3.', ending: 'You read part 3! Grax let Rook fall.' },
  'wf-ring': { name: 'The Black Ring', place: 'The Sea Rocks', families: ['reef-octopus', 'gale-falcon'], goal: 'Stop Grax’s big spell.', item: 'Grax’s black ring', symbol: 'water',
    intro: 'Grax is on the sea rocks. Learn the new words, then read part 4.', ending: 'You read part 4! Jet is free.' },
  'wf-home': { name: 'A Party for Jet', place: 'Grandma’s House', families: ['hazel-hare', 'brook-turtle'], goal: 'Take Jet home.', item: 'A gold star', symbol: 'star', finale: true,
    intro: 'It is time to go home! Learn the last words, then read the end of the story.', ending: 'You read the whole story by yourself! But is Grax gone for ever?' },
  // Chapters 9 and 10 (30 November 2026): Max, the boy Grax was, in the black ring; two new creatures per quest.
  'rm-sleep': { name: 'The Boy in the Ring', place: 'Oren’s Tower', families: ['drum-woodpecker', 'spine-echidna'], goal: 'Find out why Oren is ill.', item: 'A ghost boy called Max', symbol: 'lamp',
    intro: 'Oren is ill, and the black ring is in his tower. Learn the new words, then read part 1 of chapter 9.', ending: 'You read part 1! Artus went into the ring with Max.' },
  'rm-school': { name: 'The School by the Sea', place: 'Oren’s Old School', families: ['cape-puffin', 'surf-dolphin'], goal: 'See Max as a boy.', item: 'An ice tree', symbol: 'book',
    intro: 'The ring shows a school from long ago. Learn the new words, then read part 2.', ending: 'You read part 2! Max was the best child in the school, and the most alone.' },
  'rm-storm': { name: 'The Night of the Storm', place: 'The Sand by the Sea', families: ['kelp-dugong', 'blue-swordfish'], goal: 'See what the storm took.', item: 'The black book', symbol: 'water',
    intro: 'A big storm is coming. Learn the new words, then read part 3.', ending: 'You read part 3! Max wanted the black ring.' },
  'rm-sand': { name: 'The Voice in the Sand', place: 'The Dry Land', families: ['stripe-zebra', 'dusk-hyena'], goal: 'Follow Max to the cave.', item: 'The black ring', symbol: 'star',
    intro: 'Max walks for ten days, alone. Learn the new words, then read part 4.', ending: 'You read part 4! Max took the ring.' },
  'rm-name': { name: 'Max or Grax?', place: 'Oren’s Tower', families: ['sand-jerboa', 'dust-saiga'], goal: 'Find out who Max is.', item: 'A name that was lost', symbol: 'key', chapterFinale: true,
    intro: 'The ring took more and more. Learn the new words, then read the end of chapter 9.', ending: 'You finished chapter 9! Max is young Grax, and he took Oren.' },
  'hr-door': { name: 'The Door Under the Sea', place: 'The Old School', families: ['glow-starfish', 'coral-slug'], goal: 'Find a way into the school.', item: 'A stone starfish', symbol: 'stone',
    intro: 'The old school is black and broken. Learn the new words, then read part 1 of chapter 10.', ending: 'You read part 1! The stairs go down under the sea.' },
  'hr-dark': { name: 'The Deep Water', place: 'The Tunnels', families: ['puff-skunk', 'tide-hammerhead'], goal: 'Get through the tunnels.', item: 'A very bad smell', symbol: 'map',
    intro: 'The tunnels are wet and dark. Learn the new words, then read part 2.', ending: 'You read part 2! Something big is behind the door.' },
  'hr-guard': { name: 'The Stone Guard', place: 'The Big Room', families: ['crystal-stegosaurus', 'storm-cockatoo'], goal: 'Get past the stone guard.', item: 'A song of the phoenix', symbol: 'chest',
    intro: 'A bird that can talk knows a secret. Learn the new words, then read part 3.', ending: 'You read part 3! The last door is open.' },
  'hr-ring': { name: 'The Thing the Ring Can’t Take', place: 'The Secret Garden', families: ['leaf-mantis', 'song-cicada'], goal: 'Save Oren from the ring.', item: 'A broken ring', symbol: 'leaf',
    intro: 'Max is waiting in his secret garden. Learn the new words, then read part 4.', ending: 'You read part 4! The ring is broken.' },
  'hr-home': { name: 'A Swan on the Lake', place: 'Grandma’s House', families: ['night-kiwi', 'lake-swan'], goal: 'Take Oren home.', item: 'A piece of cake', symbol: 'star', finale: true,
    intro: 'It is time to go home. Learn the last words, then read the end of the story.', ending: 'You read the whole story by yourself! But who has the last piece of the ring?' },
  // Chapters 11 and 12 (5 December 2026): Little Jet and The Storm King. Creatures from earlier chapters that fit each place;
  // with word fights off they are only met.
  'jg-small': { name: 'Too Small to Fly', place: 'The River', families: ['willow-kingfisher', 'lily-otter'], goal: 'Help Jet fly.', item: 'A wet little dragon', symbol: 'water',
    intro: 'Jet wants to fly like Pip. Read part 1 of chapter 11.', ending: 'You read part 1! Jet will grow, little by little.' },
  'jg-lake': { name: 'Corn on Gus’s Farm', place: 'The Lake', families: ['brook-turtle', 'dam-beaver'], goal: 'Have a hot summer day.', item: 'The best corn in the world', symbol: 'leaf',
    intro: 'It is a hot summer day. Read part 2.', ending: 'You read part 2! Jet can swim.' },
  'jg-hat': { name: 'Oren’s Hat', place: 'Oren’s Tower', families: ['chestnut-squirrel', 'rowan-stag'], goal: 'Learn to make fire.', item: 'A hat with a hole', symbol: 'book',
    intro: 'Oren wants to help Jet with his fire. Read part 3.', ending: 'You read part 3! A mistake is not the end.' },
  'jg-snow': { name: 'Jet Flies Alone', place: 'Grandma’s Hill', families: ['snow-hare', 'snow-owl'], goal: 'Help Grandma.', item: 'A red drink for a cough', symbol: 'lamp',
    intro: 'Snow has fallen in the night. Read part 4.', ending: 'You read part 4! Jet flew alone in the snow.' },
  'jg-sky': { name: 'Eggs in the Nests', place: 'Above the Clouds', families: ['cloud-yak', 'gale-falcon'], goal: 'Visit the sky dragons.', item: 'One hundred eggs', symbol: 'star',
    intro: 'It is spring, and the sky dragons have their eggs. Read part 5.', ending: 'You read part 5! What was in the grey cloud?' },
  'jg-stranger': { name: 'The Gate in the Night', place: 'The White Gate', families: ['mist-leopard', 'hollow-owl'], goal: 'Meet the old grey dragon.', item: 'A secret', symbol: 'key',
    intro: 'An old grey dragon wants to talk to Jet. Read part 6.', ending: 'You read part 6! The gate is open.' },
  'jg-storm': { name: 'Thank You, Little Jet', place: 'The Storm', families: ['storm-griffin', 'ink-raven'], goal: 'Stop the storm.', item: 'A piece of the black ring', symbol: 'stone', chapterFinale: true,
    intro: 'The old grey dragon is not what he seems. Read the end of chapter 11.', ending: 'You finished chapter 11! Vorn has the eggs, and Jet is gone.' },
  'sk-dark': { name: 'Grandma Knows', place: 'Grandma’s Kitchen', families: ['hazel-hare', 'pine-marten'], goal: 'Get out of the storm.', item: 'A cup of hot milk', symbol: 'lamp',
    intro: 'The storm is everywhere. Read part 1 of chapter 12.', ending: 'You read part 1! Grandma knows Vorn.' },
  'sk-past': { name: 'The Night the Egg Fell', place: 'Long Ago', families: ['frost-lynx', 'aurora-elk'], goal: 'Hear Grandma’s story.', item: 'The truth about Pip’s egg', symbol: 'book',
    intro: 'Grandma tells a story from long ago. Read part 2.', ending: 'You read part 2! Vorn’s storm took Pip’s egg.' },
  'sk-search': { name: 'A Bird with News', place: 'Gus’s Farm', families: ['moss-bear', 'cattail-heron'], goal: 'Look for Jet.', item: 'News of Jet', symbol: 'map',
    intro: 'Where is Jet? Read part 3.', ending: 'You read part 3! Jet is on a warm island.' },
  'sk-island': { name: 'Jet Says No', place: 'The Warm Island', families: ['shell-lobster', 'surf-dolphin'], goal: 'Find Jet.', item: 'A banana', symbol: 'leaf',
    intro: 'Follow the sun over the sea. Read part 4.', ending: 'You read part 4! Jet does not want to come.' },
  'sk-cloud': { name: 'Caught', place: 'The Castle of Storms', families: ['lantern-wisp', 'briar-bat'], goal: 'Get into Vorn’s castle.', item: 'A gold egg', symbol: 'chest',
    intro: 'Follow the lightning to Vorn’s castle. Read part 5.', ending: 'You read part 5! Vorn has Pip.' },
  'sk-stars': { name: 'The Dragons in the Stars', place: 'The Warm Island', families: ['wave-pelican', 'glacier-seal'], goal: 'Take the egg to Jet.', item: 'A voice in the stars', symbol: 'star',
    intro: 'Fly all night with the gold egg. Read part 6.', ending: 'You read part 6! The egg is moving.' },
  'sk-hatch': { name: 'Jet Will Try', place: 'The Warm Island', families: ['night-kiwi', 'red-phoenix'], goal: 'See the egg open.', item: 'A baby dragon', symbol: 'star', chapterFinale: true,
    intro: 'The sun is coming up. Read the end of chapter 12.', ending: 'You finished chapter 12! Jet is ready to grow.' },
  // Chapters 13 and 14 (6 December 2026): Jet and the Ninety-Nine Eggs, and The Toy Maker. Creatures from earlier chapters
  // that fit each place; with word fights off they are only met.
  'ne-home': { name: 'Sunny Eats Everything', place: 'Grandma’s Kitchen', families: ['hazel-hare', 'amber-newt'], goal: 'Take Sunny home.', item: 'A bowl of hot sugar', symbol: 'lamp',
    intro: 'Jet is home, and he is bigger now. Read part 1 of chapter 13.', ending: 'You read part 1! A baby’s first fire is strong magic.' },
  'ne-book': { name: 'The Old Book', place: 'Oren’s Tower', families: ['ink-raven', 'moon-moth'], goal: 'Read the Book of the Sky.', item: 'A poem with no ending', symbol: 'book',
    intro: 'Oren has a very old book. Read part 2.', ending: 'You read part 2! Somebody cut out the last page.' },
  'ne-web': { name: 'The Spider’s Secret', place: 'Grandma’s Garden', families: ['gem-spider', 'honey-wasp'], goal: 'Find out how a net holds.', item: 'One true line', symbol: 'leaf',
    intro: 'The rain stops for an afternoon. Read part 3.', ending: 'You read part 3! One line holds all the rest.' },
  'ne-gate': { name: 'The Storm Wolves', place: 'The White Gate', families: ['fern-wolf', 'storm-griffin'], goal: 'Get Rubi out of the net.', item: 'A broken net', symbol: 'key',
    intro: 'Rubi is still in the net by the gate. Read part 4.', ending: 'You read part 4! The queen is free.' },
  'ne-count': { name: 'Ninety-Nine', place: 'The Sky Mountain', families: ['gale-falcon', 'cloud-yak'], goal: 'Count the sky dragons.', item: 'A plan for the eggs', symbol: 'star',
    intro: 'The sky dragons come out of the caves. Read part 5.', ending: 'You read part 5! Eighty dragons wait by the castle.' },
  'ne-knights': { name: 'The Stone Knights', place: 'The Castle of Storms', families: ['snail-knight', 'stone-ram'], goal: 'Get Pip out of the net.', item: 'A gold sun in four quarters', symbol: 'chest',
    intro: 'Stone knights stand on every stair. Read part 6.', ending: 'You read part 6! Pip is free, and the eggs are moving.' },
  'ne-hatch': { name: 'Where Is Vorn?', place: 'The Egg Room', families: ['red-phoenix', 'lantern-wisp'], goal: 'Free the babies.', item: 'A ticket to the city', symbol: 'stone', chapterFinale: true,
    intro: 'The eggs are opening. Read the end of chapter 13.', ending: 'You finished chapter 13! The babies are free, but Vorn took Sunny.' },
  'tm-clue': { name: 'Clues in the Kitchen', place: 'Grandma’s Kitchen', families: ['pine-marten', 'cloak-raccoon'], goal: 'Find out where Vorn went.', item: 'A little gold scale', symbol: 'map',
    intro: 'Who took Sunny? Look for clues. Read part 1 of chapter 14.', ending: 'You read part 1! Jet is a dog now.' },
  'tm-train': { name: 'A Dog on the Train', place: 'The Train', families: ['velvet-shrew', 'echo-lizard'], goal: 'Take the train to the city.', item: 'A piece of cold cloud', symbol: 'lamp',
    intro: 'The train to the city is here. Read part 2.', ending: 'You read part 2! Vorn goes to a toy shop.' },
  'tm-street': { name: 'Dragons in the Window', place: 'The City', families: ['copper-scorpion', 'slate-pangolin'], goal: 'Find the toy shop.', item: 'A gold toy dragon', symbol: 'map',
    intro: 'The city is big and full of people. Read part 3.', ending: 'You read part 3! The toy maker smiled at Artus.' },
  'tm-shop': { name: 'The Toy Maker Knows', place: 'The Toy Shop', families: ['chest-mimic', 'petal-chameleon'], goal: 'Talk to the toy maker.', item: 'A red balloon of storm', symbol: 'chest',
    intro: 'A little bell is on the door. Read part 4.', ending: 'You read part 4! The toy maker is Max.' },
  'tm-zoo': { name: 'The Elephant’s Secret', place: 'The City Zoo', families: ['stripe-zebra', 'sun-tiger'], goal: 'Find Sunny in the zoo.', item: 'A piece of banana', symbol: 'leaf',
    intro: 'It is midnight, and something gold is in the zoo. Read part 5.', ending: 'You read part 5! Vorn took Jet and Sunny.' },
  'tm-den': { name: 'The Last Page', place: 'Under the Toy Shop', families: ['briar-bat', 'quartz-mole'], goal: 'Find the den.', item: 'The last page of the book', symbol: 'book',
    intro: 'Stairs go down under the shop. Read part 6.', ending: 'You read part 6! Fire that is given grows.' },
  'tm-end': { name: 'Sunny’s Birthday', place: 'Grandma’s Garden', families: ['lake-swan', 'night-kiwi'], goal: 'Break the last piece of the ring.', item: 'A little wooden dragon', symbol: 'star', finale: true,
    intro: 'Sunny looks at Jet. Read the end of the story.', ending: 'You read the whole story by yourself! The ring is gone. But where is Vorn?' },
  // Chapters 15 and 16 (10 December 2026): A Week with Max, and The Song of the Whale. Creatures from earlier chapters that fit
  // each place for now; the new creatures from the vote (red panda, gorilla, toucan, penguin, walrus, whale's guards and more) replace
  // them once the vote has chosen their looks and their cut-outs are in a roster.
  'mx-mon': { name: 'The Man in the Tower', place: 'Oren’s Tower', families: ['chestnut-squirrel', 'leaf-red-panda'], goal: 'Help Max tidy his room.', item: 'A little dragon made of wood', symbol: 'lamp',
    intro: 'It is Monday, and Max will not eat or talk. Read part 1 of chapter 15.', ending: 'You read part 1! The red panda ran away from Max.' },
  'mx-tue': { name: 'Soap and Water', place: 'Oren’s Tower', families: ['dam-beaver', 'lily-otter'], goal: 'Help Max wash.', item: 'A piece of white soap', symbol: 'water',
    intro: 'It is Tuesday, and Max has a smell. Read part 2.', ending: 'You read part 2! Max can sing.' },
  'mx-wed': { name: 'The Old Grey Coat', place: 'Oren’s Tower', families: ['snow-owl', 'hazel-hare'], goal: 'Find Max some new things to wear.', item: 'A grey bag with a name on it', symbol: 'key',
    intro: 'It is Wednesday. Max will not give up his old coat. Read part 3.', ending: 'You read part 3! Max slept in his bed.' },
  'mx-thu': { name: 'Boots for Max', place: 'The City Zoo', families: ['vine-orangutan', 'sand-meerkat'], goal: 'Buy Max a jacket and boots.', item: 'A pair of brown boots', symbol: 'map',
    intro: 'It is Thursday. Take the train to the city. Read part 4.', ending: 'You read part 4! The gorilla did not run.' },
  'mx-fri': { name: 'Cake Day', place: 'Grandma’s Kitchen', families: ['rainbow-toucan', 'hazel-hare'], goal: 'Bake a cake with Max.', item: 'A pink cake', symbol: 'star',
    intro: 'It is a rainy Friday, the best day to bake. Read part 5.', ending: 'You read part 5! Fewer pieces, but more friends.' },
  'mx-sat': { name: 'A Boy Who Never Played', place: 'The Park', families: ['lily-otter', 'river-platypus'], goal: 'Take Max to the playground.', item: 'Sand in his boots', symbol: 'leaf',
    intro: 'It is Saturday, the first day of the weekend. Read part 6.', ending: 'You read part 6! Max went down the slide nine times.' },
  'mx-sun': { name: 'Like a Son', place: 'Oren’s Tower', families: ['chestnut-squirrel', 'rowan-stag'], goal: 'Have a happy Sunday.', item: 'A red bike', symbol: 'star', chapterFinale: true,
    intro: 'It is Sunday. Max has a present for Artus. Read the end of chapter 15.', ending: 'You finished chapter 15! The red panda stayed, but Oren fell.' },
  'wh-ill': { name: 'The Long Night', place: 'The Hospital', families: ['snow-owl', 'ruby-hummingbird'], goal: 'Get Oren to the hospital.', item: 'A ride in Gus’s truck', symbol: 'lamp',
    intro: 'Oren will not wake up. Read part 1 of chapter 16.', ending: 'You read part 1! The doctor can’t find what is wrong.' },
  'wh-nurse': { name: 'The Old Nurse', place: 'The Hospital', families: ['lake-swan', 'night-kiwi'], goal: 'Find a way to help Oren.', item: 'A fairy story', symbol: 'book',
    intro: 'An old nurse knows about magic. Read part 2.', ending: 'You read part 2! Look for the old whale.' },
  'wh-ice': { name: 'Over the Sea', place: 'The Ice', families: ['snow-penguin', 'frost-lynx'], goal: 'Fly to the end of the sea.', item: 'A ball of light', symbol: 'map',
    intro: 'Fly all day over the sea. Read part 3.', ending: 'You read part 3! The walrus knows the way.' },
  'wh-water': { name: 'Into the Sea', place: 'Under the Sea', families: ['coral-seahorse', 'glow-jellyfish'], goal: 'Go down into the sea.', item: 'A path of light', symbol: 'water',
    intro: 'Max has to go into the sea. Read part 4.', ending: 'You read part 4! Now they go down alone.' },
  'wh-deep': { name: 'The Deep Dark', place: 'The Deep Sea', families: ['reef-octopus', 'star-manta'], goal: 'Go down to the end of the sea.', item: 'A very low song', symbol: 'stone',
    intro: 'The water is as black as night. Read part 5.', ending: 'You read part 5! They found the whale.' },
  'wh-song': { name: 'A Song for a Song', place: 'The Old Whale’s Home', families: ['pearl-narwhal', 'deep-orca'], goal: 'Ask the old whale for help.', item: 'All of Max’s magic', symbol: 'chest',
    intro: 'Two guards swim out of the dark. Read part 6.', ending: 'You read part 6! Max gave all his magic.' },
  'wh-home': { name: 'Sunday in the Park', place: 'The Park', families: ['lake-swan', 'cape-puffin'], goal: 'Take Max home to Oren.', item: 'A box of toys', symbol: 'star', finale: true,
    intro: 'Is Oren awake? Read the end of the story.', ending: 'You read the whole story by yourself! Max is Max again.' },
  // Chapter 16.75 (21 December 2026): Who Takes the Blue Things?, a short case at home before the letter, written so Artus
  // earns the XP that opens Jet Grows Up before chapter 17. Creatures from earlier chapters that fit each place.
  'bt-cup': { name: 'Gus’s Blue Cup', place: 'Gus’s Farm', families: ['hazel-hare', 'dam-beaver'], goal: 'Look for the blue cup.', item: 'A list of blue things', symbol: 'key',
    intro: 'Blue things are going missing. Read part 1 of the little chapter.', ending: 'You read part 1! Somebody is taking blue things.' },
  'bt-sunny': { name: 'Who Likes Bright Things?', place: 'Grandma’s House', families: ['chestnut-squirrel', 'leaf-red-panda'], goal: 'Look at the list.', item: 'Thirty socks', symbol: 'chest',
    intro: 'Every detective has a list. Read part 2.', ending: 'You read part 2! A cold grey feather.' },
  'bt-feather': { name: 'A Cold Grey Feather', place: 'Oren’s Tower', families: ['ink-raven', 'storm-cockatoo'], goal: 'Find out about the feather.', item: 'A grey feather', symbol: 'book',
    intro: 'Oren knows a lot about birds. Read part 3.', ending: 'You read part 3! The bird is too fast.' },
  'bt-trap': { name: 'A Blue Trap', place: 'Grandma’s Garden', families: ['night-kiwi', 'moon-moth'], goal: 'Catch the bird.', item: 'A blue bowl and a bell', symbol: 'lamp',
    intro: 'A detective has to wait. Read part 4.', ending: 'You read part 4! The bird talks.' },
  'bt-tower': { name: 'The Old Tower on the Rocks', place: 'The Old Tower', families: ['wave-pelican', 'cape-puffin'], goal: 'Find the blue things.', item: 'Rows of blue things', symbol: 'stone',
    intro: 'The bird lives in an old tower by the sea. Read part 5.', ending: 'You read part 5! It is looking for one blue.' },
  'bt-home': { name: 'A Blue Like the Sky', place: 'Oren’s Tower', families: ['gale-falcon', 'hollow-owl'], goal: 'Give everything back.', item: 'Gus’s cup', symbol: 'star', chapterFinale: true,
    intro: 'Give the blue things back. Read the end of the little chapter.', ending: 'You finished the little chapter! Vorn is looking for the Sky Stone.' },
  // Chapters 17 and 18 (21 December 2026): The School in the Clouds, and Across the Wide Sea. The animals of
  // the stories are Artus's batch 4 winners (approved-20261213, registered 22 December 2026); the other quests keep earlier ones.
  'sc-letter': { name: 'A Letter on the Wind', place: 'Grandma’s Garden', families: ['snow-owl', 'hazel-hare'], goal: 'Read the blue letter.', item: 'A letter from the sky', symbol: 'book',
    intro: 'A white owl has a letter for Artus. Read part 1 of chapter 17.', ending: 'You read part 1! You are invited to the School in the Clouds.' },
  'sc-hall': { name: 'The Sky Stone', place: 'The School in the Clouds', families: ['gale-falcon', 'cloud-yak'], goal: 'Meet Lady Gold.', item: 'A white feather', symbol: 'star',
    intro: 'The school is on the biggest cloud. Read part 2.', ending: 'You read part 2! Kai made a bird with his hands.' },
  'sc-gone': { name: 'Something Is Missing', place: 'The Big Hall', families: ['ink-raven', 'moon-moth'], goal: 'Find out what is missing.', item: 'A little blue dust', symbol: 'lamp',
    intro: 'A bell rings and rings in the morning. Read part 3.', ending: 'You read part 3! They think it is Max.' },
  'sc-library': { name: 'The Library at Night', place: 'The Library', families: ['hollow-owl', 'briar-bat'], goal: 'Find the Book of Sky Stones.', item: 'A big blue book', symbol: 'book',
    intro: 'The answer is always in the library. Read part 4.', ending: 'You read part 4! A grey bird comes to a window.' },
  'sc-dex': { name: 'Dex Has a Secret', place: 'The Animal House', families: ['flame-lion', 'bell-giraffe'], goal: 'Follow Dex in the night.', item: 'A bottle of milk', symbol: 'key',
    intro: 'Where does Dex go at night? Read part 5.', ending: 'You read part 5! It is not Dex. But who is it?' },
  'sc-kai': { name: 'Kai’s Pocket', place: 'Max’s Room', families: ['chestnut-squirrel', 'velvet-shrew'], goal: 'Talk to Kai.', item: 'A stone made by hand', symbol: 'chest',
    intro: 'Max knows that blue light. Read part 6.', ending: 'You read part 6! Kai told Lady Gold everything.' },
  'sc-beast': { name: 'Animal Day', place: 'The Green Cloud', families: ['bronze-rhino', 'lily-hippo'], goal: 'Keep the Sky Stone safe.', item: 'A school on the sea', symbol: 'water', chapterFinale: true,
    intro: 'It is Animal Day! Read the end of chapter 17.', ending: 'You finished chapter 17! Vorn has the Sky Stone.' },
  'gs-book': { name: 'The Book of Storms', place: 'The School on the Sea', families: ['wave-pelican', 'glacier-seal'], goal: 'Find a way to stop a storm.', item: 'The Book of Storms', symbol: 'book',
    intro: 'It rains every day. Read part 1 of chapter 18.', ending: 'You read part 1! Find three gifts.' },
  'gs-tree': { name: 'The Oldest Tree', place: 'The Green Forest', families: ['forest-sloth', 'rainbow-toucan'], goal: 'Find the oldest tree.', item: 'A slow leaf', symbol: 'leaf',
    intro: 'Fly across the wide sea. Read part 2.', ending: 'You read part 2! The first gift is a slow leaf.' },
  'gs-river': { name: 'The Brown River', place: 'The River', families: ['river-crocodile', 'lily-otter'], goal: 'Get across the river.', item: 'A boat made by hand', symbol: 'water',
    intro: 'Storm wolves are coming. Read part 3.', ending: 'You read part 3! Nobody says good morning to a crocodile.' },
  'gs-island': { name: 'The Black Island', place: 'The Black Island', families: ['sand-komodo', 'echo-lizard'], goal: 'Keep the eggs safe.', item: 'Warm eggs', symbol: 'stone',
    intro: 'An island of black rock is hot even at night. Read part 4.', ending: 'You read part 4! Jet is a real dragon.' },
  'gs-red': { name: 'The Red Land', place: 'The Red Land', families: ['red-kangaroo', 'star-camel'], goal: 'Find the baby.', item: 'A red stone', symbol: 'star',
    intro: 'Everything is red. Read part 5.', ending: 'You read part 5! The second gift is full of holding.' },
  'gs-song': { name: 'A Very Soft Song', place: 'The Tall Trees', families: ['sleepy-koala', 'sky-pterodactyl'], goal: 'Hear the song to the end.', item: 'A soft song', symbol: 'lamp',
    intro: 'The koala sings all night. Read part 6.', ending: 'You read part 6! What is in the valley?' },
  'gs-storm': { name: 'The Old Ones', place: 'The Valley of Old Things', families: ['crystal-ankylosaurus', 'fire-t-rex'], goal: 'Give Vorn the three gifts.', item: 'The Sky Stone', symbol: 'star', finale: true,
    intro: 'The T-Rex looks at you with one gold eye. Read the end of the story.', ending: 'You read the whole story by yourself! The storm is asleep.' },
  // Chapters 19 to 22 (26 December 2026): one arc about fear and courage. Creatures from earlier chapters that fit each place.
  'mf-drop': { name: 'The Long Drop', place: 'The Green Cloud', families: ['gale-falcon', 'cloud-yak'], goal: 'Practise for the Cloud Race.', item: 'A small red flag', symbol: 'map',
    intro: 'There is a race in ten days. Read part 1 of chapter 19.', ending: 'You read part 1! There are lights on a cloud.' },
  'mf-lights': { name: 'Lights on a Cloud', place: 'The Midnight Fair', families: ['moon-moth', 'dusk-firefly'], goal: 'Find out who plays the music.', item: 'A silver ticket', symbol: 'lamp',
    intro: 'A fair comes at midnight. Read part 2.', ending: 'You read part 2! One fear, one ticket.' },
  'mf-wheel': { name: 'The Great Wheel', place: 'The Midnight Fair', families: ['velvet-shrew', 'honey-wasp'], goal: 'Watch the great wheel.', item: 'A card with gold letters', symbol: 'star',
    intro: 'Dex and Mila want a ticket too. Read part 3.', ending: 'You read part 3! Kai did not knock.' },
  'mf-brave': { name: 'A Very Brave School', place: 'The School in the Clouds', families: ['flame-lion', 'lily-hippo'], goal: 'Find out who is crying.', item: 'A bottle of warm milk', symbol: 'key',
    intro: 'Half the school is not afraid any more. Read part 4.', ending: 'You read part 4! Dex forgot Button.' },
  'mf-oren': { name: 'One More Day', place: 'Oren’s Room', families: ['snow-owl', 'ember-fox'], goal: 'Ask Oren about the fair.', item: 'A line in the mud', symbol: 'book',
    intro: 'Oren knows the Midnight Fair. Read part 5.', ending: 'You read part 5! A hundred and six turns.' },
  'mf-mirror': { name: 'Ten Thousand Bottles', place: 'Merry’s Tent', families: ['glow-jellyfish', 'echo-lizard'], goal: 'Look into the biggest tent.', item: 'Two biscuits', symbol: 'chest',
    intro: 'A detective has to go and look. Read part 6.', ending: 'You read part 6! There is a hard way and an easy way.' },
  'mf-bottle': { name: 'Forty Steps', place: 'The Bridge', families: ['hollow-owl', 'night-kiwi'], goal: 'Tell Jet the truth.', item: 'A bottle with a name on it', symbol: 'stone', chapterFinale: true,
    intro: 'It is the day before the race. Read the end of chapter 19.', ending: 'You finished chapter 19! Jet waited until the sun came up.' },
  'nf-joy': { name: 'Good Morning, World', place: 'The Last Tower', families: ['gale-falcon', 'cape-puffin'], goal: 'Fly with Artus again.', item: 'A red flag', symbol: 'star',
    intro: 'Artus is not afraid of anything now. Read part 1 of chapter 20.', ending: 'You read part 1! No hands held on.' },
  'nf-race': { name: 'Three, Two, One', place: 'The Cloud Race', families: ['bronze-rhino', 'snow-owl'], goal: 'Win the Cloud Race.', item: 'A gold string', symbol: 'map',
    intro: 'The race begins! Read part 2.', ending: 'You read part 2! Kai turned around.' },
  'nf-wing': { name: 'In the Thunder', place: 'The Black Cloud', families: ['storm-griffin', 'briar-bat'], goal: 'Get out of the black cloud.', item: 'A broken board', symbol: 'stone',
    intro: 'There is lightning in the cloud. Read part 3.', ending: 'You read part 3! Jet is hurt, and Artus can’t feel it.' },
  'nf-no': { name: 'A Very Small Word', place: 'The Animal House', families: ['flame-lion', 'bell-giraffe'], goal: 'Say a very hard word.', item: 'The end of a wet scarf', symbol: 'lamp',
    intro: 'Artus wants to go to the fair again. Read part 4.', ending: 'You read part 4! Jet does not feel small.' },
  'nf-kitchen': { name: 'The Kitchen in the Garden', place: 'Grandma’s Garden', families: ['hazel-hare', 'honey-wasp'], goal: 'Take Jet to Grandma.', item: 'A pot of green honey', symbol: 'leaf',
    intro: 'Grandma knows about wings. Read part 5.', ending: 'You read part 5! Grandma told the truth about her wing.' },
  'nf-letter': { name: 'For the Detective', place: 'The Midnight Fair', families: ['ink-raven', 'moon-moth'], goal: 'Read the letter.', item: 'Four clues', symbol: 'book',
    intro: 'There is a letter in Artus’s pocket. Read part 6.', ending: 'You read part 6! Artus wants his fear back.' },
  'nf-leaves': { name: 'When the Sun Comes Up', place: 'The Bridge', families: ['snow-owl', 'willow-kingfisher'], goal: 'Get to the fair before it leaves.', item: 'A cart full of friends', symbol: 'key', chapterFinale: true,
    intro: 'It is the last night of the fair. Read the end of chapter 20.', ending: 'You finished chapter 20! Follow the fair.' },
  'mh-trail': { name: 'Behind the End of the Sky', place: 'The End of the Sky', families: ['wave-pelican', 'hollow-owl'], goal: 'Follow the fair.', item: 'A cold little guide', symbol: 'map',
    intro: 'Who knows the way? Read part 1 of chapter 21.', ending: 'You read part 1! The house began to turn.' },
  'mh-turn': { name: 'The House Is a Puzzle', place: 'The House of Mirrors', families: ['crystal-crab', 'gem-spider'], goal: 'Find the middle of the house.', item: 'A sock from two rooms ago', symbol: 'key',
    intro: 'The rooms go round and round. Read part 2.', ending: 'You read part 2! Pip put down something heavy.' },
  'mh-mila': { name: 'The Gold Room', place: 'The Blue Room', families: ['spine-echidna', 'pine-marten'], goal: 'Find out how the doors open.', item: 'A very small spoon', symbol: 'star',
    intro: 'Mila answers every question in the world. Read part 3.', ending: 'You read part 3! The hiding was heavy, not the spoon.' },
  'mh-stage': { name: 'Max’s Bag', place: 'The Stage', families: ['petal-chameleon', 'leaf-red-panda'], goal: 'Find out what is in the bag.', item: 'A bag for working', symbol: 'chest',
    intro: 'Dex sings, and nobody is there. Read part 4.', ending: 'You read part 4! Now it is a bag for working.' },
  'mh-wall': { name: 'Tom in the Dark', place: 'The White Room', families: ['frost-lynx', 'velvet-shrew'], goal: 'Find Tom.', item: 'A wet face', symbol: 'lamp',
    intro: 'Who is the girl in the glass? Read part 5.', ending: 'You read part 5! Nobody laughed at Jet.' },
  'mh-loud': { name: 'The Last Door', place: 'The Centre', families: ['drum-woodpecker', 'echo-lizard'], goal: 'Open the last door.', item: 'A very big voice', symbol: 'stone',
    intro: 'The last door wants something louder. Read part 6.', ending: 'You read part 6! Merry has Artus’s bottle.' },
  'mh-merry': { name: 'A Present for Bramble', place: 'Merry’s Tent', families: ['briar-bat', 'glow-jellyfish'], goal: 'Talk to Merry.', item: 'A bottle that is not broken', symbol: 'chest', chapterFinale: true,
    intro: 'Grandma knows that face. Read the end of chapter 21.', ending: 'You finished chapter 21! All the fears are out.' },
  'af-cork': { name: 'One Bottle', place: 'The Broken Fair', families: ['lantern-wisp', 'hollow-owl'], goal: 'Take the fear back.', item: 'A cork from a small bottle', symbol: 'stone',
    intro: 'Artus can’t hear the beast. Read part 1 of chapter 22.', ending: 'You read part 1! Until Thursday.' },
  'af-horses': { name: 'What the Beast Said', place: 'Over the Dark Sea', families: ['wind-fish', 'star-manta'], goal: 'Bring the children home.', item: 'Forty horses made of wood', symbol: 'water',
    intro: 'The beast is talking. Read part 2.', ending: 'You read part 2! Somebody has to go first.' },
  'af-tom': { name: 'Three Hard Words', place: 'The School Yard', families: ['snow-owl', 'velvet-shrew'], goal: 'Go first.', item: 'A pencil', symbol: 'book',
    intro: 'Who will be first? Read part 3.', ending: 'You read part 3! I don’t know.' },
  'af-button': { name: 'The Laugh', place: 'The Wet Grass', families: ['lily-hippo', 'bronze-rhino'], goal: 'Make it right with Button.', item: 'A song for a hippo', symbol: 'leaf',
    intro: 'Dex’s fear is waiting for him. Read part 4.', ending: 'You read part 4! It was so short.' },
  'af-cold': { name: 'The Cold One', place: 'The School Yard', families: ['snow-hare', 'aurora-elk'], goal: 'Say it to her face.', item: 'The end of a red scarf', symbol: 'key',
    intro: 'Somebody knows Max’s face. Read part 5.', ending: 'You read part 5! Vorn is awake.' },
  'af-box': { name: 'The Grey Box', place: 'The Bridge', families: ['hazel-hare', 'night-kiwi'], goal: 'Open the last box.', item: 'A cloud with three ears', symbol: 'chest',
    intro: 'What was Vorn afraid of? Read part 6.', ending: 'You read part 6! Merry is old at last.' },
  'af-fly': { name: 'Both Hands', place: 'The Long Drop', families: ['red-phoenix', 'gale-falcon'], goal: 'Go over the edge once more.', item: 'A list with two sides', symbol: 'star', finale: true,
    intro: 'It is spring, and Jet’s wing is ready. Read the end of the story.', ending: 'You read the whole story by yourself! Artus held on, with both hands.' },
};
// ChatGPT pictures, kept few on purpose (parent, 21 November 2026): one picture for each story part.
const checks = require('./word-checks.js');
const questions = (id, which) => Qs[id][which].map(([prompt, page, ...opts], i) => {
  const qid = id + (which === 'mid' ? '-m' : '-q') + (i + 1);
  return { id: qid, prompt, options: opts.map((label, j) => ({ id: String(j), label })), answer: '0', page, ...(checks[qid] ? { word: checks[qid] } : {}) };
});
const chapters = { 7: { id: 'dark-wizard', name: 'Pip and the Dark Wizard', shortName: 'Dark Wizard', prize: 'Rescuer of the Dark Wizard’s Island',
  intro: 'A dark wizard took Jet! Win two fights to learn new words, then read a long story by yourself. Do it twice in every quest.',
  ending: 'You finished chapter 7! But Rook led you into a trap. Read on in chapter 8.' },
  8: { id: 'wizard-fall', name: 'Pip and the Wizard’s Fall', shortName: 'Wizard’s Fall', prize: 'Reader of the Wizard’s Fall',
  intro: 'You are in Grax’s trap! Win two fights to learn new words, then read on. Can you rescue Jet?',
  ending: 'You read the whole story by yourself! Jet is home. But is Grax gone for ever?' },
  9: { id: 'ring-memory', name: 'Pip and the Boy in the Ring', shortName: 'Boy in the Ring', prize: 'Finder of Grax’s Secret',
  intro: 'Oren is ill, and a ghost boy comes out of the black ring. Win two fights to learn new words, then read on.',
  ending: 'You finished chapter 9! Max is young Grax, and he took Oren to the old school.' },
  // Chapter 10 shows Pip flying (30 November 2026), so it opens only after Pip Learns to Fly (needsStage 3).
  10: { id: 'hidden-garden', name: 'Pip and the Secret Garden', shortName: 'Secret Garden', prize: 'Friend of the Boy in the Ring', needsStage: 3,
  intro: 'Max took Oren under the sea. Win two fights to learn new words, then read on. Can you save Oren?',
  ending: 'You read the whole story by yourself! The ring is broken. But who has the last piece?' },
  // Chapters 11 and 12 (5 December 2026): Jet stays little here; his first growth story comes with his own XP.
  11: { id: 'little-jet', name: 'Little Jet', shortName: 'Little Jet', prize: 'Friend of Little Jet', needsStage: 3,
  intro: 'Jet wants to be big like Pip. A year of happy days, and then a stranger at the gate.',
  ending: 'You finished chapter 11! Vorn has the eggs, and Jet flew away into the storm.' },
  12: { id: 'storm-king', name: 'The Storm King', shortName: 'Storm King', prize: 'Finder of Jet', needsStage: 3,
  intro: 'Vorn’s storm is everywhere, and Jet is gone. Can you find him?',
  ending: 'You read the whole story by yourself! Jet is ready to grow up.' },
  // Chapters 13 and 14 (6 December 2026): Jet is Big Jet here, so they wait for his first growth story as well as their pictures.
  13: { id: 'ninety-nine', name: 'Jet and the Ninety-Nine Eggs', shortName: 'Ninety-Nine Eggs', prize: 'Finder of the True Line', needsStage: 3,
  intro: 'Vorn has Pip, Rubi and ninety nine eggs. An old book, a spider and a little fire may be enough.',
  ending: 'You finished chapter 13! The babies are free, but Vorn took Sunny.' },
  14: { id: 'toy-maker', name: 'The Toy Maker', shortName: 'Toy Maker', prize: 'Detective of the City', needsStage: 3,
  intro: 'Who took Sunny? Look for clues, take the train to the city and find the toy maker.',
  ending: 'You read the whole story by yourself! The last piece of the ring is gone. But where is Vorn?'  },
  // Chapters 15 and 16 (10 December 2026): Max and Oren, with new creatures from the vote. Unreleased until their pictures exist.
  15: { id: 'max-week', name: 'A Week with Max', shortName: 'Week with Max', prize: 'Friend of an Old Toy Maker', needsStage: 3,
  intro: 'Max lives in Oren’s tower, and he will not eat or talk. Seven days, seven small steps.',
  ending: 'You finished chapter 15! The red panda stayed with Max, but Oren fell ill.' },
  16: { id: 'whale-song', name: 'The Song of the Whale', shortName: 'Song of the Whale', prize: 'Finder of the Old Whale', needsStage: 3,
  intro: 'Oren’s magic is going out. Only something as old as the sea can help him.',
  ending: 'You read the whole story by yourself! Oren is awake, and Max is Max again.' },
  // Chapter 16.75 (21 December 2026): a short case at home; Pip carries Artus, Jet is not ridden.
  16.75: { id: 'blue-things', name: 'Who Takes the Blue Things?', shortName: 'Blue Things', prize: 'Detective of the Blue Things', needsStage: 3, interlude: true,
  intro: 'Blue things are going missing: a cup, glasses, a boat. A case for detectives.',
  ending: 'You finished the little chapter! A grey cloud waits at the end of the sky.' },
  // Chapters 17 and 18 (21 December 2026): Artus rides Jet with Grandma's saddle, so chapter 17 waits for Jet Grows Up (needsJet 2).
  17: { id: 'cloud-school', name: 'The School in the Clouds', shortName: 'Cloud School', prize: 'Detective of the Cloud School', needsStage: 3, needsJet: 2,
  intro: 'A letter comes on the wind. A month at a school in the sky, and something is missing.',
  ending: 'You finished chapter 17! Vorn has the Sky Stone, and the school is on the sea.' },
  18: { id: 'wide-sea', name: 'Across the Wide Sea', shortName: 'Wide Sea', prize: 'Bringer of the Three Gifts', needsStage: 3,
  intro: 'Three gifts can stop a storm: something slow, something held and something soft.',
  ending: 'You read the whole story by yourself! The storm is asleep, and the sky is blue again.' },
  // Chapters 19 to 22 (26 December 2026): the fair that takes fears. Artus rides Jet, so all of them follow Ride on Jet.
  19: { id: 'midnight-fair', name: 'The Midnight Fair', shortName: 'Midnight Fair', prize: 'Reader of the Midnight Fair', needsStage: 3, needsJet: 2,
  intro: 'A fair comes at midnight. A ticket costs one small fear.',
  ending: 'You finished chapter 19! Artus gave his fear away, and something gold went with it.' },
  20: { id: 'no-fear', name: 'The Boy Who Was Afraid of Nothing', shortName: 'Afraid of Nothing', prize: 'Follower of Four Clues', needsStage: 3, needsJet: 2,
  intro: 'Artus is not afraid any more. That is not as good as it sounds.',
  ending: 'You finished chapter 20! The fair is gone, with all the bottles and forty three children.' },
  21: { id: 'mirror-house', name: 'The House of Mirrors', shortName: 'House of Mirrors', prize: 'Opener of the Last Door', needsStage: 3, needsJet: 2,
  intro: 'Every door is a mirror, and every mirror knows what you hide.',
  ending: 'You finished chapter 21! Ten thousand bottles broke. Artus’s bottle did not.' },
  22: { id: 'all-fears', name: 'The Night of All the Fears', shortName: 'All the Fears', prize: 'Holder On with Both Hands', needsStage: 3, needsJet: 2,
  intro: 'The beast gets bigger when you fight it, and when you run. What is left?',
  ending: 'You read the whole story by yourself! Everybody has something to be afraid of, and something to love.' } };

// Chapters go live when their pictures exist (27 November 2026: chapter 7 first; chapter 8 waits for its 10 pictures;
// chapters 9 and 10, written 30 November 2026: chapter 9 live 30 November, chapter 10 the same day with its pictures;
// chapters 11 and 12, written 5 December 2026, live the same day with their 28 Codex pictures from the art queue).
// chapters 13 and 14, written 6 December 2026 with 30 Codex pictures from the art queue, live 7 December 2026 (parent: release before Jet's growth engine;
// chapter 13 part 1 tells how Jet grew).
// chapters 15 and 16, written 10 December 2026, live 13 December 2026 with 30 Codex pictures (parent: "Deploy"); mx-mon-b was flagged
// (Max's hand) and not kept, so that story shows mx-mon-a until a picture exists.
// chapters 19 to 22, written 26 December 2026, live the same day with 75 Codex pictures (art-queue/ch19-22.json) and their voice (parent: "last pic done. deploy").
const RELEASED = process.env.BLITZ_CHAPTERS ? process.env.BLITZ_CHAPTERS.split(',').map(Number) : [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 16.75, 17, 18, 19, 20, 21, 22];
const picture = (id, s) => fs.existsSync(path.join(__dirname, '../../..', dir + id + '-' + s + '.webp')) ? dir + id + '-' + s + '.webp' : dir + id + '-a.webp';
// Chapters 19 to 22: a picture is on the screen from the first page of its story, so the big moments have their own picture and come in on
// the page where they happen: quest, part, first page, picture letter. Until that picture exists, the first one stays.
const LATER = { 'mf-drop': { mid: [6, 'c'] }, 'mf-brave': { end: [4, 'd'] }, 'mf-oren': { mid: [6, 'c'] }, 'mh-wall': { end: [2, 'd'] }, 'mh-loud': { mid: [6, 'c'] }, 'mh-merry': { end: [5, 'd'] }, 'af-horses': { mid: [6, 'c'] },
  'af-box': { mid: [7, 'c'], end: [6, 'd'] }, 'af-fly': { mid: [6, 'c'], end: [5, 'd'] } };
const pictures = (id, part, pages) => { const first = picture(id, part === 'mid' ? 'a' : 'b'), [from, letter] = LATER[id]?.[part] || [], file = letter && dir + id + '-' + letter + '.webp';
  return pages.map((_, n) => file && n + 1 >= from && fs.existsSync(path.join(__dirname, '../../..', file)) ? file : first); };
const missions = story.quests.filter(q => RELEASED.includes(q.chapter)).map((q, i) => {
  const m = meta[q.id];
  if (!m) throw new Error('No meta for ' + q.id);
  const c = chapters[q.chapter];
  return {
    id: q.id, campaign: c.id, voiceSet: 'dark-wizard', name: m.name, place: m.place, families: m.families, goal: m.goal, item: m.item, symbol: m.symbol,
    intro: m.intro, ending: m.ending, requires: i && story.quests[i - 1].chapter === q.chapter ? [story.quests[i - 1].id] : [],
    ...(m.finale ? { finale: true } : {}), ...(m.chapterFinale ? { finale: true } : {}),
    area: 'dark-ch' + (i + 1), health: q.chapter === 7 ? [10, 12, 13, 15] : q.chapter === 8 ? [12, 13, 15, 16] : q.chapter <= 10 ? [13, 14, 16, 17] : [14, 15, 17, 18],
    mid: { title: q.mid.title, pages: q.mid.pages, stretch: q.mid.stretch, art: pictures(q.id, 'mid', q.mid.pages), questions: questions(q.id, 'mid') },
    story: { title: q.end.title, targets: q.targets, pages: q.end.pages, stretch: q.end.stretch, art: pictures(q.id, 'end', q.end.pages), questions: questions(q.id, 'end') },
    riddles: [],
  };
});
// Covers reuse a quest picture (no extra ChatGPT pictures).
const covers = { 7: ['dw-storm-b', 'Grax the dark wizard at the window at midnight; black smoke takes Jet.'], 8: ['wf-ring-b', 'Pip’s flame breaks Grax’s staff on a black rock in the storm.'],
  9: ['rm-sleep-b', 'A ghost boy comes out of the black ring in Oren’s tower at night.'], 10: ['hr-ring-b', 'Artus holds out his hand to Max in the secret garden; the black ring breaks.'],
  11: ['jg-sky-a', 'Little Jet and Flint race around tall white clouds above the sky.'], 12: ['sk-hatch-a', 'A tiny gold baby dragon looks up at little Jet at sunrise.'],
  13: ['ne-hatch-a', 'Ninety nine baby dragons look up at Jet in the castle of storms.'], 14: ['tm-shop-a', 'Artus and a big black dog look at the toy maker in his shop full of toy dragons.'],
  15: ['mx-sun-b', 'Old Max sits under the big tree by the tower, and the red panda sits next to him.'], 16: ['wh-song-b', 'The old whale looks at Max in the deep sea, and light goes out of his hand.'],
  16.75: ['bt-feather-b', 'The storm bird flies to the old tower by the sea with Oren’s blue star, and Jet flies after it.'],
  17: ['sc-letter-b', 'The School in the Clouds on the biggest cloud, with white towers and long bridges.'], 18: ['gs-storm-b', 'Artus holds out a red stone to Vorn, and Kai sings to the storm.'],
  19: ['mf-lights-a', 'A fair with red and gold tents and a great wheel on a small cloud at midnight.'], 20: ['nf-race-a', 'Children race over the clouds on boards, a rhino screams, and Artus rides Jet.'],
  21: ['mh-turn-b', 'Pip looks into a huge mirror and sees a small dragon alone on a hill.'], 22: ['af-horses-c', 'Wooden horses race over a dark sea at night with laughing children on their backs.'] };
const campaigns = RELEASED.map(n => ({ id: chapters[n].id, name: chapters[n].name, shortName: chapters[n].shortName, scene: dir + covers[n][0] + '.webp',
  coverAlt: covers[n][1],
  ...(chapters[n].needsStage ? { needsStage: chapters[n].needsStage } : {}), ...(chapters[n].needsJet ? { needsJet: chapters[n].needsJet } : {}), ...(chapters[n].interlude ? { interlude: true } : {}), story: true, intro: chapters[n].intro, ending: chapters[n].ending, prize: chapters[n].prize, missions: missions.filter(m => m.campaign === chapters[n].id).map(m => m.id) }));

const src = `(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.BlitzDarkCampaign=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  // Story chapters 7 and 8, Pip and the Dark Wizard (21 November 2026), one story arc in two campaigns.
  // Generated by docs/adventures/dark-wizard/build-campaign.js from the reviewed text. Each quest runs fight, fight,
  // mid story, fight, fight, end story. Stretch words are marked with dots in the reader. One picture per story part.
  const glossary=${JSON.stringify(glossary, null, 0).replace(/\],"/g, '],\n  "')};
  // Meanings for this voice set only, instead of the shared story glossary (senses-source.js).
  const senses=${JSON.stringify(senses, null, 1)};
  const missions=${JSON.stringify(missions, null, 1)};
  const campaigns=${JSON.stringify(campaigns, null, 1)};
  const count=story=>story.pages.flat().join(' ').split(/\\s+/).filter(w=>/[A-Za-z]/.test(w)).length;
  for(const m of missions){m.targets=m.story.targets;
    m.mid={...m.mid,id:'mid',targets:m.targets};m.mid.words=count(m.mid);
    m.story.id='end';
    m.scenes=[m.mid.art[0],m.story.art[0]].map((art,i)=>({art,alt:'Story picture '+(i+1)+' for '+m.name+'.'}));
    m.art=m.mid.art[0];m.artAlt='Artus and Pip: '+m.place+'.';m.endingArt=m.story.art.at(-1);m.endingArtAlt='The end of '+m.name+'.';
    m.story.words=count(m.story);m.stories=[m.mid,m.story];}
  return {campaigns,missions,glossary,senses};
});
`;
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, src);
delete require.cache[OUT];
const data = require(OUT);
console.log('campaigns', data.campaigns.map(c => c.id + ':' + c.missions.length).join(' '), 'words', data.missions.reduce((n, m) => n + m.mid.words + m.story.words, 0),
  'targets', data.missions.reduce((n, m) => n + m.targets.length, 0), 'pictures', data.missions.length * 2);
