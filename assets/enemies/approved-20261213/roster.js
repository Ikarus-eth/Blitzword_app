(function(root){
// Twelve creatures from Artus's batch 4 vote (docs/enemies/creature-votes/2026-12-13-votes.json, 13 December 2026),
// each the look he chose. Codex pictures (art-queue/creatures-batch4.json), cut out locally with rembg isnet-general-use
// without redrawing (thin frame trimmed, specks under 0.4 % removed), 512 × 512 RGBA PNG.
// They are the animals of chapters 15-16 (A Week with Max, The Song of the Whale) and are first met there; the
// parent asked on 13 December 2026 to mix new creatures in because Artus had met all 96 earlier ones.
// The other twelve chosen creatures joined on 22 December 2026 with chapters 17-18, the animals of those stories. Their
// cut-outs were redone from the Codex originals that day (grabCut seeded by rembg): the first ones had lost the pale
// pterodactyl crest and the lion's tail, and clipped ears and tops.
// Load after approved-20261129/roster.js.
const base=typeof module==='object'&&module.exports?require('../approved-20261129/roster.js'):root.BlitzApprovedEnemies;
const art=id=>({source:'assets/enemies/approved-20261213/'+id+'.png',width:512,height:512,view:[0,0,512,512]});
const make=(id,file,name,title,option,attackMode,lore,description)=>({id,conceptId:null,name,option,title,description,
  reference:'assets/creature-expansion-batch4-20261207/'+file+'-'+option+'.webp',score:5,availability:'future-chapter',family:id,minHealth:3,maxHealth:5,
  tier:0,count:1,stage:'adult',lore:['This friend comes from a land far away.',lore],art:art(file),attackMode,batch:'2026-12-13'});
const entries=[
  make('leaf-red-panda','red-panda','Leaf Red Panda','Storybook Red Panda','a','melee','It sleeps high up in a tree, with its long tail around it.','red panda with a striped tail and a small gold ring on one leg'),
  make('sand-meerkat','meerkat','Sand Meerkat','Storybook Meerkat','a','melee','It stands up on its back legs to watch for danger.','small sand-brown meerkat standing tall'),
  make('vine-orangutan','orangutan','Vine Orangutan','Elemental Orangutan','b','melee','It is very strong, but it is also very kind.','orange orangutan with glowing green vines on its long arms'),
  make('rainbow-toucan','toucan','Rainbow Toucan','Elemental Toucan','b','gust','It loves cake, and it never asks first.','black toucan with a bright rainbow nose'),
  make('river-platypus','platypus','River Platypus','Champion Platypus','c','melee','It has fur and a nose like a duck, and it lays eggs.','brown platypus with goggles, green scarf and a little bag'),
  make('ruby-hummingbird','hummingbird','Ruby Hummingbird','Champion Hummingbird','c','gust','Its wings go so fast that you can not see them.','tiny red and green hummingbird with a red cape and feather hat'),
  make('snow-penguin','penguin','Snow Penguin','Champion Penguin','c','melee','It can not fly, but it swims like a fish.','penguin in a warm blue coat with a white hood'),
  make('coral-seahorse','seahorse','Coral Seahorse','Storybook Seahorse','a','gust','It holds on to the sea grass with its tail.','orange seahorse with a curled tail'),
  make('glow-jellyfish','jellyfish','Glow Jellyfish','Elemental Jellyfish','b','ember','It makes its own light in the dark sea.','see-through blue jellyfish with glowing lines'),
  make('star-manta','manta-ray','Star Manta Ray','Elemental Manta Ray','b','gust','It flies through the water like a bird.','big blue manta ray with little lights on its wings'),
  make('pearl-narwhal','narwhal','Pearl Narwhal','Elemental Narwhal','b','melee','It has one long white tooth, like a sword.','grey narwhal with rainbow light on its skin and one long tooth'),
  make('deep-orca','orca','Deep Orca','Champion Orca','c','melee','It is fast and strong, and it swims with its family.','black and white orca with a gold helmet, belts and a green cape'),
  // Chapters 17-18 (The School in the Clouds, Across the Wide Sea), 22 December 2026.
  make('flame-lion','lion','Flame Lion','Elemental Lion','b','ember','It is old and sleepy, and it likes to lie in the sun.','golden lion with a mane like fire'),
  make('bell-giraffe','giraffe','Bell Giraffe','Storybook Giraffe','a','melee','It eats the best leaves, high up where nobody else can go.','tall spotted giraffe with a red ribbon and a small bell'),
  make('bronze-rhino','rhino','Bronze Rhino','Champion Rhino','c','melee','It is as big as a truck, but it is afraid of a mouse.','big grey rhino with bronze armour and a red cloth'),
  make('lily-hippo','hippo','Lily Hippo','Storybook Hippo','a','melee','It loves water, milk and a quiet song.','round pink hippo with a water lily behind its ear'),
  make('forest-sloth','sloth','Forest Sloth','Champion Sloth','c','melee','It is never in a hurry. It can wait all day.','brown sloth with a green cloth and wooden beads'),
  make('river-crocodile','crocodile','River Crocodile','Storybook Crocodile','a','melee','It has a lot of teeth, and it likes it when you say good morning.','long green crocodile with yellow eyes'),
  make('sand-komodo','komodo','Sand Komodo','Champion Komodo','c','melee','It is a dragon with no wings and no fire.','big brown komodo dragon with a red and gold cloth'),
  make('red-kangaroo','kangaroo','Red Kangaroo','Storybook Kangaroo','a','melee','It carries its baby at the front, and it can jump very far.','red-brown kangaroo with a baby in its pouch'),
  make('sleepy-koala','koala','Sleepy Koala','Storybook Koala','a','melee','It sleeps all day, and it sings all night.','soft grey koala holding a branch'),
  make('sky-pterodactyl','pterodactyl','Sky Pterodactyl','Storybook Pterodactyl','a','gust','It is not a bird and not a dragon, but it can fly.','orange-brown pterodactyl with big wings and a pale crest'),
  make('crystal-ankylosaurus','ankylosaurus','Crystal Ankylosaurus','Elemental Ankylosaurus','b','melee','Its back is as hard as a rock.','ankylosaurus with purple crystals on its back'),
  make('fire-t-rex','t-rex','Fire T-Rex','Elemental T-Rex','b','ember','It has very small arms and a very big voice.','huge brown T-Rex with glowing orange cracks on its back'),
];
const all=[...(base?.entries||[]),...entries];
const api={entries:all,byId:Object.fromEntries(all.map(e=>[e.id,e])),november:base?.november||[],late:base?.late||[],december:entries};
if(typeof module==='object'&&module.exports)module.exports=api;else root.BlitzApprovedEnemies=api;
})(typeof globalThis!=='undefined'?globalThis:this);
