(function(root){
// Twenty creatures Artus chose on 29 November 2026 (docs/enemies/creature-votes/2026-11-29-votes.json); the parent
// broke the four ties (Dolphin B, Sea Slug A, Cockatoo B, Skunk A). ChatGPT ImageGen pictures, cut out locally with
// docs/enemies/cut-creature.py (rembg isnet-general-use) without redrawing, 512 × 512 RGBA PNG.
// This file adds them to the November roster; load it after approved-20261121/roster.js. Each is first met in
// chapter 9 or 10 (Pip and the Boy in the Ring, Pip and the Secret Garden).
const base=typeof module==='object'&&module.exports?require('../approved-20261121/roster.js'):root.BlitzApprovedEnemies;
const art=id=>({source:'assets/enemies/approved-20261129/'+id+'.png',width:512,height:512,view:[0,0,512,512]});
const make=(id,file,name,title,option,attackMode,lore,description)=>({id,conceptId:null,name,option,title,description,
  reference:'concepts/*-2026112*:'+file+'-'+option+'.png',score:5,availability:'future-chapter',family:id,minHealth:3,maxHealth:5,
  tier:0,count:1,stage:'adult',lore:['This friend comes from a land by the sea.',lore],art:art(file),attackMode,batch:'2026-11-29'});
const entries=[
  make('drum-woodpecker','woodpecker','Drum Woodpecker','Champion Woodpecker','c','melee','It hits old trees with its strong beak, like a little drum.','black and white woodpecker with red cap, green cape and bronze guard'),
  make('spine-echidna','echidna','Spine Echidna','Champion Echidna','c','melee','It has a long nose and a back full of spikes.','brown echidna with a small leather bag and gold bell'),
  make('cape-puffin','puffin','Cape Puffin','Champion Puffin','c','melee','It has an orange beak and a little green cape.','puffin with green cape, leather guard and bag'),
  make('surf-dolphin','dolphin','Surf Dolphin','Elemental Dolphin','b','gust','It jumps over the waves, and the water shines around it.','dark blue dolphin with glowing blue water marks'),
  make('kelp-dugong','dugong','Kelp Dugong','Elemental Dugong','b','gust','It is big and gentle, and green sea plants grow on its back.','pale green dugong with glowing kelp markings'),
  make('blue-swordfish','swordfish','Blue Swordfish','Elemental Swordfish','b','melee','It is as fast as a knife in the sea.','shining blue swordfish with a long silver bill'),
  make('stripe-zebra','zebra','Stripe Zebra','Champion Zebra','c','melee','It has black and white stripes and a brave heart.','zebra with green saddle cloth and bronze guard'),
  make('dusk-hyena','hyena','Dusk Hyena','Storybook Hyena','a','melee','It comes out in the evening, and its laugh is very loud.','spotted brown hyena with a small collar'),
  make('sand-jerboa','jerboa','Sand Jerboa','Storybook Jerboa','a','melee','It jumps across the hot sand on its long back legs.','small sandy jerboa with very long ears and tail'),
  make('dust-saiga','saiga','Dust Saiga','Champion Saiga','c','melee','It has a big soft nose, and it runs in big groups.','saiga antelope with green and bronze harness'),
  make('glow-starfish','starfish','Glow Starfish','Elemental Starfish','b','ember','It has five arms and little stars that shine at night.','purple starfish with sparkles and glowing teal tips'),
  make('coral-slug','sea-slug','Coral Sea Slug','Storybook Sea Slug','a','ember','It is small and soft, and its colours tell everybody to stay away.','orange, white and lilac sea slug with frilly edges'),
  make('puff-skunk','skunk','Puff Skunk','Storybook Skunk','a','gust','It is small and friendly, but do not make it afraid!','black and white skunk with a big tail and a bow'),
  make('tide-hammerhead','hammerhead-shark','Tide Hammerhead','Elemental Hammerhead Shark','b','melee','Its head is long from side to side, like a hammer.','teal hammerhead shark with glowing water marks'),
  make('crystal-stegosaurus','stegosaurus','Crystal Stegosaurus','Elemental Stegosaurus','b','melee','It has big purple stones on its back and a tail with horns.','purple stegosaurus with crystal plates'),
  make('storm-cockatoo','cockatoo','Storm Cockatoo','Elemental Cockatoo','b','gust','It has a yellow crown, and it can talk.','white cockatoo with yellow crest and purple lightning wings'),
  make('leaf-mantis','mantis','Leaf Mantis','Elemental Mantis','b','melee','It stands very still, and it looks like a green leaf.','green mantis with leaf-shaped wings'),
  make('song-cicada','cicada','Song Cicada','Elemental Cicada','b','gust','It sings a loud song on hot summer days.','blue cicada with big glowing purple wings'),
  make('night-kiwi','kiwi','Night Kiwi','Elemental Kiwi','b','ember','It can not fly, and it looks for food at night with its long nose.','round dark red kiwi with tiny gold stars'),
  make('lake-swan','swan','Lake Swan','Champion Swan','c','gust','It swims on the lake without a sound.','white swan with green cape and bronze clasp'),
];
const all=[...(base?.entries||[]),...entries];
const api={entries:all,byId:Object.fromEntries(all.map(e=>[e.id,e])),november:base?.november||[],late:entries};
if(typeof module==='object'&&module.exports)module.exports=api;else root.BlitzApprovedEnemies=api;
})(typeof globalThis!=='undefined'?globalThis:this);
