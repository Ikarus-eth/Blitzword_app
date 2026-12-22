// Chapters 16.75, 17 and 18 picture queue (21 December 2026). Writes art-queue/ch17-18.json for the art/ch17-18 branch.
// Chapter 16.75 (the little chapter before Jet Grows Up) comes first: there Jet is still Big Jet (jet-stage-1), no saddle.
// New animals use the look Artus chose in the batch 4 vote (cut-outs in assets/enemies/approved-20261213/).
// New school characters get a portrait first (lady-gold, mila, kai, dex, old-green-dragon); scenes that show them
// reference the portrait, so the queue holds those scenes back until the portrait is done.
// Usage: node docs/adventures/dark-wizard/make-ch17-18-queue.js art-queue/ch17-18.json
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '../../..');
const D = 'assets/adventures/dark-wizard/';
const animal = n => 'assets/enemies/approved-20261213/' + n + '.png';
const look = {
  lion: 'a golden lion with a huge flowing fiery-gold mane',
  giraffe: 'a slim young giraffe with orange-brown patches and a small red ribbon on her neck',
  rhino: 'a big grey rhino wearing old bronze armour plates and a red saddle cloth',
  hippo: 'a round pink-purple hippo with a pink water-lily flower behind one ear',
  sloth: 'a shaggy brown sloth with a leaf crown and a green fringed shawl with wooden beads',
  crocodile: 'a long olive-green crocodile with yellow eyes',
  komodo: 'a big brown komodo dragon with a red and orange patterned cloth over its back and a long forked tongue',
  kangaroo: 'a red-brown kangaroo with a big pouch',
  koala: 'a soft grey koala with big round fluffy ears and a big black nose, holding a branch of grey-green leaves',
  pterodactyl: 'an orange-brown pterodactyl with big leathery wings and a long thin head',
  ankylosaurus: 'an ankylosaurus with a back of purple crystals like a rock and a club on its tail',
  't-rex': 'a huge red-brown T-Rex with glowing orange cracks along its back, big teeth and very small arms',
};
const refs = { lady: D + 'lady-gold.webp', mila: D + 'mila.webp', kai: D + 'kai.webp', dex: D + 'dex.webp', green: D + 'old-green-dragon.webp',
  max: D + 'max-new.webp', vorn: D + 'vorn.webp', school: D + 'sc-letter-b.webp', hall: D + 'sc-hall-a.webp' };
const portrait = { width: 832, height: 1248, quality: 84 };
const grownJet = ['assets/adventures/jet-grows/jr-hop-b.webp', 'assets/evolution/jet-stage-2.webp'];
const bigJet = ['assets/evolution/jet-stage-1.webp'];
const bird = 'a small grey storm bird, smaller than a hand, with soft cloud-grey feathers and two tiny bright white-blue eyes like little bits of lightning';
const items = [];
const add = (id, prompt, references, mustShow, mustNotShow = [], extra = {}) => {
  const bridge = id.startsWith('bt-'), portraitItem = !!extra.output, noJet = mustNotShow.includes('Jet');
  if (!portraitItem && !noJet) references = [...references, ...(bridge ? bigJet : grownJet)];
  if (bridge && !noJet) prompt += ' Jet is still BIG JET here, exactly like jet-stage-1: no saddle, nobody rides him, smaller than Pip.';
  const animals = Object.keys(look).filter(a => references.includes(animal(a)));
  for (const a of animals) prompt += ` The ${a === 't-rex' ? 'T-Rex' : a} is ${look[a]}, exactly like its reference picture ${a}.png (same colours and clothes), painted in this scene's style, not a copy of its pose.`;
  items.push({ id, out: D + id + '.webp', references, prompt, mustShow, mustNotShow, status: 'pending', attempts: 0, notes: '', ...extra });
};

// Chapter 16.75: Who Takes the Blue Things? (Big Jet, no saddle; Gus, Grandma, Sunny, Oren, Max and the red panda at home).
const panda = D + 'mx-sun-b.webp';
add('bt-cup-a', 'Gus’s farm kitchen in the morning. Gus, the friendly giant farmer in green dungarees and a straw hat, looks under his big kitchen table, very worried; one of his big boots is in his hand. Artus and Jet stand by the open window, where there is only a little rain water. Through the window, far over the sea, a small grey cloud.',
  [], ['Gus the giant looking under a table', 'Artus', 'Jet', 'an open window with no cup', 'a small grey cloud far away'], ['Pip', 'a blue cup']);
add('bt-cup-b', 'Grandma’s garden. Grandma, the old pink dragon, lifts a flower pot and looks under it, wearing old brown glasses. Old Max comes up the hill, out of breath, his empty hands open. Artus sits on the grass, thinking hard, chin in his hand; Jet jumps round and round with joy behind him.',
  [refs.max], ['Grandma the pink dragon looking under a flower pot', 'Max out of breath', 'Artus thinking on the grass', 'Jet jumping'], ['blue glasses', 'blue boat']);
add('bt-sunny-a', 'Grandma’s warm kitchen. Sunny, the little gold baby dragon, sits proudly next to her bed by the fire, which is full of gold things: a gold spoon, gold buttons, a gold key, an old gold watch, gold paper, a gold coin. Artus holds a pencil and a paper list. Jet has fallen over laughing on the floor.',
  [D + 'sk-hatch-a.webp'], ['Sunny next to a bed full of gold things', 'Artus with a pencil and a list', 'Jet on his back laughing'], ['anything blue', 'writing that can be read']);
add('bt-sunny-b', 'Max’s little room in Oren’s tower. The big red panda sleeps on Max’s bed. Jet has just pulled his head out from under the bed, with a sock stuck on his horn. Under the bed: a huge pile of socks. Old Max stands at the door laughing. Artus kneels on the floor, holding up a tiny grey feather from the window.',
  [refs.max, panda], ['red panda asleep on the bed', 'Jet with a sock on his horn', 'lots of socks under the bed', 'Max laughing', 'Artus holding a small grey feather'], ['anything blue']);
add('bt-feather-a', 'The room at the top of Oren’s tower, full of books. Oren, the old wizard in his blue starry robe, holds a tiny grey feather up to his nose, very serious. His pointed hat lies on the table with a small shining sky-blue glass star on its front. Artus and Jet listen. Through the window, far over the sea, the grey cloud.',
  [], ['Oren holding a small grey feather', 'pointed hat with a sky-blue glass star on the table', 'Artus', 'Jet', 'grey cloud through the window'], ['the bird']);
add('bt-feather-b', 'Fields by the sea under a grey sky, rain coming. ' + bird[0].toUpperCase() + bird.slice(1) + ', flies low and fast with a small sky-blue glass star in its mouth, towards an old broken white tower on high black rocks in the sea. Jet flies after it, just too late, as it turns. Artus runs across the field below.',
  [], ['small grey bird with a blue star in its mouth', 'Jet flying after it', 'Artus running', 'old white tower on rocks in the sea'], ['Pip']);
add('bt-trap-a', 'Grandma’s garden at night under the moon. A big blue bowl sits on the garden wall, with a little bell on a long string. Behind the bushes hide Artus, Jet and Sunny; Sunny sleeps on Artus’s foot, and Jet’s long red tail sticks out of the bush like a snake. On the wall next to the bowl sits ' + bird + '.',
  [D + 'sk-hatch-a.webp'], ['blue bowl on a wall with a bell and a string', 'Artus, Jet and Sunny hiding behind a bush', 'Jet’s tail sticking out', 'the small grey bird on the wall'], []);
add('bt-trap-b', 'Grandma’s garden at night. Sunny, the little gold baby dragon, gently holds the small grey storm bird in her two front feet on the garden wall, next to the blue bowl. Artus bends down and talks to the bird kindly; Jet looks over his shoulder. Grandma, the old pink dragon, comes with a light. The bird is ' + bird + '; it looks cold and afraid.',
  [D + 'sk-hatch-a.webp'], ['Sunny holding a small grey bird gently', 'Artus talking to the bird', 'Grandma with a light', 'Jet', 'blue bowl'], []);
add('bt-tower-a', 'The single round room at the top of an old broken white tower by the sea; wind and grey light come through broken windows. In the middle is a big nest made of soft grey clouds. All around it on the floor lie hundreds of blue things: a big blue cup, blue glasses, a little blue wooden boat, a sky-blue glass star, blue buttons, blue shoes, blue glass from the beach, a blue bottle, a blue toy car, dry blue flowers. Artus and Jet look at it all, mouths open.',
  [], ['old round tower room with broken windows', 'big nest of grey clouds', 'hundreds of blue things on the floor', 'Artus and Jet amazed'], ['the bird']);
add('bt-tower-b', 'In the same tower room, seen from above: the blue things lie in long careful rows across the floor, each row going from blue that is almost white to blue that is almost black. Artus kneels and looks along the rows, thinking. Outside the broken window, on the broken roof, sits the small grey storm bird, alone, watching. The bird is ' + bird + '.',
  [D + 'bt-tower-a.webp', D + 'bt-trap-b.webp'], ['blue things in long rows from light to dark', 'Artus kneeling and thinking', 'the small grey bird alone on the broken roof'], ['Pip inside the room']);
add('bt-home-a', 'Gus’s farm kitchen. Gus the giant sits on the floor holding his big blue cup like a baby, very happy, and pours milk for everybody. Pip pushes his big orange head in through the door to get a drink too. Artus and Jet laugh. Grandma wears her blue glasses.',
  [], ['Gus on the floor holding a big blue cup', 'Pip’s head through the door', 'Artus', 'Jet', 'Grandma with blue glasses'], []);
add('bt-home-b', 'Evening on the roof of Oren’s tower. Artus sits between old Max and Oren; Oren’s hat has its sky-blue glass star again. The sun goes down over the sea. Far away at the end of the sky, a grey cloud waits. Max looks at it, worried.',
  [refs.max], ['Artus between Max and Oren on a tower roof', 'sunset over the sea', 'a grey cloud far away', 'blue star on Oren’s hat'], ['the bird', 'Vorn']);

// Reference portraits for the new characters (plain cream background, full body).
add('lady-gold', 'Lady Gold, the head teacher of the School in the Clouds, full body, on a plain warm cream background: a tall, very old woman with white hair in a high bun, a long pale sky-blue dress with gold edges, a slim silver staff in one hand, and a little gold bird sitting on her shoulder. A kind but strict face, like a grandma who is also a queen.',
  [], ['tall old woman full body', 'pale sky-blue dress', 'little gold bird on her shoulder', 'silver staff'], ['any dragon', 'other people'], { output: portrait });
add('mila', 'Mila, a girl of about nine at the School in the Clouds, full body, on a plain warm cream background: long straight black hair, bright curious eyes, a sky-blue school cloak over a white shirt and a grey skirt, her arms full of old books, one pencil behind her ear. She looks clever and very interested in everything.',
  [], ['girl full body', 'long black hair', 'arms full of books', 'sky-blue school cloak'], ['any dragon', 'other people'], { output: portrait });
add('kai', 'Kai, a small, shy boy of about eight at the School in the Clouds, full body, on a plain warm cream background: big ears, red cheeks, short untidy brown hair, a sky-blue school cloak that is a little too big for him, hands deep in his pockets, looking down at the floor.',
  [], ['small boy full body', 'big ears', 'hands in pockets', 'sky-blue school cloak'], ['any dragon', 'other people'], { output: portrait });
add('dex', 'Dex, a tall boy of about ten at the School in the Clouds, full body, on a plain warm cream background: short gold hair, a proud chin, a sky-blue school cloak with the collar up, arms crossed. He looks proud, but there is a little straw from an animal house on his boots.',
  [], ['tall boy full body', 'gold hair', 'arms crossed', 'sky-blue school cloak'], ['any dragon', 'other people'], { output: portrait });
add('old-green-dragon', 'The old green dragon who teaches flying at the School in the Clouds, full body, on a plain warm cream background: a big, very old dark-green dragon with grey whiskers, many old scars, and only one eye (the other eye is closed with an old scar). He sits like a strict old teacher.',
  [], ['old green dragon', 'only one eye'], ['other dragons', 'people'], { output: portrait });

// Chapter 17: The School in the Clouds.
add('sc-letter-a', 'Grandma’s sunny garden in the middle of the day. Artus rides Jet, with Grandma’s old brown saddle, round an apple tree. A big white owl flies over them and lets a blue letter fall right onto Artus’s head; Artus looks up, surprised. Grandma, the old pink dragon with glasses and a yellow scarf, stands at the kitchen door with a cup of tea.',
  [], ['Artus riding Jet with a saddle', 'big white owl', 'blue letter falling on Artus', 'Grandma the pink dragon with a cup'], ['Pip', 'Max', 'writing on the letter']);
add('sc-letter-b', 'High over a white sea of clouds under a blue sky. Artus rides Jet with the saddle. Next to them flies Pip, the big orange dragon, with old Oren and old Max on his back. Ahead, on the biggest cloud, is the School in the Clouds: tall white towers, long white bridges between them, flags of many colours, windows that shine like gold. Far away at the edge of the white sea is one small grey cloud.',
  [refs.max], ['the school on a cloud with towers and bridges', 'Artus on Jet', 'Pip carrying Oren and Max', 'a small grey cloud far away'], ['writing on the flags']);
add('sc-hall-a', 'Inside the big hall of the School in the Clouds, under a high glass roof. In the middle stands the Sky Stone: a stone as big as a door, sky-blue, with a soft light coming out of it. Lady Gold stands by it with her gold bird. A tall boy with gold hair, Dex, points at old Max and shouts; other children in sky-blue school cloaks turn to look. Max looks down at his boots. Near Artus stand Mila with her books and small Kai, who looks at the floor. Oren is next to Max.',
  [refs.lady, refs.dex, refs.mila, refs.kai, refs.max, refs.school], ['big blue glowing Sky Stone', 'Lady Gold', 'Dex pointing at Max', 'Max looking down', 'Mila', 'Kai', 'Artus'], ['Pip', 'Jet']);
add('sc-hall-b', 'Max’s classroom in the afternoon, the door sign shows only a picture of a hammer, no words. Old Max sits at a big wooden table full of pieces of wood and tools. Small Kai holds up a little bird he made of wood, with wings and two round eyes, and smiles for the first time. Artus holds up his own wooden bird, which is a lot worse, and laughs. Through the window: white clouds.',
  [refs.max, refs.kai], ['Max at a table with tools', 'Kai holding a small wooden bird and smiling', 'Artus with a worse wooden bird'], ['magic light', 'Jet', 'Pip']);
add('sc-gone-a', 'Early morning in the big hall. Lady Gold, her face white, points at a hole as big as an egg in the side of the blue Sky Stone; a little blue dust lies on the floor below it. Children stand around in night clothes, worried. Mila looks at the hole. At the very back, small Kai stands in his night clothes with his hands deep in his pockets. Through the big window, the tops of the towers are in the clouds.',
  [refs.lady, refs.mila, refs.kai, refs.hall], ['Sky Stone with a hole', 'blue dust on the floor', 'Lady Gold', 'children in night clothes', 'Kai at the back with hands in pockets'], ['Dex', 'Max', 'Jet']);
add('sc-gone-b', 'Evening on the roof of the School in the Clouds. Artus, Jet and Mila sit together; Mila writes clues in a book on her legs, Jet puts his big head close to look. Far away, the grey cloud is bigger now and closer, darker at its edges.',
  [refs.mila, refs.school], ['Artus', 'Jet', 'Mila writing in a book', 'a big grey cloud in the distance'], ['writing that can be read', 'Pip']);
add('sc-library-a', 'The school library at night: books from the floor to the high roof, a moving staircase. Artus and Mila, in their socks, hide behind a tall bookshelf with a big blue book. A small figure in a long grey coat, with a hat pulled down so the face cannot be seen, walks past them carrying a little light; a blue glow comes from its coat pocket.',
  [refs.mila], ['Artus and Mila hiding behind a bookshelf', 'small figure in a long grey coat and hat, face hidden', 'blue glow from a pocket'], ['the face of the figure', 'Jet', 'writing on the books']);
add('sc-library-b', 'Night at the School in the Clouds. Jet lies awake on the roof of the hall, watching. Across from him is a tall tower; at the fourth window from the top, which has broken glass at the top, a small hand holds out something blue and glowing. The little grey storm bird from bt-trap-b takes it. Far away, the grey cloud waits under the moon.',
  [refs.school, D + 'bt-trap-b.webp'], ['Jet on a roof at night', 'a window with broken glass', 'a little grey bird taking something blue from a hand'], ['the face of the person at the window', 'Artus']);
add('sc-dex-a', 'Inside the warm animal house at the bottom of the school, at night, lit by a lamp. Dex sits on an old chair by a little pool and gives a big bottle of milk to Button, a baby hippo, singing softly to her. Around them: the old lion, sleeping on the grass, with a little grey in the gold around his face, a giraffe whose head goes out of a window in the roof, and a big rhino. Artus and Mila peek round the door. Button is a baby, much smaller than the hippo in her reference.',
  [refs.dex, refs.mila, animal('hippo'), animal('lion'), animal('giraffe'), animal('rhino')], ['Dex feeding a baby hippo with a milk bottle', 'old lion', 'giraffe with its head through a roof window', 'rhino', 'Artus and Mila at the door'], ['Jet', 'Kai']);
add('sc-dex-b', 'Oren’s classroom. Cups, books, chairs and Oren’s pointed starry hat fly round and round the room in a circle, like birds. The children in sky-blue cloaks cheer for Kai, who stands in the middle smiling; a little blue light shines through his coat pocket. Artus looks at the blue light. At the door stands old Max, his face white.',
  [refs.kai, refs.max, refs.mila, refs.dex], ['things flying round the room in a circle', 'Kai in the middle', 'blue light through his pocket', 'Max at the door', 'Artus'], ['Jet', 'Pip']);
add('sc-kai-a', 'Max’s classroom in the late afternoon. Small Kai sits on a bench and cries; in his open hand is one little glowing blue piece of stone. Old Max sits next to him, kind and serious, his clean hand on Kai’s shoulder. Artus stands near them. On the table lies a little wooden boat cut in half.',
  [refs.kai, refs.max], ['Kai crying with one glowing blue stone piece in his hand', 'Max sitting next to Kai', 'Artus', 'boat cut in half'], ['Jet', 'Pip', 'Lady Gold']);
add('sc-kai-b', 'Evening, by candlelight, in Max’s classroom. Old Max carefully paints a piece of glass with blue paint so it looks just like a glowing piece of the Sky Stone; a small candle shines behind it. Kai and Artus watch, amazed.',
  [refs.max, refs.kai], ['Max painting a piece of glass blue', 'candle light', 'Kai and Artus watching'], ['magic sparks', 'Jet']);
add('sc-beast-a', 'Animal Day on a big green cloud in front of the School in the Clouds, under a bright blue sky, with flags and a table of cakes. Dex holds Button the baby hippo and sings; the big rhino in armour runs away from a tiny brown mouse held by a very small boy. Above, Artus rides Jet through golden rings of cloud while Jet breathes a ring of green fire; the old green dragon with one eye watches. At the edge of the sky, a black cloud is coming.',
  [refs.dex, refs.green, animal('hippo'), animal('rhino'), refs.school], ['Dex with the baby hippo', 'rhino running from a tiny mouse', 'Artus on Jet flying through gold rings of cloud', 'old one-eyed green dragon', 'black cloud coming'], ['Vorn', 'writing on the flags']);
add('sc-beast-b', 'The School in the Clouds has just come down flat on the sea with a huge splash; water goes up around the white towers, but the school is in one piece and floats like a boat. Pip and Jet hold up two towers. Lady Gold and Oren stand on a balcony with their staffs raised. High in the black storm above, Vorn flies away with the big glowing blue Sky Stone in his claws.',
  [refs.lady, refs.vorn, refs.school], ['the school on the sea with a big splash', 'Pip and Jet holding towers', 'Lady Gold and Oren with staffs', 'Vorn flying away with the blue Sky Stone'], ['the school broken into pieces']);

// Chapter 18: Across the Wide Sea.
add('gs-book-a', 'The wet library of the school on the sea, rain running down the windows. Mila sits on the floor next to a pile of old books and holds up a little old book that is grey and soft, like a piece of cloud. Artus, old Max and small Kai listen to her, very serious.',
  [refs.mila, refs.max, refs.kai], ['Mila holding up a small grey book', 'pile of old books', 'Artus', 'Max', 'Kai', 'rain on the windows'], ['writing that can be read', 'Jet', 'Pip']);
add('gs-book-b', 'Morning rain on the wet roof of the school on the sea. Artus sits on Jet with the saddle; old Max and Kai sit on Pip. Dex gives Kai his warm coat. Mila waves. Rubi, the big red queen dragon, with holes in her red wings, puts her head close to Pip. Lady Gold and Oren stand behind the children.',
  [refs.mila, refs.dex, refs.kai, refs.max, refs.lady], ['Artus on Jet', 'Max and Kai on Pip', 'Dex giving Kai a coat', 'Mila waving', 'Rubi the big red dragon'], ['Vorn']);
add('gs-tree-a', 'A hot green rainforest with flowers as big as plates. The oldest tree, as wide as a house, goes up into the green. High on a long branch, a sloth hangs by her feet, head down, asleep. Jet hovers in the air with his nose right next to the sloth’s face. Below, Kai points up; Artus, old Max and big Pip look up from the roots.',
  [animal('sloth'), refs.kai, refs.max], ['huge old tree', 'sloth hanging head down from a branch', 'Jet nose to nose with the sloth', 'Kai pointing', 'Artus', 'Max', 'Pip'], ['crocodile']);
add('gs-tree-b', 'Moonlight in the rainforest under the oldest tree. The sloth has come down and, with her long arms, gives Kai a green leaf with a little silver light in it. Old Max sits very still against the tree. Big orange Pip sleeps like a hill. Jet is asleep with one eye half open. Artus sits up, rubbing his leg.',
  [animal('sloth'), refs.kai, refs.max], ['sloth giving a glowing leaf to Kai', 'Max sitting still', 'Pip asleep', 'Jet', 'Artus', 'moon'], []);
add('gs-river-a', 'A wide, fast brown river at the edge of the forest under a dark storm sky. Grey wolves made of cloud, with eyes like lightning, run out of the trees in the distance. Old Max builds a rough boat of logs tied with long green plants, using his tools; Artus and Kai carry logs; Pip pulls down long plants with his teeth; Jet holds logs with his claws. In the water nearby, only the yellow eyes and back of a crocodile show.',
  [animal('crocodile'), refs.max, refs.kai], ['Max building a log boat', 'Artus and Kai carrying logs', 'Pip and Jet helping', 'storm wolves made of cloud', 'crocodile eyes in the water'], []);
add('gs-river-b', 'In the middle of the fast brown river, Artus, old Max and Kai ride on the back of the big crocodile, holding on, very wet. Kai holds a green glowing leaf high over his head. Pieces of a broken log boat float behind them. Jet and Pip swim after them.',
  [animal('crocodile'), refs.max, refs.kai], ['Artus, Max and Kai on the crocodile’s back', 'Kai holding a glowing leaf high', 'broken boat logs', 'Jet and Pip swimming'], ['storm wolves in the water']);
add('gs-island-a', 'An island of black rock in the evening, smoke rising from a mountain in the middle. On the black sand beach, many komodo dragons lie on the rocks and laugh slowly. The biggest, oldest komodo looks at Jet’s wings with wise old eyes. Jet sits a little apart, sad, a thin green smoke coming from his nose; Artus sits next to him with an arm round his neck. Max, Kai and Pip stand behind.',
  [animal('komodo'), refs.max, refs.kai], ['black sand beach with smoke from a mountain', 'komodo dragons laughing', 'big old komodo', 'Jet sad with green smoke', 'Artus next to Jet'], []);
add('gs-island-b', 'A stormy night on the black island. Jet flies low over the rocks and breathes a warm green and gold fire all round holes full of komodo eggs, keeping the sea water back. Big Pip makes a wall with his body against the waves. Artus and Kai carry eggs up the beach to a high cave. Komodo mothers watch.',
  [animal('komodo'), refs.kai], ['Jet breathing green-gold fire round eggs', 'Pip as a wall against waves', 'Artus and Kai carrying eggs', 'komodo mothers'], []);
add('gs-red-a', 'A red desert under a hot sun: red sand, red rocks, red hills. By a little water hole, a mother kangaroo calls sadly. Her pouch is empty except for a round red stone with a soft light. Artus, old Max and Kai stand with her. High above, Pip and Jet fly over the red hills, looking. Max points to little marks in the sand.',
  [animal('kangaroo'), refs.max, refs.kai], ['red desert', 'mother kangaroo with an empty pouch and a glowing red stone', 'Artus, Max and Kai', 'Pip and Jet flying high', 'small marks in the sand'], ['a baby in the pouch']);
add('gs-red-b', 'Between two big red rocks, Kai comes up out of a deep hole on a rope, covered in red dust, holding a baby kangaroo with big ears and big eyes. Old Max and Artus pull the rope. Behind them, the mother kangaroo jumps very high for joy.',
  [animal('kangaroo'), refs.max, refs.kai], ['Kai coming out of a hole on a rope', 'baby kangaroo in Kai’s arms', 'Max and Artus pulling the rope', 'mother kangaroo jumping high'], []);
add('gs-song-a', 'Night under a sky full of stars, at the edge of the red land, among tall grey-green trees. At the very top of one tree, a koala sings softly with her eyes half closed. Below, Artus, Jet and Pip are fast asleep, and old Max sleeps with his hat over his face. Only Kai sits awake at the bottom of the tree, listening, smiling.',
  [animal('koala'), refs.kai, refs.max], ['koala singing at the top of a tree', 'Artus, Jet, Pip and Max asleep', 'Kai awake at the bottom of the tree', 'stars'], []);
add('gs-song-b', 'A hidden green valley between tall mountains, with huge plants and leaves like hands, under a black storm sky. A pterodactyl flies overhead. Out of the trees comes a huge old T-Rex, roaring. Jet stands in front of Artus with his wings out; big Pip stands in front of everybody. Old Max and Kai are behind them.',
  [animal('t-rex'), animal('pterodactyl'), refs.max, refs.kai], ['T-Rex roaring', 'pterodactyl flying', 'Jet in front of Artus with wings out', 'Pip', 'Max', 'Kai'], []);
add('gs-storm-a', 'In the green valley under a black storm. The old T-Rex roars, and grey storm wolves made of cloud run away up the mountain. A bolt of lightning comes down at Artus, but an ankylosaurus with a back of purple crystals stands in front of him, and the lightning hits its hard back; it just looks a little surprised. Three small T-Rexes hide behind their mother.',
  [animal('t-rex'), animal('ankylosaurus')], ['T-Rex roaring', 'storm wolves running away', 'lightning hitting the ankylosaurus in front of Artus', 'three small T-Rexes'], []);
add('gs-storm-b', 'In the middle of the storm, high in the sky. Vorn, a huge storm dragon who is half made of wind, has the big glowing blue Sky Stone on his chest; his lightning eyes are becoming soft and tired. Artus, riding Jet right up close to Vorn’s nose, holds out a round glowing red stone. On Pip’s back, Kai sings with his eyes closed; old Max sits behind him. A green leaf turns slowly in the wind between them. Pterodactyls fly all round them.',
  [refs.vorn, refs.kai, refs.max, animal('pterodactyl')], ['Vorn with the blue Sky Stone on his chest', 'Artus on Jet holding out a red stone to Vorn', 'Kai singing on Pip with Max', 'green leaf in the wind', 'pterodactyls'], ['fire breath', 'fighting']);

const queue = {
  batch: 'ch17-18',
  for: 'claude/ch17-18-story',
  output: { width: 1248, height: 832, quality: 84 },
  style: 'Picture-book painting for a 7-year-old, in exactly the warm painted style of reference pictures A and B on the reference sheet. Sunny is the little gold baby dragon in sk-hatch-a (a little bigger now). Gus (H) is the friendly giant farmer. Keep every character exactly as in the references; never change faces, colours or proportions. Only the characters named in this picture appear. Do not copy the letters or labels from the reference sheet. Characters: Artus (C) curly ginger hair, red scarf, armour. Pip (D) big orange dragon with brown saddle; flies with big wings with gold edges; Pip is always the biggest dragon. JET in chapters 17 and 18 has grown up: use jr-hop-b and jet-stage-2, NOT the small Jet (E): a red-orange dragon with a cream belly, cream horns, leaf-green wings and amber eyes, big enough to carry Artus, always with Grandma’s old brown saddle, still clearly smaller than Pip. Grandma (F) old pink dragon with glasses and a yellow scarf, always a dragon. Oren (G) old wizard in a blue starry robe and pointed hat, with a staff. RUBI the big red dragon in B, queen of the sky dragons. VORN: use the picture vorn: a huge, long, thin storm dragon, dark blue-grey scales, cold silver eyes, torn wing edge, lightning sparks around his horns; he no longer wears a black stone. MAX: use max-new (white shirt, brown jacket, brown trousers, brown boots, small grey bag), BUT both of his hands are now normal and clean; never paint his hand black. SCHOOL IN THE CLOUDS: once sc-letter-b exists, its towers, bridges and flags look like that picture; the children wear sky-blue school cloaks. New school characters: use their portraits (lady-gold, mila, kai, dex, old-green-dragon). NEW ANIMALS: use the attached creature picture for each new animal. THE STORM BIRD: once bt-trap-b exists, the grey bird looks exactly like it.',
  globalReferences: ['docs/adventures/dark-wizard/references-ch11-12.png'],
  items,
};
for (const it of items) for (const r of it.references) if (!fs.existsSync(path.join(root, r)) && !items.some(x => x.out === r)) throw new Error(it.id + ': missing reference ' + r);
fs.writeFileSync(process.argv[2], JSON.stringify(queue, null, 2) + '\n');
console.log(items.length + ' pictures');
