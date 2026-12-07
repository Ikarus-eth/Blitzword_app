"""Write art-queue/creatures-batch4.json: 30 new creature species x 3 looks for Artus's vote (7 December 2026).

Usage: python3 docs/enemies/creature-batch4/make-queue.py
None of these species is in the game (96 families on 7 December 2026) or was rejected earlier
(Stick Insect, Nautilus, Ore Ant). Prompt wording follows the 20-21 November ChatGPT batches, except that
the pictures have no caption (the art-queue rule is no text; the vote page labels each look itself).
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
OUT_DIR = 'assets/creature-expansion-batch4-20261207'

# key, name, essential anatomy, A Storybook, B Elemental, C Champion
CREATURES = [
    ('lion', 'Lion', 'Big cat with four paws, full shaggy mane, tufted tail tip, round ears.',
     'Golden coat, warm brown mane, calm proud face, tiny leaf charm on a cord.',
     'Mane of soft sunlight flames, glowing amber eyes, small sparks at the paws.',
     'Natural coat, crimson shoulder cape, bronze sun-shaped chest guard, leather collar with a brass buckle.'),
    ('gorilla', 'Gorilla', 'Great ape walking on knuckles, broad chest, long strong arms, short legs, silver back.',
     'Dark grey fur with a silver back, kind thoughtful eyes, a vine bracelet.',
     'Mossy stone patches on shoulders and forearms, faint green glow from cracks, small pebbles floating nearby.',
     'Natural fur, wide leather belt, bark-brown chest plate with a leaf emblem, wrapped forearms.'),
    ('orangutan', 'Orangutan', 'Ape with very long arms, shaggy orange-red hair, short legs, wide cheek pads optional.',
     'Rusty orange hair, gentle wise face, holding a small green leaf.',
     'Glowing jungle vines wound around the arms, tiny floating seeds of green light.',
     'Natural hair, woven green poncho, bamboo arm guards, small satchel of fruit.'),
    ('rhino', 'Rhino', 'Heavy four-legged body, thick folded grey skin, two horns on the nose, small ears.',
     'Warm grey skin, kind small eyes, a little oxpecker-feather tuft on one ear.',
     'Lava cracks glowing orange along the skin, horn tip glowing like hot coal, wisps of steam.',
     'Natural skin, riveted bronze shoulder plates, red banner cloth on the back, leather harness.'),
    ('hippo', 'Hippo', 'Barrel-shaped body on four short legs, huge head and wide mouth, small ears, tiny tail.',
     'Purple-grey skin with pink cheeks, cheerful face, a water-lily flower behind one ear.',
     'Body made partly of swirling river water, bubbles rising, glowing blue droplets.',
     'Natural skin, wide reed-woven saddle blanket, bronze shell-shaped helmet, rope belt.'),
    ('giraffe', 'Giraffe', 'Very long neck, long thin legs, patchy brown pattern, two small horns (ossicones).',
     'Honey and chestnut patches, long eyelashes, a small bell on a ribbon.',
     'Patches that glow like stars, a soft night-sky shimmer down the neck, tiny star sparks.',
     'Natural coat, embroidered blue neck scarf, light bronze chest guard, small saddle bag.'),
    ('crocodile', 'Crocodile', 'Long low four-legged reptile, long toothy snout, armoured scaly back, thick long tail.',
     'Olive-green scales, sly friendly grin, a reed tied around the tail.',
     'Swamp-mist curling from its back, scales glowing with green marsh light.',
     'Natural scales, bronze ridge armour along the back, leather belly strap, small shell shield on the shoulder.'),
    ('komodo', 'Komodo Dragon', 'Large monitor lizard on four bent legs, long forked tongue, heavy body, long tail. No wings.',
     'Dusty grey-brown scales, alert eyes, forked tongue out, a frangipani flower by its foot.',
     'Volcano-ash scales with glowing orange heat lines, small embers drifting up.',
     'Natural scales, carved wooden armband, woven sash with a red-and-gold pattern, bronze headpiece.'),
    ('meerkat', 'Meerkat', 'Small slim mammal standing up on hind legs, dark eye patches, thin tail used for balance.',
     'Sandy fur, curious face, standing tall on lookout, tiny pebble necklace.',
     'Sand swirling in a little whirlwind around it, glowing gold eyes.',
     'Natural fur, explorer scarf, tiny leather goggles pushed up, brass spyglass on a strap.'),
    ('kangaroo', 'Kangaroo', 'Large hopping marsupial, big hind legs and feet, thick tail, small front paws, upright ears.',
     'Red-brown fur, bright eyes, a joey peeking from the pouch.',
     'Crackling blue lightning around the feet and tail, glowing eyes.',
     'Natural fur, padded leather vest, red sports-style headband, wrapped front paws.'),
    ('koala', 'Koala', 'Round fluffy grey body, big fluffy ears, large dark nose, strong climbing claws.',
     'Soft grey fur, sleepy happy face, hugging a eucalyptus branch.',
     'Glowing mint-green eucalyptus leaves orbiting it, soft green light in the fur.',
     'Natural fur, small green cloak, acorn-cap helmet, leather satchel of leaves.'),
    ('platypus', 'Platypus', 'Flat duck-like bill, webbed feet, flat beaver-like tail, sleek brown fur.',
     'Brown fur, curious face, a small shell held in a webbed foot.',
     'Shimmering water ripples around it, bill and tail edged in glowing blue.',
     'Natural fur, tiny diving helmet, brass buckles, small belt with a pouch.'),
    ('red-panda', 'Red Panda', 'Small fox-sized mammal, red fur, white face markings, long ringed bushy tail.',
     'Bright rust-red fur, cheeky smile, curled ringed tail, tiny bamboo bead bracelet.',
     'Autumn leaves swirling around it, tail tip glowing like an ember.',
     'Natural fur, quilted travel jacket, small bamboo shield on its back, paper lantern on a cord.'),
    ('sloth', 'Sloth', 'Slow tree mammal with long arms, long curved claws, shaggy fur, sleepy face markings.',
     'Shaggy tan fur, smiling sleepy face, hanging from a small branch.',
     'Moss and tiny glowing flowers growing in the fur, fireflies of green light around it.',
     'Natural fur, woven hammock-cloth cape, wooden bead armour, tiny leaf crown.'),
    ('tarsier', 'Tarsier', 'Tiny primate with enormous round eyes, long thin fingers, long thin tail, big ears.',
     'Soft brown fur, huge golden eyes, clinging to a thin twig.',
     'Eyes glowing like two moons, a ring of soft night-light around it, tiny stars.',
     'Natural fur, tiny dark-blue hooded cloak, brass night-lantern on its belt.'),
    ('toucan', 'Toucan', 'Bird with a huge colourful curved beak, black body, white throat, perching feet.',
     'Glossy black feathers, orange-yellow beak, perched on a short branch.',
     'Beak glowing with rainbow light, small bright colour sparks trailing from the wings.',
     'Natural feathers, tiny leather harness, green feathered cap, brass beak ring.'),
    ('flamingo', 'Flamingo', 'Tall pink wading bird, long thin legs, long curved neck, bent beak.',
     'Soft pink feathers, standing on one leg, a tiny shell anklet.',
     'Feathers glowing like a sunset, warm orange-pink light rippling from the wings.',
     'Natural feathers, silky purple sash, light bronze wing guard, feather plume on the head.'),
    ('hummingbird', 'Hummingbird', 'Tiny bird hovering with blurred fast wings, long thin beak, iridescent feathers.',
     'Emerald-green and ruby throat feathers, hovering beside a small flower.',
     'Wings trailing ribbons of shining crystal light, tiny gems sparkling.',
     'Natural feathers, tiny silver chest plate, red cloak streaming, tiny feathered cap.'),
    ('penguin', 'Penguin', 'Upright bird with black back, white belly, flipper wings, orange feet, short beak.',
     'Glossy black and white, round belly, bright eyes, a small woolly scarf.',
     'Frost crystals growing on the flippers, cold blue glow, snowflakes swirling.',
     'Natural feathers, icy-blue padded armour vest, fur-lined hood, small brass whistle.'),
    ('walrus', 'Walrus', 'Huge blubbery body with front flippers, two long white tusks, bristly whiskers.',
     'Warm brown skin, big friendly whiskers, long tusks, a small anchor charm.',
     'Icy-blue glow along the tusks, frost on the whiskers, chunks of floating ice.',
     'Natural skin, captain-style blue coat, brass buttons, knitted sailor hat.'),
    ('mammoth', 'Mammoth', 'Huge elephant-like body with long shaggy fur, long curved tusks, trunk, small ears.',
     'Thick chestnut fur, long curling tusks, gentle eyes, snow on its back.',
     'Glacier ice plates on the shoulders, blue glow inside the tusks, swirling snow.',
     'Natural fur, wooden and bronze tusk caps, woven blanket with a tribal pattern, small bell.'),
    ('narwhal', 'Narwhal', 'Whale with a single long spiral tusk, speckled grey body, flippers and tail flukes.',
     'Speckled grey-white body, long spiral tusk, swimming in a small splash of water.',
     'Tusk glowing like a beam of starlight, aurora colours shimmering along the body.',
     'Natural skin, silver tusk ring, light blue chest plate shaped like a shell, flowing sea-ribbon.'),
    ('orca', 'Orca', 'Black and white whale, tall dorsal fin, white eye patch, flippers and tail flukes.',
     'Shiny black and white body, friendly face, leaping out of a small splash.',
     'Body edged with crashing wave foam, glowing teal lines, swirling water spray.',
     'Natural colours, bronze fin cap, chest harness with a compass, flowing sea-green banner.'),
    ('manta-ray', 'Manta Ray', 'Huge flat diamond-shaped fish with wide wing fins, two head fins, thin tail.',
     'Dark blue back, white belly, gliding gracefully above a few bubbles.',
     'Wing tips glowing with bioluminescent blue patterns, sparkling water trail.',
     'Natural colours, light silver headpiece, embroidered blue wing banners, small shell medallion.'),
    ('seahorse', 'Seahorse', 'Small upright fish with a horse-like head, curled tail, tiny back fin, bony ridges.',
     'Coral-orange with cream spots, curled tail, tiny bubble near the snout.',
     'Body sparkling like pearl, ring of glowing bubbles around it, pink light.',
     'Natural colours, tiny shell helmet, pearl chest plate, small seaweed cape.'),
    ('jellyfish', 'Jellyfish', 'Soft round bell-shaped body, long flowing tentacles, see-through jelly.',
     'Pale lilac see-through bell, soft frilly tentacles, gentle floating pose.',
     'Glowing electric-blue tentacles, soft lightning flickers inside the bell.',
     'Natural jelly, tiny silver crown on the bell, ribbon tentacles with small pearls, shell clasp.'),
    ('anglerfish', 'Anglerfish', 'Deep-sea fish with a big round head, wide toothy mouth, glowing lure on a stalk.',
     'Dark brown body, funny grumpy face, small glowing lure light.',
     'Lure shining like a little star, body covered in glowing blue dots, dark-water mist.',
     'Natural colours, brass deep-sea diving collar, lantern-shaped lure cap, leather fin straps.'),
    ('pterodactyl', 'Pterodactyl', 'Flying reptile with leathery wings, long pointed beak, bony head crest, clawed feet. No feathers.',
     'Rust-brown leathery wings, cream crest, perched with wings half open.',
     'Wings crackling with storm lightning, glowing blue crest, small clouds around it.',
     'Natural skin, bronze crest guard, leather chest harness, red banner ribbons on the wings.'),
    ('ankylosaurus', 'Ankylosaurus', 'Low wide four-legged dinosaur, armoured back plates and spikes, heavy club tail.',
     'Olive and sand-coloured armour plates, small friendly eyes, club tail resting.',
     'Armour plates made of glowing purple crystal, small crystals floating nearby.',
     'Natural plates, bronze rims on the spikes, red-and-gold saddle cloth, leather straps.'),
    ('t-rex', 'T-Rex', 'Big two-legged dinosaur, huge head with many teeth, tiny two-fingered arms, thick tail.',
     'Green-brown scales with a lighter belly, big head, a slightly silly proud grin.',
     'Glowing volcanic cracks along the back, smoke puffing from the nostrils, embers.',
     'Natural scales, bronze head crest helmet, wide leather belt, tiny bracers on the small arms.'),
]

BASE = ('Use case: stylized-concept. Exactly ONE standalone BlitzWord creature selection card, {name} option {letter}, {title}. '
        'Subject: {subject} Essential anatomy: {anatomy} Match the established BlitzWord creature concept series and the attached '
        'look reference: sophisticated warm painted storybook fantasy, fine gouache brushwork, natural animal proportions, '
        'dimensional shading, expressive believable animal eyes, textured natural materials. The attached picture shows only the '
        'painting style, card, lighting and kind of look ({title}); do not copy its animal. Full body three-quarter view facing left, '
        'centered with generous margins and ALL extremities visible. Warm cream parchment background with a restrained thin '
        'botanical border and soft grounding shadow. No landscape or other creatures. No caption or lettering. No humanoid anatomy, '
        'weapons, chibi, anime, plastic 3D, photorealism, cropped parts, excessive armour.')
TITLES = {'a': 'Storybook', 'b': 'Elemental', 'c': 'Champion'}


def main():
    items = []
    for key, name, anatomy, *looks in CREATURES:
        for letter, subject in zip('abc', looks):
            title = TITLES[letter]
            must_show = [f'one whole {name.lower()}, nothing cut off', 'cream parchment card with thin botanical border']
            must_show.append({'a': 'natural painted animal, little or no magic',
                              'b': 'a clear elemental power: ' + subject.split(',')[0].lower(),
                              'c': 'gear or clothing: ' + subject.split(', ', 1)[-1].rstrip('.').lower()}[letter])
            items.append({
                'id': f'{key}-{letter}',
                'out': f'{OUT_DIR}/{key}-{letter}.webp',
                'references': [f'art-queue/references/creature-look-{letter}.webp'],
                'prompt': BASE.format(name=name, letter=letter.upper(), title=title, subject=subject, anatomy=anatomy),
                'mustShow': must_show,
                'mustNotShow': ['a hyena (the reference animal)', 'any caption, label or letters', 'a second creature',
                                'weapons', 'human body or human hands'],
                'status': 'pending',
                'attempts': 0,
                'notes': '',
            })
    queue = {
        'batch': 'creatures-batch4',
        'for': 'claude/creature-vote-batch4 (vote page rebuilt from these pictures; nothing enters the game)',
        'source': 'docs/enemies/creature-batch4/make-queue.py',
        'output': {'width': 1254, 'height': 1254, 'quality': 90},
        'style': ('Creature selection card in exactly the painted style of the attached look reference (Storybook, Elemental or '
                  'Champion), like the earlier BlitzWord creature vote pictures. Draw only the creature named in the prompt. The reference is a '
                  'style example only: this batch has no recurring characters, so the rule that characters match their reference '
                  'does not apply.'),
        'globalReferences': [],
        'items': items,
    }
    dest = ROOT / 'art-queue/creatures-batch4.json'
    dest.write_text(json.dumps(queue, indent=2, ensure_ascii=False) + '\n')
    print(f'{len(CREATURES)} creatures, {len(items)} pictures -> {dest.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
