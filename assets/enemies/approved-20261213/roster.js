(function(root){
// Twelve creatures from Artus's batch 4 vote (docs/enemies/creature-votes/2026-12-13-votes.json, 13 December 2026),
// each the look he chose. Codex pictures (art-queue/creatures-batch4.json), cut out locally with rembg isnet-general-use
// without redrawing (thin frame trimmed, specks under 0.4 % removed), 512 × 512 RGBA PNG.
// They are the animals of chapters 15-16 (A Week with Max, The Song of the Whale) and are first met there; the
// parent asked on 13 December 2026 to mix new creatures in because Artus had met all 96 earlier ones.
// The other twelve chosen creatures (lion, rhino, hippo, giraffe, crocodile, komodo, kangaroo, koala, sloth,
// pterodactyl, ankylosaurus, t-rex) are cut out in this folder too and join when a chapter places them.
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
];
const all=[...(base?.entries||[]),...entries];
const api={entries:all,byId:Object.fromEntries(all.map(e=>[e.id,e])),november:base?.november||[],late:base?.late||[],december:entries};
if(typeof module==='object'&&module.exports)module.exports=api;else root.BlitzApprovedEnemies=api;
})(typeof globalThis!=='undefined'?globalThis:this);
