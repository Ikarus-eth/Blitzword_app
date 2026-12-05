// Pip and the Dark Wizard (chapters 7 and 8, 21 November 2026). Original story, no source tale.
// Grax (a dark wizard) and Rook (his helper) are original characters. Jet, Grandma, Oren and Gus come from earlier stories.
// Story arc set by the parent: a dark wizard takes Pip's friend; someone seems to help but leads them into a trap;
// in the fight the wizard lets his own helper be lost so that he can stop Artus, and Artus escapes; Grax is beaten,
// but nobody knows if he can come back. Written for Artus's progress report of 21 November 2026 (07:02 Bali time).
// Chapters 9 and 10 (30 November 2026): the parent asked for a Chamber-of-Secrets-like backstory: the black ring holds
// Max, the boy Grax was, who seems to help but feeds on Oren; the memories show how a lonely, mocked boy was corrupted
// by the ring. Original story; targets and stretch for chapters 9-10 come from the report of 30 November 2026 (00:07 Bali).
// Chapters 9 and 10 (30 November 2026): the parent asked for a Chamber-of-Secrets-like backstory: the black ring holds
// Max, the boy Grax was, who seems to help but feeds on Oren; the memories show how a lonely, mocked boy was corrupted
// by the ring. Original story; targets and stretch for chapters 9-10 come from the report of 30 November 2026 (00:07 Bali).
// Chapters 9 and 10 (30 November 2026): the parent asked for a Chamber-of-Secrets-like backstory: the black ring holds
// Max, the boy Grax was, who seems to help but feeds on Oren; the memories show how a lonely, mocked boy was corrupted
// by the ring. Original story; targets and stretch for chapters 9-10 come from the report of 30 November 2026 (00:07 Bali).
// Chapters 9 and 10 (30 November 2026): the parent asked for a Chamber-of-Secrets-like backstory: the black ring holds
// Max, the boy Grax was, who seems to help but feeds on Oren; the memories show how a lonely, mocked boy was corrupted
// by the ring. Original story; targets and stretch for chapters 9-10 come from the report of 30 November 2026 (00:07 Bali).
// Chapters 9 and 10 (30 November 2026): the parent asked for a Chamber-of-Secrets-like backstory: the black ring holds
// Max, the boy Grax was, who seems to help but feeds on Oren; the memories show how a lonely, mocked boy was corrupted
// by the ring. Original story; targets and stretch for chapters 9-10 come from the report of 30 November 2026 (00:07 Bali).
// Chapters 9 and 10 (30 November 2026): the parent asked for a Chamber-of-Secrets-like backstory: the black ring holds
// Max, the boy Grax was, who seems to help but feeds on Oren; the memories show how a lonely, mocked boy was corrupted
// by the ring. Original story; targets and stretch for chapters 9-10 come from the report of 30 November 2026 (00:07 Bali).
// Rule: every word is a curriculum word, a name, or one of storyWords. build-campaign.js picks each quest's eight
// battle targets (picked by frequency from words he does not know yet, 21 November report) and marks the rest
// as stretch words (dotted, tap to hear). Stretch lists were computed from that report and are stored here.
// Chapters 11 and 12 (5 December 2026): Little Jet and The Storm King. The parent asked for Jet growing up like Simba
// in The Lion King, happy times, then a new villain. Jet now earns his own XP and grows like Pip did, so he stays little
// here (tricked like a cub, he runs away); his first growth story follows at 15,000 Jet XP. Vorn, Rubi’s brother, is the
// new villain; he wears a piece of Grax’s ring. Targets: 8 per quest from curriculum words he had never met (report of
// 5 December 2026, 06:21 UTC); stretch lists computed from the same report, with earlier quest targets counted as met.
module.exports = {
 names: [
  "artus",
  "pip",
  "jet",
  "grandma",
  "oren",
  "gus",
  "rook",
  "grax",
  "max",
  "rubi",
  "flint",
  "vorn",
  "daisy"
 ],
 // Harder questions (4 December 2026) may use a few more words: every word in a question or answer can be tapped to hear it.
 questionWords: ['asleep', 'mean', 'stronger', 'trying', 'liked', 'terrible', 'bite', 'laughing', 'taught', 'sang', 'wrong',
  'showed', 'twelve', 'bit', 'noise', 'crying', 'burn', 'map', 'whose', 'softly', 'carried', 'happened', 'father', 'smallest', 'biggest', 'oldest', 'slow', 'different', 'later', 'school', 'sure', 'better', 'kind'],
 storyWords: [
  "tower",
  "cage",
  "camel",
  "pelican",
  "okapi",
  "triceratops",
  "chain",
  "horns",
  "boom",
  "storm",
  "ring",
  "staff",
  "octopus",
  "phoenix",
  "dolphin",
  "puffin",
  "dugong",
  "swordfish",
  "zebra",
  "hyena",
  "jerboa",
  "saiga",
  "starfish",
  "slug",
  "skunk",
  "hammerhead",
  "stegosaurus",
  "cockatoo",
  "mantis",
  "cicada",
  "kiwi",
  "swan",
  "echidna",
  "woodpecker",
  "smell",
  "hammer",
  "corn",
  "basket",
  "splash",
  "claw",
  "fair",
  "moo",
  "ah",
  "choo",
  "snowball",
  "snowman",
  "cough",
  "sorry",
  "race",
  "trust",
  "trusted",
  "hood",
  "turtle",
  "scarf",
  "tap"
 ],
 quests: [
  {
   id: "dw-storm",
   chapter: 7,
   targets: [
    "smoke",
    "held",
    "flew",
    "ran",
    "laughed",
    "sound",
    "eye",
    "woke"
   ],
   mid: {
    title: "A Night at Grandma’s",
    pages: [
     [
      "It was a cold night. Artus, Pip and Jet were at Grandma’s house. Grandma made hot soup, and they ate it by the fire.",
      "Pip was big now. He was as big as a horse, and Artus could sit on his back. But Pip could not fly yet.",
      "Jet was small, but he had strong wings. He could fly over the trees and back again in no time."
     ],
     [
      "After dinner, Jet had a new trick. He flew up to the roof and down again, very fast.",
      "“Look at me!” said Jet. “I am the best flying dragon in the land!”",
      "“You are the only flying dragon in this house,” said Pip, and they all laughed.",
      "Then Grandma told them a story about a dark wizard. He wanted all the magic in the land for himself."
     ],
     [
      "Jet flew around the room again. This time, he flew a little too fast. He hit the soup, and all the soup went on the floor!",
      "“Oh no!” said Jet.",
      "Grandma looked at the soup. Then she looked at Jet. Then she laughed and laughed.",
      "“That is a very good trick,” she said. “But next time, please do it outside.”"
     ],
     [
      "“Is the dark wizard real?” asked Artus.",
      "“It is just an old story,” said Grandma. “Now it is time for bed.”",
      "Jet went to sleep by the window, because he wanted to see the moon. Pip went to sleep by the fire. Artus got into his warm bed.",
      "Soon they all slept. The house was very quiet."
     ],
     [
      "In the middle of the night, Artus woke up. There was a sound on the roof.",
      "“It is just the rain,” he said.",
      "But it was not the rain. The sound came again, and it was very big. Then it stopped.",
      "Artus sat up in his bed. Then he saw it. Black smoke was coming in under the door."
     ]
    ],
    stretch: [
     "bed",
     "floor",
     "flying",
     "himself",
     "hit",
     "next",
     "outside",
     "real",
     "roof",
     "slept",
     "story",
     "told",
     "trick",
     "wanted"
    ]
   },
   end: {
    title: "The Black Smoke",
    pages: [
     [
      "Artus jumped out of bed. “Pip! Jet! Wake up!” he shouted.",
      "Pip woke up at once. He saw the black smoke, and a little flame came out of his mouth.",
      "“Is it a fire?” asked Pip.",
      "“No,” said Artus. “This smoke is cold. It is magic smoke.”"
     ],
     [
      "Then the window opened. The wind came in, and all the lights went out.",
      "A man stood at the window. He was tall and thin, and he had a long black coat. His eyes were green, like the eyes of a cat.",
      "“Good night,” he said in a small voice. “My name is Grax. I am a wizard, like you.”"
     ],
     [
      "“You are not like me,” said Artus. “What do you want?”",
      "Grax smiled. It was not a kind smile. “I want dragon fire,” he said. “It is the best magic in the land. And now I will have it.”",
      "He held up his hand. The black smoke went around Jet, and it made a big black ball. Jet was in it!"
     ],
     [
      "“Help!” shouted Jet. He hit the smoke with his wings, but he could not get out.",
      "Pip ran to the window. A big flame came out of his mouth, as hot as the sun. But the flame went into the smoke, and the smoke ate it.",
      "Grax laughed. “Your fire can’t help him, little dragon,” he said."
     ],
     [
      "Then Grax jumped out of the window and up to the roof. The ball of smoke went with him, and Jet went with it.",
      "Artus and Pip ran out of the house. Up in the sky, they saw a black cloud. It flew away over the trees, to the dark mountains.",
      "Grandma came out of the house. Her face was white.",
      "“The old story is true,” she said in a small voice. “The dark wizard is back.”"
     ],
     [
      "That night, nobody went back to bed. Grandma sat by the fire with Artus and Pip. She did not tell any more stories.",
      "Pip looked out of the window at the dark sky. Then he cried a little.",
      "“He is my cousin,” said Pip. “He is little, and he is my best friend. We have to get him back.”",
      "“We will,” said Artus. “I don’t know how yet. But we will.”"
     ]
    ],
    stretch: [
     "bed",
     "coat",
     "cried",
     "face",
     "flame",
     "hit",
     "jumped",
     "mouth",
     "nobody",
     "opened",
     "roof",
     "shouted",
     "smiled",
     "stood",
     "stories",
     "story",
     "true",
     "wake"
    ]
   }
  },
  {
   id: "dw-trail",
   chapter: 7,
   targets: [
    "sea",
    "torch",
    "something",
    "silver",
    "whispered",
    "journey",
    "sand",
    "trick"
   ],
   mid: {
    title: "Oren’s Plan",
    pages: [
     [
      "Nobody slept again that night. In the morning, Pip sat by the door. He was very sad, and he could not eat.",
      "“Pip,” said Artus. “We will find Jet. We won’t stop until we find him.”",
      "Pip looked up. “Do you think so?” he asked.",
      "“I know so,” said Artus."
     ],
     [
      "“We need help,” said Grandma. “Go to Oren. He is a very old wizard, and he knows about Grax.”",
      "So Artus got on Pip’s back, and Pip ran all day, over the fields and along the river. At night they came to Oren’s tall tower.",
      "Gus the giant was by the door. “Artus! Pip!” he said. “Why are you here?”"
     ],
     [
      "On the way, they saw that something was not right with the land. The grass by the river was grey. The flowers were grey too.",
      "An old farmer stood by his field. “The magic is going away,” he said. “Every night, a black cloud goes over, and in the morning, more of the land is grey.”",
      "“That is Grax,” Artus whispered to Pip. “He takes the magic from everything.”"
     ],
     [
      "They told Oren and Gus about the black smoke, the black ball and Jet.",
      "Oren was quiet for a long time. Then he said, “I know Grax. A long time ago, he was my friend. He wasn’t bad then. But he wanted more and more magic, and it made him bad.”",
      "“Now he wants dragon fire,” said Artus. “We must rescue Jet.”"
     ],
     [
      "Oren opened a big old book. “Here is a plan,” he said. “Grax lives in a castle on a black island in the sea. It is a long journey. You must go through the wild forest, over the sand and under the fire mountain.”",
      "“And then?” asked Pip.",
      "“Then you must be very brave,” said Oren."
     ]
    ],
    stretch: [
     "ago",
     "everything",
     "farmer",
     "flowers",
     "grass",
     "lives",
     "nobody",
     "opened",
     "plan",
     "rescue",
     "slept",
     "stood",
     "told",
     "tower",
     "wanted",
     "wasnt",
     "wild",
     "wont"
    ]
   },
   end: {
    title: "The Silver Torch",
    pages: [
     [
      "Oren went to a box by the window. He took out a little silver torch.",
      "“This is a magic torch,” he said. “Its light is not like other light. It can see through tricks and lies.”",
      "“How does it work?” asked Artus.",
      "“Hold it up, and it will show you what is true,” said Oren. “But it only works three times. Use it well.”"
     ],
     [
      "Artus held the torch. It was cold and heavy in his hand. He put it in his bag.",
      "Then Gus came in. He had a very big bag of food for them: bread, cheese, apples and a cake.",
      "“The cake is for the journey,” said Gus.",
      "“I will look after it,” said Pip. Gus and Artus looked at each other, and they smiled for the first time that day."
     ],
     [
      "“Can you come with us, Gus?” asked Artus.",
      "Gus looked sad. “I wish I could,” he said. “But I am too big. Grax will see me from a long way away. You must go without me.”",
      "“And I am too old for a long journey,” said Oren. “But I will look for you in my magic water every day. If you need me, call my name three times.”"
     ],
     [
      "Then Oren took Artus up to the top of the tower. There was a big bowl of water there.",
      "“This is my magic water,” said Oren. He put his hand over it, and in the water they could see a picture. It was a black island in a grey sea, with a dark castle on it.",
      "“Grax is there,” said Oren. “And so is Jet. Look.”",
      "At the top of the castle, in a tall tower, there was a little red light. It was very small, like a candle in the night.",
      "“That is Jet’s fire,” said Oren. “It is still bright. You have time. But not a lot of time.”"
     ],
     [
      "That night, Artus could not sleep. He looked out of the window at the dark sky.",
      "“Pip,” he said. “Are you afraid?”",
      "“Yes,” said Pip. “But I am more afraid for Jet. He is little, and he is alone.”",
      "“He isn’t alone,” said Artus. “We are coming.”"
     ],
     [
      "In the morning, Gus held Pip in his big hands, and Oren put his hand on Artus’s head.",
      "“Remember,” said Oren. “Grax is very good at tricks. Don’t believe everything you see.”",
      "Then Pip ran, and Artus held on with both hands. The journey to rescue Jet began."
     ]
    ],
    stretch: [
     "alone",
     "apples",
     "believe",
     "box",
     "candle",
     "everything",
     "head",
     "heavy",
     "isnt",
     "lies",
     "picture",
     "remember",
     "rescue",
     "smiled",
     "tower",
     "true",
     "use"
    ]
   }
  },
  {
   id: "dw-jungle",
   chapter: 7,
   targets: [
    "tiger",
    "creature",
    "walked",
    "huge",
    "quickly",
    "flame",
    "legs",
    "jumped"
   ],
   mid: {
    title: "Into the Wild Forest",
    pages: [
     [
      "After two days, they came to a wild forest. The trees were huge, and they were very close together. It was hot and green.",
      "Birds called from the trees. Monkeys jumped in the trees. Something big was in the leaves.",
      "“I don’t like this forest,” said Pip in a small voice."
     ],
     [
      "Artus looked up. In the sky, over the trees, there was a long river of black smoke.",
      "“Look,” he said. “That is Grax’s smoke. We can follow it.”",
      "So they followed the smoke, deep into the forest. The path was small, and Pip had to go slowly."
     ],
     [
      "Then they heard a big sound. The leaves opened, and a huge orange tiger came out on the path. It had a green coat on its back.",
      "Pip stopped. Artus did not move.",
      "“Who are you?” said the tiger. “Are you a friend, or are you an enemy?”"
     ],
     [
      "“We are friends,” said Artus. “A dark wizard took our friend Jet. We follow his smoke.”",
      "The tiger looked at them for a long time. Then it said, “Grax is my enemy too. He took the light from this forest. Come with me, quickly. I know a better path.”"
     ],
     [
      "Sun went first, and Pip and Artus walked behind. The tiger was very big, but it did not make a sound.",
      "“How do you walk with no sound?” asked Pip. “I make a lot of sound.”",
      "“You are a dragon,” said Sun. “Dragons can’t hide well. But you are good at fire, and that is better.”",
      "Pip was very happy with that."
     ]
    ],
    stretch: [
     "close",
     "coat",
     "deep",
     "enemy",
     "follow",
     "followed",
     "monkeys",
     "opened",
     "orange",
     "wild"
    ]
   },
   end: {
    title: "The Tiger’s Path",
    pages: [
     [
      "The tiger walked quickly through the forest, and they followed it. It knew every tree and every stone.",
      "“My name is Sun,” said the tiger. “I look after this forest. But But Grax is too strong for me now.”",
      "“We can help,” said Artus. “When we stop Grax, the light will come back.”"
     ],
     [
      "They went deep into the forest. It was dark there, and it was cold. The trees were grey, and they had no leaves.",
      "“This is what Grax does,” said Sun. “He takes the magic from the trees, and then they go grey and cold.”",
      "Pip looked at the grey trees. He was angry now. A little smoke came out of his nose."
     ],
     [
      "They came to a little river. The water was black, and it was cold.",
      "“Don’t drink it,” said Sun. “Grax has made it bad.”",
      "Pip put his nose near the water. Then he made a small, warm flame over it. Slowly, the black went away, and the water was clean and blue again.",
      "Sun looked at Pip. “Your fire can make things better,” said the tiger. “That is why Grax wants it.”"
     ],
     [
      "Then an animal ran out on the path. It had long black and white legs and big ears. It was an okapi, and it was afraid.",
      "“Help!” said the okapi. “There are bad creatures in the forest. Grax sent them. They are coming!”",
      "Then they heard the sound of many feet."
     ],
     [
      "“Run!” said Sun. But it was too late. Three huge grey creatures came out of the trees. They were made of smoke and stone, and their eyes were green like the eyes of Grax.",
      "Artus held up his hand. He said a light spell, and a bright white light came out.",
      "The smoke creatures stopped. They did not like the light."
     ],
     [
      "Pip made a big flame, and Sun jumped at the creatures. The okapi kept them away with its long legs.",
      "Soon the smoke creatures ran away into the dark.",
      "“Thank you,” said the okapi. “You are brave. Not many come into this forest now.”",
      "Sun looked at Artus. “You are a good wizard,” said the tiger. “Now go quickly. The sand is over the river, and the smoke goes that way.”"
     ]
    ],
    stretch: [
     "deep",
     "ears",
     "feet",
     "followed",
     "kept",
     "knew",
     "late",
     "near",
     "nose",
     "okapi",
     "sent",
     "things"
    ]
   }
  },
  {
   id: "dw-camp",
   chapter: 7,
   targets: [
    "tunnel",
    "coat",
    "thought",
    "believe",
    "young",
    "later",
    "drank",
    "nothing"
   ],
   mid: {
    title: "The Sand",
    pages: [
     [
      "After the forest, there was no more green. There was only sand, everywhere they looked. The sun was very hot.",
      "Pip walked and walked. His feet were hot, and he was very thirsty.",
      "“Is it a long way?” asked Pip.",
      "“Yes, a long way,” said Artus, and he gave Pip some water."
     ],
     [
      "Later that day, they saw a camel. It was purple, and it had little stars in its coat.",
      "“This is a star camel,” said Artus. “They only walk at night. It must be lost.”",
      "The camel looked at them with big sad eyes. Then it walked away over the sand, and they followed it."
     ],
     [
      "The star camel took them to a little lake with three trees. It had cold, clean water.",
      "Pip drank and drank. “This camel is my best friend now,” he said.",
      "“I thought Jet was your best friend,” said Artus.",
      "“Jet is my best cousin,” said Pip. “That is different.”"
     ],
     [
      "They made a camp by the lake. Artus put up his little tent, and Pip made a fire.",
      "When the sun went down, the sand was very cold. The stars came out, one by one."
     ],
     [
      "Then the star camel did something beautiful. All the little stars in its coat got bright.",
      "It was like the night sky was on the sand. Pip looked at it for a long time.",
      "“Jet will like this,” he said in a small voice. “When we find him, we must show him the star camel.”",
      "“We will,” said Artus.",
      "Then Artus heard a sound. Someone was walking over the sand, very slowly."
     ]
    ],
    stretch: [
     "beautiful",
     "camel",
     "camp",
     "different",
     "feet",
     "followed",
     "lost",
     "purple",
     "someone",
     "tent",
     "walking"
    ]
   },
   end: {
    title: "A Young Man at the Camp",
    pages: [
     [
      "A young man came to the fire. He was thin and tired, and he had an old grey coat. His hands were cold.",
      "“Please,” he whispered. “Can I sit by your fire?”",
      "“Yes, come and sit,” said Artus. “Who are you?”",
      "“My name is Rook,” said the young man. “Grax had me in his castle for a long time. But I got away.”"
     ],
     [
      "Artus and Pip looked at each other.",
      "“We are going to Grax’s castle,” said Artus. “He took our friend Jet.”",
      "Rook’s eyes got very big. “The little dragon? I saw him!” he said. “He is in a cage at the top of the tower. He is not hurt, but he is very sad.”"
     ],
     [
      "Pip jumped up. “Jet is not hurt! Did you hear that, Artus?”",
      "“I know the way into the castle,” said Rook. “There is a secret tunnel under the fire mountain. I can take you.”",
      "Artus looked at Rook. He seemed like a kind and tired person. But something was not right. How did he get away from such a strong wizard?"
     ],
     [
      "That night, Pip whispered to Artus, “Do you believe him?”",
      "“I want to believe him,” Artus whispered back. “And we need his help. But Oren said, Don’t believe everything you see.”",
      "“You have the silver torch,” said Pip. “You can use it.”",
      "“It only works three times,” said Artus. “I want to keep it for Grax.”"
     ],
     [
      "Later that night, Artus could not sleep. He looked at Rook. Rook slept by the fire, and he had something in his hand.",
      "It was a little black stone. When the fire was bright, the stone looked green, like the eyes of a cat.",
      "Artus thought about Grax’s green eyes. He did not like it. But he said nothing, and in the end, he went to sleep."
     ],
     [
      "In the morning, Rook was by the fire. He gave Pip some bread, and he told funny stories.",
      "Pip laughed. “I like Rook,” he said.",
      "Rook smiled. But when he looked at the fire mountain, his smile went away. He looked afraid.",
      "Then the three of them walked on over the sand, to the fire mountain."
     ]
    ],
    stretch: [
     "cage",
     "everything",
     "person",
     "seemed",
     "slept",
     "smiled",
     "stories",
     "told",
     "tower",
     "use"
    ]
   }
  },
  {
   id: "dw-tunnel",
   chapter: 7,
   targets: [
    "head",
    "stood",
    "led",
    "pushed",
    "heavy",
    "hard",
    "near",
    "knew"
   ],
   mid: {
    title: "The Fire Mountain",
    pages: [
     [
      "The fire mountain was very big and very black. Smoke came out of the top, and the ground was hot.",
      "Rook led them to the side of the mountain. There was a huge stone there.",
      "“The tunnel is behind this stone,” said Rook. “Can your dragon push it?”"
     ],
     [
      "Pip pushed the stone with his head. It was very heavy, and it did not go.",
      "Then he pushed again, as hard as he could. Slowly, the stone began to go. Behind it, there was a dark tunnel.",
      "“Good dragon,” said Rook. But he did not look happy. He looked at the tunnel for a long time."
     ],
     [
      "“I will lead the way,” said Rook. “I know this tunnel.”",
      "They went into the dark. Artus made a little light in his hand. The walls of the tunnel were red and hot.",
      "It was very quiet. They could hear nothing, only their feet on the stones."
     ],
     [
      "After a while, the tunnel went in two ways. One way went up, and one way went down.",
      "“This way,” said Rook, and he went down. He did not stop to think.",
      "“How do you know?” asked Pip.",
      "“I… I remember it,” said Rook. But he did not look at them."
     ],
     [
      "After a long time, Artus asked, “Rook, how did you know about this tunnel?”",
      "Rook stopped. “I… I found it when I got away from the castle,” he said.",
      "Then he walked on quickly. Artus kept his hand on his bag, on the silver torch."
     ]
    ],
    stretch: [
     "feet",
     "kept",
     "lead",
     "push",
     "remember",
     "side"
    ]
   },
   end: {
    title: "The Fire Creature",
    pages: [
     [
      "In the middle of the mountain, the tunnel got very big. It was like a red room, and there was a river of fire in it.",
      "And by the river of fire stood a huge creature. It had three horns, and they were as hot as fire. Its back was like black stone with red fire in it.",
      "“A fire triceratops,” whispered Artus."
     ],
     [
      "The creature looked at them, and it made a big sound. The ground went up and down.",
      "“Stop!” said Rook. “Don’t go near it. It can’t see well. If you don’t move, it will go away.”",
      "They stood very still. The creature walked to them. It was very close now, and it was very hot."
     ],
     [
      "Then Pip did something that nobody thought he could do. He walked to the creature, slowly.",
      "“Pip, no!” whispered Artus.",
      "But Pip put his head down, and the creature put its head down too. Their noses were together.",
      "“It is a fire creature, and I am a fire creature,” said Pip. “It knew that I am a friend.”"
     ],
     [
      "The triceratops was not angry any more. It was sad. It had a black chain on one of its back legs.",
      "“Grax did this,” said Artus. “He keeps it here to stop people in the tunnel.”",
      "Pip made a very hot flame. The chain was heavy, but it got red, and then it broke.",
      "The creature ran away down the tunnel. It was happy at last."
     ],
     [
      "Before it ran away, the triceratops stopped. It turned and looked at Pip for a long time.",
      "Then it made a small, happy sound, and put its big head down on the ground.",
      "“It says thank you,” said Pip. “And it says, be careful. The man with the green eyes is not your friend.”",
      "Artus looked at Rook. But Rook was a long way away, and he did not hear."
     ],
     [
      "Rook looked at Pip. “I didn’t know a dragon could do that,” he said in a small voice.",
      "Then he led them to the end of the tunnel. There was a little door, and light came in.",
      "They looked out. Below them was the sea, and in the sea was a black island. On the island stood a dark castle with a tall tower.",
      "“Jet is in there,” said Pip."
     ]
    ],
    stretch: [
     "broke",
     "chain",
     "close",
     "horns",
     "nobody",
     "noses",
     "tower",
     "triceratops",
     "turned"
    ]
   }
  },
  {
   id: "dw-trap",
   chapter: 7,
   chapterFinale: true,
   targets: [
    "bridge",
    "shouted",
    "fell",
    "wanted",
    "moment",
    "floor",
    "opened",
    "gone"
   ],
   mid: {
    title: "The Long Bridge",
    pages: [
     [
      "A long stone bridge went over the sea to the black island. It was old, and some of the stones were gone.",
      "The sea was grey and angry. Big waves hit the bridge.",
      "“We must go over the bridge,” said Rook. “There is no other way.”"
     ],
     [
      "They walked out on the bridge. The wind was very strong. Pip walked slowly, and Artus held on with both hands.",
      "The wind was so strong that Pip had to stop. He put his head down and held on to the bridge with his big feet.",
      "Rook went first. He was very small and thin, and the wind was very strong. But he did not fall.",
      "“How can he do that?” whispered Pip.",
      "“I don’t know,” said Artus. “Maybe he has done it before.”",
      "In the middle of the bridge, a stone fell into the sea. Then another one fell. The bridge began to break!",
      "“Run!” shouted Rook."
     ],
     [
      "Pip ran, but more stones fell. There was a big hole in the bridge, and they could not jump over it.",
      "Then a white bird with blue wings came down from the sky. It was a huge pelican, and it had a little sea in its mouth.",
      "The pelican made a bridge of water over the hole. Pip ran over it, and they were on the island."
     ],
     [
      "“Thank you!” Artus shouted to the pelican. It flew away over the waves.",
      "Behind them, the old bridge fell into the sea. Now there was no way back.",
      "Rook looked at the castle. His face was white. “This way,” he said. “The door to the tower is at the back.”"
     ]
    ],
    stretch: [
     "done",
     "face",
     "feet",
     "hit",
     "mouth",
     "pelican",
     "tower"
    ]
   },
   end: {
    title: "The Trap",
    pages: [
     [
      "Rook led them around the castle to a big black door. He opened it, and they went in.",
      "It was a long room with no windows. At the end of it, there was a cage. And in the cage was a little dragon!",
      "“Jet!” shouted Pip. He ran to the cage."
     ],
     [
      "But at that moment, the door closed behind them. BOOM!",
      "Artus looked at the cage again. The little dragon in it did not move. It was not real. It was only black smoke that looked like a dragon.",
      "“It is a trick,” said Artus. “It is a trap!”"
     ],
     [
      "Then Grax laughed. He was by the door, in his long black coat.",
      "“Thank you, Rook,” said Grax. “You did well. You got me a big dragon and a young wizard.”",
      "Pip turned to Rook. “You told us a lie,” he said. “Grax never had you in his castle. You work for him!”"
     ],
     [
      "Artus looked at Rook, and Rook looked at the floor.",
      "Then Artus thought about the green stone in Rook’s hand, and how Rook knew the tunnel, and the bridge, and the door.",
      "“You knew,” said Artus. “You knew all the time.”",
      "Rook did not say anything. But his face was very sad."
     ],
     [
      "Rook looked down at the floor. “I am sad about it,” he said in a small voice. “He said he will give me a gold crown. I wanted it so much.”",
      "“A crown?” said Artus. “Jet is in a cage, and you wanted a crown?”",
      "Rook said nothing."
     ],
     [
      "Grax held up his hand, and black smoke came out of the walls. It was cold, and it was all around them.",
      "Artus put his hand in his bag. The silver torch was still there.",
      "“Now I have two dragons,” said Grax. “Soon I will have all the dragon fire in the land!”",
      "And he laughed again, a long, cold laugh, as the smoke came up and up and up."
     ]
    ],
    stretch: [
     "anything",
     "boom",
     "cage",
     "closed",
     "face",
     "laugh",
     "lie",
     "real",
     "told",
     "trap",
     "turned"
    ]
   }
  },
  {
   id: "wf-room",
   chapter: 8,
   targets: [
    "stair",
    "next",
    "closed",
    "smiled",
    "trap",
    "real",
    "anything",
    "tonight"
   ],
   mid: {
    title: "In the Smoke",
    pages: [
     [
      "The black smoke was everywhere. It was cold, and it was hard to see.",
      "Then Grax went out, and the big door closed behind him. Rook went with him.",
      "“Pip!” said Artus. “Where are you?”",
      "“I am here,” said Pip. “But I can’t see you!”"
     ],
     [
      "Artus took out the silver torch. He held it up, and a bright silver light came out.",
      "This was the first time. Oren said it only works three times.",
      "In the silver light, the smoke was not black any more. It was only thin, grey air. They could see the room again."
     ],
     [
      "“The smoke is a trick too,” said Artus. “It can’t hurt us. It only wants us to be afraid.”",
      "Pip looked around. The room had no windows. The walls were black stone, and the door was very heavy.",
      "Pip made a big flame. The door got hot, but it did not open."
     ],
     [
      "Pip sat down on the floor. He was very tired, and he was very angry with Rook.",
      "“I gave him my bread,” he said. “I laughed at his funny stories. And he took us to Grax.”",
      "“I know,” said Artus. He sat down next to Pip. “But we are not done yet. We are still together, and we still have the torch.”"
     ],
     [
      "“We are in a trap,” said Pip. “And Jet is up in the tower. What can we do?”",
      "Artus thought for a moment. “Grax knows a lot of tricks,” he said. “But Oren said, if we need him, we must call his name three times.”"
     ]
    ],
    stretch: [
     "air",
     "done",
     "stories",
     "tower"
    ]
   },
   end: {
    title: "Three Times",
    pages: [
     [
      "Artus stood in the middle of the room. “Oren!” he called. “Oren! Oren!”",
      "For a moment, there was nothing. Then they heard a small sound. It came from the wall.",
      "One of the black stones in the wall was not black any more. It was blue, and it had a little light in it."
     ],
     [
      "Artus put his hand on the blue stone. It was warm. Then they heard Oren’s voice, very small, from a long way away.",
      "“Artus,” said the voice. “I can see you in my magic water. Listen to me. In every room in that castle, there is one stone that is not real. Find it, and push it.”"
     ],
     [
      "Artus and Pip looked at every stone. There were so many! They looked high and low.",
      "Then Pip saw it. Near the floor, there was a stone that was a little different. When Pip put his nose near it, it was cold, like the smoke.",
      "“This one!” said Pip."
     ],
     [
      "Pip pushed it with his head. The stone went in, and a little secret door opened in the wall.",
      "Behind it, there were old stone stairs. They went up and up into the dark.",
      "“The stairs go up to the tower,” said Artus. “Jet is up there.”"
     ],
     [
      "Pip looked at the stairs. They were very small, and he was very big.",
      "“I will try,” said Pip. “For Jet, I can do anything.”",
      "Artus smiled. “I know you can,” he said."
     ],
     [
      "But then they heard voices on the other side of the big door. It was Grax and Rook.",
      "“Tonight, all the dragon fire will be for me,” said Grax.",
      "“And my crown?” asked Rook.",
      "“Yes, yes, your crown,” said Grax. But his voice was cold, and Artus did not believe him.",
      "Artus and Pip went quickly up the secret stairs."
     ]
    ],
    stretch: [
     "different",
     "listen",
     "low",
     "nose",
     "push",
     "side",
     "tower",
     "try"
    ]
   }
  },
  {
   id: "wf-stairs",
   chapter: 8,
   targets: [
    "climbed",
    "great",
    "ready",
    "weak",
    "making",
    "half",
    "taken",
    "remember"
   ],
   mid: {
    title: "The Secret Stairs",
    pages: [
     [
      "The stairs were very old and very small. Pip was big now, and it was hard for him to climb them.",
      "“I am too big for this castle,” said Pip.",
      "“You are just right,” said Artus. “Go slowly.”",
      "They climbed and climbed. It was dark and cold. Artus made a little light in his hand."
     ],
     [
      "After a long time, they came to a little window. They looked out.",
      "Down below was the sea. The waves were very big, and the sky was black. A big storm was coming.",
      "Something jumped out of the sea and flew over the waves. It was a blue fish with long, bright wings, like a bird."
     ],
     [
      "“A wind fish,” said Artus. “They fly when a storm is coming.”",
      "The wind fish flew up to the window. It looked at them with big round eyes.",
      "Then it flew up, to the top of the tower, and back again, many times.",
      "“It wants to show us something,” said Pip."
     ],
     [
      "Half way up the stairs, there was a small door in the wall. Behind it, they could hear many little voices.",
      "Artus looked in. The room was full of birds in small cages. Grax had taken them from the land.",
      "“We will come back for you,” Artus whispered to the birds. “We will.” A little blue bird made a happy sound."
     ],
     [
      "They climbed on. At the top of the stairs, there was a door. It was open.",
      "Artus opened it slowly. Behind it was a big round room at the top of the tower.",
      "In the middle of the room, there was a cage. And in the cage was a little dragon. He was very still."
     ]
    ],
    stretch: [
     "cage",
     "cages",
     "storm",
     "tower"
    ]
   },
   end: {
    title: "Is It Real?",
    pages: [
     [
      "“Jet!” whispered Pip. He wanted to run to the cage.",
      "But Artus put his hand on Pip’s back. “Wait,” he said. “Last time it was a trick. Remember?”",
      "Artus took out the silver torch. This was the second time. He held it up, and the silver light went all around the room."
     ],
     [
      "This time, the little dragon did not go away. It was real! It was Jet, and he was very weak and tired. His wings were down, and his eyes were closed.",
      "Next to the cage, there was a big glass ball. It was full of red and gold fire.",
      "“That is Jet’s fire,” said Artus. “Grax takes it from him.”"
     ],
     [
      "Pip ran to the cage. “Jet! Jet! It’s me, Pip!”",
      "Jet opened his eyes. “Pip?” he said in a very small voice. “You came!”",
      "“I came because you are my cousin,” said Pip. “You are my best cousin.”",
      "Jet smiled a little."
     ],
     [
      "The cage was closed with magic. Pip made a flame, but the cage did not get hot.",
      "“Only Grax can open it,” said Jet. “He has the key. It is a black ring on his hand.”"
     ],
     [
      "“How can we get the ring?” asked Pip. “Grax will never give it to us.”",
      "Jet looked at the window. “There is one way,” he said in a weak voice. “But it is not easy. You must go to the great room. Grax is there now, making his big spell.”",
      "“Then that is where we will go,” said Artus.",
      "Then they heard a sound on the stairs. Someone was coming up."
     ],
     [
      "The door opened. It was Rook. He looked at Artus, and he looked at Pip, and he looked at Jet in the cage.",
      "Artus held up his hand, ready for a spell.",
      "But Rook did not shout for Grax. He closed the door behind him.",
      "“I want to help you,” he whispered. “This time, it is true.”"
     ]
    ],
    stretch: [
     "cage",
     "easy",
     "glass",
     "ring",
     "someone",
     "true"
    ]
   }
  },
  {
   id: "wf-hall",
   chapter: 8,
   targets: [
    "told",
    "lie",
    "felt",
    "midnight",
    "thing",
    "everything",
    "won't",
    "person"
   ],
   mid: {
    title: "Rook’s Choice",
    pages: [
     [
      "“Why do you want to help us now?” asked Artus. “You told us a lie before.”",
      "Rook looked at the floor. “I know,” he said. “I wanted the crown so much. But then I saw what Grax does to the dragons. He takes their fire, and they get weak and grey.”"
     ],
     [
      "“And he will not give me a crown,” said Rook. “I heard him tonight. He laughed about me. He said, Rook is a silly boy. When I have the dragon fire, I won’t need him any more.”",
      "Rook was very sad. Artus felt sad for him too."
     ],
     [
      "“I am not a bad person,” said Rook. “I had no money, and I was hungry, and Grax was kind to me. He gave me food and a warm place to sleep. Then he said, help me, and I will give you a gold crown.”",
      "“But you were with him when he took Jet,” said Pip.",
      "“I know,” said Rook. “And I will never be happy again until I make it right.”"
     ],
     [
      "“Where is Grax now?” asked Pip.",
      "“In the great room under the tower,” said Rook. “He is making a big spell. At midnight, he will put all the dragon fire in his staff. Then nobody can stop him.”",
      "“Then we must stop him before midnight,” said Artus."
     ],
     [
      "Rook held out a little piece of paper. On it, there was a map of the castle.",
      "“This is the way to the great room,” he said. “I will go first. Grax thinks I still work for him. When he looks at me, you can get the ring.”",
      "Artus looked at Rook for a long moment. Then he took the map."
     ]
    ],
    stretch: [
     "money",
     "nobody",
     "paper",
     "place",
     "ring",
     "staff",
     "tower"
    ]
   },
   end: {
    title: "The Great Room",
    pages: [
     [
      "The great room was very big and very dark. In the middle of it, Grax stood by a fire. The fire was black.",
      "Rook walked in. “The dragon and the boy are still in the trap,” he said.",
      "Grax did not look at him. He was looking at his staff. It had red and gold light in it now."
     ],
     [
      "Artus and Pip came in behind Rook, very slowly. Artus was ready with a spell. Pip was ready with his fire.",
      "But Grax turned around. His green eyes were cold.",
      "“Did you think I didn’t know, Rook?” he said. “I know everything in my castle.”"
     ],
     [
      "Then Grax held up his staff. The big stones in the top of the room began to break.",
      "“Grax, no!” shouted Rook. “I am still in here!”",
      "Grax looked at Rook. For a moment, he did not move. Then he said, “I don’t need you any more, Rook.” And he did not stop the spell."
     ],
     [
      "Big stones began to fall. Pip ran to Artus. “Get on my back! Now!” he shouted.",
      "Artus jumped on Pip’s back. He looked for Rook. “Rook! Come with us!” he called.",
      "But there were too many stones and too much smoke. Pip ran through the stones and the smoke and out of the great room, very fast."
     ],
     [
      "Behind them, the top of the great room fell down with a huge sound. Then it was very quiet.",
      "Artus looked back. There was only a big hill of stones and grey smoke. Rook did not come out.",
      "Artus felt very sad. Rook told them a lie. But at the end, he wanted to help.",
      "“Grax let Rook fall,” said Pip in a small voice. “He is the worst wizard in the land.”"
     ],
     [
      "Pip ran and ran, out of the castle and into the rain. Then he stopped.",
      "Artus held on to Pip for a long time. They did not say anything.",
      "In the end, Artus said, “Rook did a bad thing when he was with Grax. But Grax is the worst. Rook did what Grax said, and Grax did not care.”",
      "“We will not be like Grax,” said Pip. “We never leave a friend.”",
      "“Never,” said Artus."
     ]
    ],
    stretch: [
     "care",
     "leave",
     "staff",
     "turned"
    ]
   }
  },
  {
   id: "wf-ring",
   chapter: 8,
   targets: [
    "hit",
    "broke",
    "life",
    "inside",
    "ever",
    "flying"
   ],
   mid: {
    title: "Fire Under the Sea",
    pages: [
     [
      "Artus and Pip were in a small dark room. They were not hurt, but they were tired and sad.",
      "“Where is Grax?” asked Pip.",
      "Artus looked out of a little window. Down by the sea, there was a black boat. Grax was on it, with his staff.",
      "“He is going to the sea rocks,” said Artus. “He wants to make his big spell there.”"
     ],
     [
      "Then they saw something in the water. It was green and blue, and it had eight long legs with gold on them. It was a huge octopus with a crown on its head.",
      "The octopus came up out of the waves, right next to the castle.",
      "“Grax took the light from the sea too,” it said. “I can help you. Hold on to my legs.”"
     ],
     [
      "Pip looked at the sea. He did not like water. Fire and water are not good friends.",
      "“I don’t like this,” he said.",
      "“I know,” said Artus. “But Jet needs us.”",
      "So Pip held on to the legs of the octopus, and Artus held on to Pip."
     ],
     [
      "The octopus went down into the sea and fast through the water, by fish and big rocks. Then it came up again, near the sea rocks.",
      "There, on the biggest rock, stood Grax. The storm was all around him. His staff was full of red and gold light."
     ],
     [
      "The rain was very hard now, and the waves were very big. The octopus held them with its strong legs.",
      "“Are you ready?” asked Artus.",
      "Pip looked at the rock, and at Grax, and at the staff full of Jet’s fire.",
      "“I am ready,” said Pip. And for the first time, he was not afraid."
     ]
    ],
    stretch: [
     "octopus",
     "staff",
     "storm"
    ]
   },
   end: {
    title: "The Black Ring",
    pages: [
     [
      "Grax saw them. “You again!” he shouted. “You are like a little bird that does not go away!”",
      "He held up his staff, and a big black light came out of it. It came at Artus.",
      "Artus held up the silver torch. This was the third time, the last time. The silver light hit the black light, and the black light broke."
     ],
     [
      "Grax was angry now. “That torch is Oren’s!” he shouted. “That old man always gets in my way!”",
      "He held up his staff again. But this time, Pip was ready. He made the biggest flame of his life. It was red and gold and white, and it was very, very hot.",
      "The flame hit the staff, and the staff began to break."
     ],
     [
      "All the dragon fire came out of the staff. It was like a river of red and gold light. It went up into the sky, and over the sea, back to the tower, to Jet.",
      "High in the tower, a little dragon opened his eyes. The fire was back inside him.",
      "And the black cage around him broke into a thousand pieces."
     ],
     [
      "For a moment, everything was very quiet. The rain stopped. The waves stopped.",
      "Then Artus heard a sound. It was the birds in the tower! The cages were open, and all the birds flew out, high into the sky.",
      "The magic was going back to the land."
     ],
     [
      "On the rock, Grax shouted, “No!” He took the black ring from his hand. He held it up to the sky.",
      "Then the storm came down, all around him. There was thunder and lightning and black smoke.",
      "When the smoke went away, Grax was gone. Only his black ring was on the rock."
     ],
     [
      "Artus took the ring. It was very cold.",
      "“Is he gone for ever?” asked Pip.",
      "Artus did not know. He put the ring in his bag. Then they saw a little dragon flying to them over the sea. It was Jet!",
      "“Pip! Artus!” shouted Jet. “I can fly again!”"
     ]
    ],
    stretch: [
     "cage",
     "cages",
     "ring",
     "staff",
     "storm",
     "tower"
    ]
   }
  },
  {
   id: "wf-home",
   chapter: 8,
   chapterFinale: true,
   targets: [
    "flower",
    "party",
    "everybody",
    "box",
    "lost",
    "cried",
    "outside",
    "table"
   ],
   mid: {
    title: "The Way Home",
    pages: [
     [
      "Jet flew around them three times. He was so happy.",
      "“You came for me!” he said. “You came all the way!”",
      "Pip laughed, and he held Jet with his wings. “We came because we love you,” he said. “You are my best cousin, and my best friend too.”"
     ],
     [
      "The storm was gone. The sun came out over the sea, and the black island was not black any more. It was green, with flowers and birds.",
      "The octopus took them back over the water. The pelican came too, and the wind fish flew next to them, jumping over the waves."
     ],
     [
      "On the way home, they went over the sand. The star camel was there, and it was not lost now.",
      "They went through the forest. It was not grey any more. It was green, and there were flowers everywhere. Sun the tiger was on the path.",
      "“The light is back,” said Sun. “Thank you, young wizard.”"
     ],
     [
      "Then they saw something in the sky. It was a big red and gold bird, like a fire. It came down next to them.",
      "“A red phoenix!” said Jet. “Grax had it in the tower too. The magic is back, so it can fly again.”",
      "The phoenix flew around them three times, and then it flew away to the sun."
     ],
     [
      "But Artus was quiet. He thought about Rook.",
      "“Rook did a bad thing,” he said. “But at the end, he did a good thing. I wish he could see the green forest.”",
      "Jet put his head on Artus’s hand. “Me too,” he said."
     ]
    ],
    stretch: [
     "camel",
     "octopus",
     "pelican",
     "phoenix",
     "storm",
     "tower"
    ]
   },
   end: {
    title: "A Party for Jet",
    pages: [
     [
      "When they got home, Grandma ran out of the house. She held Jet, and then Pip, and then Artus.",
      "“You are home! You are all home!” she said, and she cried, because she was so happy.",
      "That night, there was a big party at Grandma’s house."
     ],
     [
      "Oren came, and Gus came too. Gus could not get in the door, so he sat outside and looked in at the window.",
      "There was soup and bread and cheese and a huge cake. Jet ate three pieces of cake. Pip ate five.",
      "“Pip,” said Artus. “That is a lot of cake.”",
      "“I was very brave,” said Pip. “Brave dragons need a lot of cake.”"
     ],
     [
      "Then Jet stood up on the table. “I want to say something,” he said.",
      "Everybody stopped and looked at him.",
      "“Thank you, Pip,” said Jet. “Thank you, Artus. You came all the way across the land for me. You are the best friends a little dragon could have.”",
      "Then he flew up to the roof and down again, very fast. And this time, Grandma did not say a word about the soup."
     ],
     [
      "After the party, Artus gave Oren the black ring.",
      "Oren took it and looked at it for a long time. His face was worried.",
      "“Is Grax gone?” asked Artus. “Can he come back?”",
      "“I don’t know,” said Oren. “Grax knows a lot of tricks. This ring still has some of his magic in it.”"
     ],
     [
      "“I will keep it in my tower,” said Oren, “in a box with a strong spell on it. And I will look at it every day.”",
      "“And if Grax comes back?” asked Pip.",
      "Oren smiled. “Then he will meet a brave young wizard and two brave dragons,” he said. “And I don’t think he will like that.”",
      "Everybody laughed."
     ],
     [
      "That night, Jet went to sleep by the window, because he wanted to see the moon. Pip went to sleep by the fire. Artus got into his warm bed.",
      "A long way away, in Oren’s tower, the black ring was in its box.",
      "And in the dark, just for a moment, it was not black any more. It was green, like the eyes of a cat.",
      "THE END… for now."
     ]
    ],
    stretch: [
     "bed",
     "face",
     "meet",
     "ring",
     "roof",
     "tower"
    ]
   }
  },
  {
   id: "rm-sleep",
   chapter: 9,
   targets: [
    "bed",
    "face",
    "ago",
    "nose",
    "tried",
    "touch",
    "else",
    "anywhere"
   ],
   mid: {
    title: "Oren Is Ill",
    pages: [
     [
      "Jet was home again, and Grandma’s house was a happy place. Every morning Jet flew over the trees. Every night he slept by the window, so he could see the moon.",
      "Pip was happy too. He ate cake for breakfast, cake for lunch and cake for dinner.",
      "“I could eat a thousand cakes,” he said.",
      "“If you eat any more cake, you will get as big as a mountain,” laughed Grandma."
     ],
     [
      "But one morning, Gus came to the door. The giant looked worried.",
      "He held his big hat in his hands.",
      "“It is Oren,” said Gus. “He is ill. He sleeps all day, and he is cold, even by the fire. I don’t know what to do.”",
      "Artus jumped on Pip’s back, and they went to Oren’s tower at once. Jet flew next to them."
     ],
     [
      "Oren sat by the window. His face was grey, and his hands were cold.",
      "“Artus,” he said in a weak voice. “Don’t be afraid. I am just a little tired.”",
      "On the table next to him there was a small black box. In the box was Grax’s black ring."
     ],
     [
      "“Is that the ring from the sea rocks?” asked Artus.",
      "“Yes,” said Oren. “I keep it here, because it is not safe anywhere else. I tried to break it. Fire can’t break it. Water can’t break it. My best spells can’t break it.”",
      "He closed the box. “Never touch this ring, Artus. Never.”"
     ],
     [
      "That night, Artus and Pip did not go home. They slept in the tower, so they could help Oren. Jet went back to Grandma.",
      "Pip was on the floor by the door. Artus was in a small bed under the window. Outside, a woodpecker hit the bark of an old tree, and then it was quiet.",
      "But in the middle of the night, Artus heard something. It was a small sound, like a child who cried."
     ]
    ],
    stretch: [
     "ring",
     "tower",
     "woodpecker"
    ]
   },
   end: {
    title: "The Boy in the Ring",
    pages: [
     [
      "Artus got out of bed. The sound came from the table. It came from the box.",
      "He looked at Pip. Pip was sleeping. He looked at Oren. Oren was sleeping too.",
      "Very slowly, Artus opened the box."
     ],
     [
      "The ring was not black now. There was a grey light in it, like smoke under the moon.",
      "Then the light came out of the ring, and it made a boy.",
      "He was as big as Artus. He had black hair, green eyes and an old grey coat. Artus could see the wall through him, like a ghost."
     ],
     [
      "“Please don’t be scared,” said the boy. “I won’t hurt you. My name is Max.”",
      "“Are you a ghost?” whispered Artus.",
      "“No,” said Max. “I am a boy from long ago. The ring took me, and now it keeps me in the dark, all alone. It is so cold in there.”"
     ],
     [
      "Artus felt sad for him. “Who put you in the ring?” he asked.",
      "Max looked at the floor. “The man who made the ring bad,” he said. “You know him. His name is Grax.”",
      "Then Max looked at Oren. “Oren was my teacher,” he said. “He was a good teacher. Is he ill?”"
     ],
     [
      "“Yes,” said Artus. “He sleeps all the time.”",
      "“It is the ring,” said Max. “The ring makes people weak. But I can help you, Artus. I can show you where the ring came from. Then we can find out how to break it.”",
      "“How?” asked Artus.",
      "Max smiled. “Come into the ring with me. Just for a little while. I will show you everything.”"
     ],
     [
      "Artus did not know what to do. Oren said never to touch the ring. But Oren was ill, and Max wanted to help.",
      "Artus woke Pip. “Pip,” he whispered, “we are going on a journey. But it is not a long one.”",
      "Pip looked at the ghost boy. A little smoke came out of his nose. “I don’t like this,” he said.",
      "But he put his head next to Artus. Artus put one hand on Pip and one hand on the ring, and the room went white."
     ]
    ],
    stretch: [
     "ring"
    ]
   }
  },
  {
   id: "rm-school",
   chapter: 9,
   targets: [
    "nobody",
    "garden",
    "children",
    "ice",
    "laugh",
    "roof",
    "doing",
    "stay"
   ],
   mid: {
    title: "The School by the Sea",
    pages: [
     [
      "When the white light went away, they were outside in the sun. Artus could hear the sea.",
      "Next to the sea was a big old house of white stone, with a garden. Children were playing in the garden. Some of them were doing magic with small sticks.",
      "Below the garden, a little stream ran down to the sea.",
      "“This is Oren’s school,” said Max. “A long time ago, this was my home.”"
     ],
     [
      "“Can they see us?” asked Pip.",
      "“No,” said Max. “This is a picture from long ago, a picture in the ring. We can see them and hear them, but they can’t see us.”",
      "A man came out of the school. He was tall, with brown hair and a kind face.",
      "Artus looked at him. Then he looked again. “That is Oren!” he said. “Oren when he was young!”"
     ],
     [
      "Young Oren called the children. “Time for your lesson!” he said. The children ran into the school.",
      "But one boy did not run with the others. He sat alone by the wall, with a book in his hands. It was a story about a wild dragon.",
      "He had black hair, green eyes and an old grey coat. It was Max."
     ],
     [
      "Two big boys walked by him. “Look at his coat,” said one boy. “It has holes in it! And look at his ears!”",
      "The other boy laughed. He took Max’s book and threw it in the mud.",
      "Max did not cry. He did not shout. He just looked at them with his green eyes.",
      "Then the mud jumped up, on its own, and it went all over the two boys."
     ],
     [
      "The big boys shouted and ran away. Max took his book out of the mud.",
      "Next to Artus, the ghost Max smiled. “They never laughed at me again,” he said.",
      "Pip laughed a little, because it was a funny trick. But Artus didn’t laugh. Max’s eyes were not funny at all."
     ]
    ],
    stretch: [
     "playing",
     "ring",
     "threw"
    ]
   },
   end: {
    title: "The Best Child in the School",
    pages: [
     [
      "In the classroom, young Oren had a big glass bowl of water on his table.",
      "“Today you will make this water into ice,” he said. “It is very hard, so don’t be sad if you can’t do it.”",
      "The children tried and tried. Some of them made the water a little cold. One girl made it a little white. Nobody made ice."
     ],
     [
      "Then Max put his hand over the bowl. The water went white at once. Then it was ice, as hard as stone.",
      "And then the ice began to grow. It went up and up, like a tree, until it hit the roof.",
      "It was so heavy that the table began to break.",
      "The children were very quiet. Young Oren looked at the ice tree for a long time."
     ],
     [
      "After the lesson, Oren asked Max to stay.",
      "“That was very good, Max,” he said. “You are the best child in this school. One day, you can be a great wizard.”",
      "Max’s face went red, and he smiled. It was a real smile, a happy one."
     ],
     [
      "“But listen to me,” said Oren. “Magic is not to win. It is not to make people afraid of you. Magic is to help. Use it to help people.”",
      "Max did not smile now. “Nobody helps me,” he said. “Why should I help them?”",
      "“Because that is what a good wizard does,” said Oren in a kind voice."
     ],
     [
      "That evening, Max sat on the rocks by the sea. Two dolphins jumped in the waves, and a little puffin sat next to him.",
      "Max gave the puffin a piece of his bread. “You are my only friend,” he said to the bird.",
      "Artus felt sad. Nobody should be that alone."
     ],
     [
      "“Was Oren kind to you?” asked Artus.",
      "“Oh yes,” said the ghost Max, but his voice was cold. “Oren was always very kind. Until the storm.”",
      "The sky went dark. A long way away over the sea, there was a sound of thunder.",
      "“Come,” said Max. “I will show you.”"
     ]
    ],
    stretch: [
     "dolphins",
     "glass",
     "grow",
     "listen",
     "puffin",
     "storm",
     "win"
    ]
   }
  },
  {
   id: "rm-storm",
   chapter: 9,
   targets: [
    "swam",
    "couldn't",
    "somebody",
    "noisy",
    "anyone",
    "care",
    "family",
    "different"
   ],
   mid: {
    title: "The Night of the Storm",
    pages: [
     [
      "Now it was night. Rain fell, and the wind was very strong. Big waves hit the rocks.",
      "Young Max ran along the sand in the rain.",
      "“Where is he going?” asked Pip.",
      "“Home,” said the ghost Max. “I had a home once. A small house by the sea, with my grandma.”"
     ],
     [
      "They saw a small house near the water. There was a light in the window.",
      "But the sea was coming up, more and more. The waves were as big as houses.",
      "Soon the water was above the door.",
      "Young Max held up his hands, and he shouted a spell at the sea. The waves stopped for a moment. Then they came again, bigger than before."
     ],
     [
      "“Help!” shouted Max. “Oren! Somebody! Please help!”",
      "But the wind was too noisy, and nobody heard him.",
      "Then a dugong came up out of the waves. It swam to the house and pushed the door open with its head. Max’s grandma climbed on its back."
     ],
     [
      "The dugong swam away with her, out of the storm, to the safe rocks.",
      "But the next wave hit the house, and the house fell into the sea.",
      "Max stood on the sand in the rain. Everything was gone. His home, his books, his bed. Everything."
     ],
     [
      "In the morning, the sea was quiet again. Max’s grandma was safe, but she was ill and very sad. Soon she went a long way away, to her family in the mountains.",
      "Max looked at the sea for a long time.",
      "“I was too weak,” he said. “I could not stop it. I will never be weak again. Never.”"
     ]
    ],
    stretch: [
     "dugong",
     "storm"
    ]
   },
   end: {
    title: "The Black Book",
    pages: [
     [
      "After the storm, Max was different. He did not play. He did not eat much. He read books, day and night.",
      "But they were not the books from his lessons. They were old books, dark books.",
      "“Where did he find them?” asked Artus.",
      "“Wait,” said the ghost Max. “You will see.”"
     ],
     [
      "One night, young Max went into Oren’s room. Oren was sleeping.",
      "Max opened an old box under Oren’s bed. In it was a black book.",
      "Max opened the book. On the first page there was a picture of a ring."
     ],
     [
      "Max read the page by the light of a candle.",
      "“The Black Ring is in a cave, a long way away, under the hot sand. It can take the magic of anything: the sea, the wind, the fire. If you have the ring, nobody can ever stop you.”",
      "Max closed the book. His green eyes were bright."
     ],
     [
      "Then there was a hand on his back. It was Oren.",
      "“What are you doing?” said Oren, and he took the book. “This book is not for children. It is not for anyone.”",
      "“But the ring can make me strong!” said Max. “If I was strong, the storm couldn’t take my home!”"
     ],
     [
      "“Max,” said Oren, “that ring is very bad. It gives you magic, yes. But every time, it takes something from you. Something you can’t get back.”",
      "“I don’t care,” said Max.",
      "“I know you are sad,” said Oren. “But you must not look for that ring. Tell me you won’t.”"
     ],
     [
      "Max looked at the floor. “I won’t look for it,” he said.",
      "Next to Artus, the ghost Max laughed a little. “That was a lie,” he said. “The next morning, I went to find the ring.”",
      "Out in the sea, a swordfish jumped out of the water, as fast as a knife.",
      "Artus looked at the ghost boy. For the first time, he was a little afraid of him."
     ]
    ],
    stretch: [
     "knife",
     "ring",
     "storm",
     "swordfish"
    ]
   }
  },
  {
   id: "rm-sand",
   chapter: 9,
   targets: [
    "grass",
    "mouth",
    "deep",
    "feet",
    "group",
    "bottle",
    "dry",
    "tenth"
   ],
   mid: {
    title: "The Long Walk",
    pages: [
     [
      "The white light came again. Now they were in a big, dry land of yellow grass. The sun was very hot.",
      "A long way away, a group of zebras walked to a river.",
      "Young Max walked alone, with a bag on his back. His feet hurt, and he was thirsty.",
      "In his pocket there was a letter from his grandma.",
      "“I walked for ten days,” said the ghost Max. “Ten days, alone.”",
      "On the first day, a farmer gave him a potato and some bread. After that, he saw nobody."
     ],
     [
      "A young zebra looked at the boy. She walked to him slowly and put her nose on his hand.",
      "Max gave her some water from his bottle, and he smiled at her.",
      "“You see?” said Artus. “He was kind. He gave her his water.”",
      "The ghost Max said nothing."
     ],
     [
      "That night, Max made a small fire. But in the dark, there were eyes. Many eyes.",
      "Hyenas! They came near the fire, and they made a sound like people who laughed.",
      "Pip wanted to help, but he couldn’t. This was only a picture from long ago."
     ],
     [
      "Young Max stood up. He was scared, but he held up his hand.",
      "“Go away!” he shouted. A big flame came out of his hand, and the grass was on fire.",
      "The hyenas ran away. But the fire ran too. It ran over the grass, very fast, to the river, to the zebras."
     ],
     [
      "The zebras ran into the river, and they were safe. But all the grass was black.",
      "Young Max looked at the black land. Then he laughed. It was a small, cold laugh.",
      "“I did that,” he said. “Me. And I am only a boy.”",
      "Pip came next to Artus. They didn’t say anything."
     ]
    ],
    stretch: [
     "hyenas",
     "zebra",
     "zebras"
    ]
   },
   end: {
    title: "The Voice in the Sand",
    pages: [
     [
      "On the tenth day, Max came to the hot sand. There was nothing there. There were no trees, no water and no birds.",
      "Only a little jerboa jumped across the sand on its long legs.",
      "The ground was hot, and there was dirt and sand everywhere.",
      "“Follow it,” said a voice. Young Max looked around. There was nobody there."
     ],
     [
      "Max followed the jerboa. It went over a hill of sand and into a hole between two black rocks.",
      "Max climbed into the hole. It was a cave, deep and dark and cold.",
      "At the end of the cave there was a ring on a stone. It was black, and it was very small."
     ],
     [
      "“At last, Max,” said the voice. It came from the ring. “At last you are here.”",
      "“How do you know my name?” asked Max.",
      "“I know everything about you,” said the ring. “I know about the storm. I know about the boys who laughed at you. I know you are alone. But you don’t have to be weak, Max. Take me, and you will never be weak again.”"
     ],
     [
      "“Don’t take it!” shouted Artus. But young Max couldn’t hear him.",
      "Max put out his hand. Then he stopped. He thought of Oren’s words: every time, it takes something from you.",
      "Then he thought of the storm, and the sea, and his home as it fell into the water."
     ],
     [
      "Max took the ring and put it on his hand.",
      "At once, the cave was full of black smoke. The smoke went into Max’s mouth and nose and eyes, and he fell to the floor.",
      "When he stood up, he was not tired. He was not hot. He was not afraid. He felt as strong as the sea."
     ],
     [
      "“What do I have to give you?” whispered Max.",
      "“Just a small thing,” said the ring. “You won’t need it.”",
      "Young Max smiled. But it was not his old smile. It was a thin, cold smile, and Artus knew it.",
      "He looked at the ghost boy next to him. The ghost boy had the same smile on his face."
     ]
    ],
    stretch: [
     "between",
     "follow",
     "followed",
     "jerboa",
     "ring",
     "storm"
    ]
   }
  },
  {
   id: "rm-name",
   chapter: 9,
   targets: [
    "broken",
    "leave",
    "understand",
    "forgot",
    "became",
    "kept",
    "enemy",
    "hope"
   ],
   mid: {
    title: "What the Ring Took",
    pages: [
     [
      "Now the pictures went fast, like pages in a book.",
      "Max went back to the school. He was bigger now, and the black ring was on his hand.",
      "He went to the rocks by the sea, to his puffin friend. But the puffin looked at him, and it flew away."
     ],
     [
      "“Why did it fly away?” asked Pip.",
      "“Animals can see what people can’t,” said the ghost Max. “First the ring took my smile. Then it took my friends.”",
      "On the hills, a group of saigas saw Max, and they ran."
     ],
     [
      "In the classroom, Max did not need any lessons now. He could make fire with one look. He could stop the wind. He could make water into stone.",
      "The other children were afraid of him. Even the big boys. Most of all the big boys.",
      "He did everything by himself now.",
      "And that made Max happy."
     ],
     [
      "One day, young Oren saw the ring on Max’s hand. His face went white.",
      "“Max,” he said, “give me that ring. Now.”",
      "“No,” said Max. “It is my ring. You told me magic is to help. Well, this ring helps me.”"
     ],
     [
      "“Then you have to leave the school,” said Oren in a sad voice. “You will hurt somebody.”",
      "Max looked at his teacher for a long time.",
      "“You never came to help me,” he said. “Not in the storm. Not ever. One day I will come back, Oren. And then you will be the weak one.”",
      "Then he walked out of the school, and he never came back."
     ],
     [
      "And then the ring took one more thing. One morning, Max woke up, and his name was gone. He couldn’t remember it at all.",
      "“Grax,” whispered the ring. “Your name is Grax.”",
      "So the boy forgot his old name, and he became Grax. And Grax didn’t care about anyone."
     ]
    ],
    stretch: [
     "puffin",
     "ring",
     "saigas",
     "storm"
    ]
   },
   end: {
    title: "Max or Grax?",
    pages: [
     [
      "The white light went away. Artus and Pip were back in Oren’s tower. It was night, and the fire was out.",
      "Oren sat by the window. His face was very grey now, as grey as stone. His eyes were closed.",
      "“Oren!” said Artus. But Oren didn’t move."
     ],
     [
      "The boy stood by the window. But he was not like a ghost now. Artus couldn’t see the wall through him.",
      "“Thank you, Artus,” said Max. “Every moment you were in the ring, Oren lost a little more magic. And I took it.”"
     ],
     [
      "Artus looked at the boy’s black hair. He looked at his thin, cold smile. He looked at his green eyes, like the eyes of a cat.",
      "Then he knew.",
      "“Grax didn’t put you in the ring,” he said. “You are Grax!”"
     ],
     [
      "The boy laughed. “Yes and no,” he said. “I am Max, the boy Grax was long ago. The ring took my name, and it kept me. And now, with Oren’s magic, I am almost real.”",
      "“But Grax is old,” said Pip. “And his staff is broken.”",
      "“Yes,” said Max. “The old Grax is weak now. But I am young. Soon I will be strong, very strong.”",
      "“Oren was never your enemy,” said Artus. “He tried to help you. You just didn’t understand.”"
     ],
     [
      "“I just need one more thing,” said Max, and he looked at Pip. “Dragon fire. Then I will be real, and nobody can stop me.”",
      "Pip opened his mouth, and a big flame came out. But Max held up the ring, and the flame went into it.",
      "“Thank you, Pip,” said Max. “That was a good start.”",
      "“I hope you are not right,” said Artus. But suddenly he was very scared."
     ],
     [
      "Then black smoke came out of the ring. It went around Oren, and Oren and Max were gone.",
      "Artus ran to the window. A long way away by the sea, there was a light in the old school.",
      "“He has taken Oren to the school,” said Artus. “We have to go after him.”",
      "Pip looked at the dark sea. Then he looked at Artus. “Then we go,” he said."
     ]
    ],
    stretch: [
     "ring",
     "staff",
     "suddenly",
     "tower"
    ]
   }
  },
  {
   id: "hr-door",
   chapter: 10,
   targets: [
    "step",
    "turned",
    "air",
    "soft",
    "trouble",
    "turn",
    "wheel",
    "orange"
   ],
   mid: {
    title: "Back to the Sea",
    pages: [
     [
      "When Artus and Pip came home, Artus told Grandma and Jet everything.",
      "“I am coming with you,” said Jet. “That wizard took my fire once. He won’t take Pip’s fire.”",
      "“And I am coming too,” said Gus. “Oren is my friend. And a giant is good to have when there is trouble.”"
     ],
     [
      "Grandma gave them bread, cheese and a bottle of hot soup. Then they went to the sea. Artus flew on Pip, and Jet flew next to them. Gus walked below, with very big steps.",
      "They flew high over a waterfall, and Gus walked beside it. Then they had to climb over a big hill against the wind.",
      "At last they saw it: the old school on the rocks.",
      "But it was not a white school now. The walls were black and broken, and the garden was full of stones. Nobody had been there for a long, long time."
     ],
     [
      "There was black smoke over the door, like a wall.",
      "Artus held up the silver torch. Its light went into the smoke, and the smoke turned into thin grey air.",
      "But behind the smoke there was no door. There was only a wall of stone."
     ],
     [
      "“There must be a way in,” said Artus. “Look everywhere.”",
      "Jet flew over the roof. Gus looked behind the school. Pip looked in the old garden.",
      "Then Pip called them. “Come and see this!”"
     ],
     [
      "On a big rock by the sea, there was a starfish made of stone. It was as big as a table, and it had five long legs.",
      "Under it there were some words: Only a friend of the sea can come in.",
      "“A friend of the sea?” said Gus. “Who is that?”",
      "Artus looked at the stone starfish for a long time. Then he had an idea."
     ]
    ],
    stretch: [
     "starfish"
    ]
   },
   end: {
    title: "The Door Under the Sea",
    pages: [
     [
      "“Max had only one friend,” said Artus. “The puffin. A bird of the sea.”",
      "“But the puffin is not here,” said Jet.",
      "“No,” said Artus. “But the sea is here.”"
     ],
     [
      "Artus took water from the sea in his hands. He put the water on the stone starfish, on all five legs.",
      "For a moment, it did nothing. Then the starfish began to turn, like a big wheel.",
      "With a big sound, the rock opened. Under it there were old stone stairs. They went down and down, under the sea."
     ],
     [
      "It was very dark on the stairs. Artus held up the silver torch, and Jet made a little fire in his mouth.",
      "On the wall there was a sea slug. It was orange and white, and it was as small as a cookie. When the light hit it, it began to make its own light.",
      "Then there was another one, and another one. Soon there were hundreds of little sea slugs on the walls, and they all made a soft light."
     ],
     [
      "“They show us the way,” said Pip.",
      "On the walls there were pictures, old pictures made with a stick in the stone. A house by the sea. A big wave. A boy alone on the rocks.",
      "“Max made these,” said Artus in a quiet voice. “When he was a boy.”"
     ],
     [
      "Then they heard a voice. It came from deep down the stairs.",
      "“Good, Artus,” said the voice of Max. “You found my secret door. I knew you could. Come down. Oren is here.”",
      "Then he laughed, and the laugh came back from the walls, again and again."
     ],
     [
      "Gus looked down the dark stairs. He was so big that he had to go down on his hands.",
      "“I don’t like this place,” he said.",
      "“Nobody likes this place,” said Jet.",
      "But they went down the stairs together, one step at a time, into the dark under the sea."
     ]
    ],
    stretch: [
     "puffin",
     "slug",
     "slugs",
     "starfish"
    ]
   }
  },
  {
   id: "hr-dark",
   chapter: 10,
   targets: [
    "sure",
    "side",
    "tiny",
    "mice",
    "really",
    "whisper",
    "late",
    "escape"
   ],
   mid: {
    title: "A Smell in the Dark",
    pages: [
     [
      "At the end of the stairs there was a long tunnel. It was wet and cold, and it was very dark.",
      "Lots of tiny mice ran by their feet, and water fell from the roof.",
      "“Are you sure this is the way?” asked Gus.",
      "“Really sure?” asked Jet.",
      "“No,” said Artus. “But it is the only way.”",
      "“Whisper,” said Artus. “Max must not hear us.”",
      "They walked for a long time. Then Pip stopped.",
      "“There is something in the tunnel with us,” he whispered. “Something black and white.”"
     ],
     [
      "Artus held up the torch. In the tunnel there was a small animal with a long black and white tail.",
      "“Oh,” said Gus. “It is just a little skunk.”",
      "“Don’t make it afraid!” said Artus. But it was too late."
     ],
     [
      "Pip was so scared that a big flame came out of his mouth.",
      "The skunk jumped. Then it turned around and put its tail up.",
      "And then there was a smell. It was the worst smell in the world."
     ],
     [
      "Gus held his nose. Jet fell out of the air. Pip’s eyes were full of water.",
      "“Run!” shouted Artus.",
      "They ran and ran down the tunnel, and the skunk went the other way, very happy."
     ],
     [
      "At last, they stopped. They all had the smell of skunk now.",
      "Jet began to laugh. Then Pip began to laugh. Then Gus laughed so much that stones fell from the roof.",
      "“That was the worst thing in the tunnel,” said Jet. Then they were quiet, because at the end of the tunnel there was black water."
     ]
    ],
    stretch: [
     "skunk",
     "smell"
    ]
   },
   end: {
    title: "The Deep Water",
    pages: [
     [
      "The tunnel was full of water now. It was black and deep and very cold.",
      "“I can’t swim very well,” said Pip in a small voice.",
      "“I can’t swim at all,” said Jet."
     ],
     [
      "“But I can walk,” said Gus. “The water only comes up to my legs.”",
      "So Gus put Pip on his back. Then Artus and Jet climbed on Pip.",
      "Gus walked into the black water, slowly, with careful steps."
     ],
     [
      "In the middle of the water, something swam under them. Something long and grey.",
      "Then a head came up out of the water. It was the head of a shark, but it was a very funny head. It was long from side to side, like a big hammer.",
      "“A hammerhead!” shouted Artus."
     ],
     [
      "The hammerhead swam around Gus, again and again. “Quickly, Gus!” said Jet. Then it came at his legs, very fast, with its mouth open.",
      "Artus looked around. There was no way to escape.",
      "But Gus was a giant. He just looked down at the shark.",
      "“No,” he said, in a very big voice. “Go away. Now.”"
     ],
     [
      "The shark looked up at Gus. Gus looked down at the shark.",
      "Then the shark turned around and swam away into the dark, as fast as it could.",
      "Jet laughed. “Even sharks are afraid of Gus,” he said.",
      "At last, Gus put Pip down on a big rock. Pip was wet, and he still had the smell of skunk.",
      "“This is the worst journey ever,” said Pip.",
      "“No,” said Jet. “The worst journey was in Grax’s cage.” And Pip had to laugh."
     ],
     [
      "At the end of the water there were more stairs. They climbed up, and they came to a big round door.",
      "On the door there was a picture of a big animal with big stone plates on its back.",
      "And from behind the door, they heard it: a very big sound, like a mountain that woke up."
     ]
    ],
    stretch: [
     "cage",
     "hammer",
     "hammerhead",
     "skunk",
     "smell"
    ]
   }
  },
  {
   id: "hr-guard",
   chapter: 10,
   targets: [
    "close",
    "talk",
    "whose",
    "dream",
    "beautiful",
    "nearly",
    "push",
    "finally"
   ],
   mid: {
    title: "The Talking Bird",
    pages: [
     [
      "Before they could open the door, a bird flew down from the roof of the tunnel.",
      "It was white, with a big yellow crown on its head. It sat on Gus’s hand.",
      "It was a lovely bird.",
      "“Good morning!” said the bird. “Good morning! Good morning!”"
     ],
     [
      "“A cockatoo!” said Artus. “Some of these birds can talk.”",
      "The cockatoo looked at them with its black eyes. Then it said, “Max is sad. Max is sad.”",
      "Artus looked at Pip. “Max said that,” he whispered. “Long ago. The bird heard him.”"
     ],
     [
      "“What else did Max say?” asked Artus.",
      "The cockatoo jumped up and down. Then it said, in the voice of a boy: “Don’t look at its eyes. Never look at its eyes.”",
      "“Whose eyes?” said Jet. But the cockatoo flew away."
     ],
     [
      "The big round door began to open, on its own.",
      "Behind it was a huge room. In the middle of the room there was a stone animal, as big as a house. It had big plates on its back and a tail with four long horns.",
      "“A stegosaurus,” said Artus. “A stone stegosaurus.”"
     ],
     [
      "Then the stone stegosaurus began to move. It turned its big head, very slowly. Its eyes began to open.",
      "“Don’t look at its eyes!” shouted Artus. “Close your eyes! Everybody!”",
      "But Gus did not close his eyes in time. He looked, just for a moment, and at once his legs were grey and hard. His legs were stone!"
     ]
    ],
    stretch: [
     "cockatoo",
     "horns",
     "stegosaurus"
    ]
   },
   end: {
    title: "The Stone Guard",
    pages: [
     [
      "“I can’t move!” shouted Gus. The stone went up his legs, slowly, to his middle.",
      "Artus, Pip and Jet closed their eyes. But now they couldn’t see anything. And they could hear the stegosaurus coming, step by step.",
      "Boom. Boom. Boom.",
      "Gus felt like he was in a bad dream."
     ],
     [
      "Then there was a new sound. It was the song of a bird. The song was so beautiful that Artus nearly opened his eyes.",
      "Artus wanted to sing with it.",
      "“The phoenix!” shouted Jet. “It is the red phoenix!”",
      "The red and gold phoenix flew around the room with its song. Its wings were as bright as the sun."
     ],
     [
      "The phoenix flew at the head of the stegosaurus. It put its fire wings over the stone eyes.",
      "Now the stegosaurus couldn’t see. It turned around and around, and its tail hit the walls.",
      "“Now, Pip!” shouted Artus. “Open your eyes and push!”"
     ],
     [
      "Pip ran at the stone stegosaurus as fast as he could. He pushed it with his head, as hard as he could.",
      "The stegosaurus went back. One step. Two steps. Then its back feet went into the deep black water.",
      "With a huge sound, it fell into the water and broke into a hundred pieces."
     ],
     [
      "The room was quiet. The phoenix sat on Gus’s head, with a soft song.",
      "Slowly, the grey stone went down Gus’s legs, and his legs were legs again.",
      "“Thank you, little bird,” said Gus. He was so happy that he cried.",
      "“You came to rescue me.”",
      "Finally, the giant could walk again. He jumped up and down,."
     ],
     [
      "Then the cockatoo came back. It sat on a door at the end of the room, and it said, in Max’s voice:",
      "“Come in, Artus. Come in. I am here.”",
      "Artus looked at his friends. Pip stood next to him. Jet sat on Pip’s head. Gus held up his big hands.",
      "“Together,” said Artus, and he opened the last door."
     ]
    ],
    stretch: [
     "boom",
     "cockatoo",
     "phoenix",
     "stegosaurus"
    ]
   }
  },
  {
   id: "hr-ring",
   chapter: 10,
   targets: [
    "lose",
    "plant",
    "leaf",
    "pretend",
    "fight",
    "feel",
    "become",
    "forget"
   ],
   mid: {
    title: "The Secret Garden",
    pages: [
     [
      "Behind the last door there was a garden, deep under the sea.",
      "There were tall green plants with flowers that made their own light. A green mantis sat on a leaf. Everywhere there were cicadas, with a song that went up and down.",
      "“This was my secret place,” said a voice. “I came here when the big boys laughed at me. Nobody ever found me here.”"
     ],
     [
      "Max stood in the middle of the garden. He was not like a ghost now at all. He was a real boy, with real black hair and a real grey coat.",
      "On a stone table next to him, Oren was sleeping. His face was as grey as the stone.",
      "“Let him go, Max,” said Artus."
     ],
     [
      "“Why should I?” said Max. “He didn’t help me when I called. In the storm, I called and called. Nobody came.”",
      "“He didn’t hear you,” said Artus. “The wind was too noisy. You saw it in the ring. I saw it too.”",
      "For a moment Max said nothing. A cicada stopped its song."
     ],
     [
      "“So what?” said Max at last. “Nobody came to help me, so I did it on my own. The ring made me strong. Strong people don’t need friends.”",
      "“Don’t pretend, Max,” said Artus. “I saw you with the puffin. You wanted a friend.”",
      "“I don’t believe you,” said Max.",
      "Max held up the black ring. A dark light came out of it.",
      "“Now, Pip,” said Max. “Give me your fire.”"
     ],
     [
      "“Never!” said Pip, and Jet stood next to him.",
      "“Then I will take it,” said Max.",
      "Black smoke came out of the ring. It went around Pip and Jet like a big black hand. The two dragons shouted, and fire came out of their mouths. And all the fire went into the ring."
     ]
    ],
    stretch: [
     "cicada",
     "cicadas",
     "mantis",
     "puffin",
     "ring",
     "storm"
    ]
   },
   end: {
    title: "The Thing the Ring Can’t Take",
    pages: [
     [
      "Every time the dragons made fire, the light of the ring got bigger, and so did Max’s magic.",
      "“Stop!” shouted Artus. “Pip, Jet, stop the fire! The ring eats it! It wants you to fight!”",
      "The dragons closed their mouths. The black smoke still held them, but no more fire went into the ring."
     ],
     [
      "Max looked at Artus. “So what?” he said. “I have enough now. Soon I will be real. Then I will find the old Grax, and the two of us will be one again.”",
      "Artus put down the silver torch. He walked slowly across the garden, to Max.",
      "“What are you doing?” said Max. “Stop! Stay where you are!”"
     ],
     [
      "But Artus didn’t stop. “You were not weak in the storm,” he said. “You were a boy. Just a boy who was alone and scared.”",
      "Max didn’t move. His eyes were wet.",
      "“Oren wanted to help you,” said Artus. “I want to help you too. You don’t have to be alone, Max.” And he put out his hand."
     ],
     [
      "Max looked at the hand for a long time.",
      "“I can’t,” whispered Max. “You don’t understand. If I take your hand, I will lose everything.”",
      "“You will lose the ring,” said Artus. “That is all. Don’t you feel it? You don’t want to become Grax again.”",
      "“Don’t,” whispered the ring. “Don’t take it. Friends leave. Friends make you weak.”",
      "Then, very slowly, Max put out his hand too, and he took Artus’s hand."
     ],
     [
      "Max smiled. It was not the thin, cold smile of Grax. It was the old, happy smile of a boy in a school by the sea.",
      "And the black ring began to break, a little, then more, then more.",
      "“It is true,” whispered Max. “The ring can’t keep a kind thing.” “The ring can’t keep it.” With a sound like ice, the ring broke into small black pieces."
     ],
     [
      "The black smoke was gone. Pip and Jet could move again. On the stone table, Oren opened his eyes.",
      "But now Max was only light, like the moon on the water.",
      "“Thank you, Artus,” he said. “But be careful. The old Grax is still out there. He is not me any more.”",
      "“I won’t forget you,” said Artus.",
      "Then he was gone, and in the garden the cicadas began their song again."
     ]
    ],
    stretch: [
     "cicadas",
     "ring",
     "storm"
    ]
   }
  },
  {
   id: "hr-home",
   chapter: 10,
   targets: [
    "bush",
    "done",
    "sent",
    "wasn't",
    "tomorrow",
    "surprise",
    "answer",
    "empty"
   ],
   mid: {
    title: "Oren’s Story",
    pages: [
     [
      "They took Oren home. Gus held him in his big hands all the way, very slowly, and the phoenix flew over them.",
      "For three days, Oren slept in his bed in the tower. Artus and Pip were with him, and Grandma brought soup every day.",
      "On the fourth day, Oren woke up. His face was not grey now. His eyes were bright again."
     ],
     [
      "“Max,” said Oren. “Where is Max?”",
      "Artus told him everything: the ring, the pictures from long ago, the secret garden, and Max’s happy smile at the end.",
      "Oren heard it all, and he did not say anything for a long time."
     ],
     [
      "Then he said in a quiet voice, “I didn’t hear him in the storm. But after the storm, I could see he was sad. I should have done more for him. I was his teacher, and I sent him away.”",
      "“You didn’t know,” said Artus.",
      "“No,” said Oren. “But I should have asked.”"
     ],
     [
      "Oren looked out of the window, at the sea.",
      "“Every child needs somebody,” he said. “Max had nobody, so the ring was his friend. That is how it starts. Not with a bad boy, but with a sad one.”",
      "Pip put his big head on Oren’s bed. “He wasn’t alone at the end,” he said. “Artus was his friend.”"
     ],
     [
      "Oren smiled for the first time in many days.",
      "“Then the end was a good one,” he said. “Now, help me out of this bed. I can smell Grandma’s cake from here.”",
      "Pip’s eyes went very big. “Cake?” he said. And everybody laughed.",
      "“And tomorrow,” said Grandma, “there will be a surprise for everybody.”"
     ]
    ],
    stretch: [
     "phoenix",
     "ring",
     "smell",
     "storm",
     "tower"
    ]
   },
   end: {
    title: "A Swan on the Lake",
    pages: [
     [
      "That evening, everyone came to Grandma’s house for a big party: Oren, Gus, Jet, Pip and Artus. Even the phoenix sat on the roof.",
      "There was soup and bread and cheese, and there was a big chocolate cake.",
      "In the garden, a little brown kiwi came out of the bushes. It looked at the cake with its long nose."
     ],
     [
      "“Who are you?” asked Jet.",
      "The kiwi didn’t answer. It just ran to the table, took a big piece of cake, and ran back into the bushes.",
      "Pip looked at his plate. It was already empty. “That was MY cake!” he said, and everybody laughed again."
     ],
     [
      "After the party, Artus and Pip flew down to the lake. The moon and the stars were on the water.",
      "A gentle white swan swam across the lake, slowly, without a sound.",
      "“Do you think Grax will come back?” asked Pip."
     ],
     [
      "Artus thought about it for a long time. “I wonder where he is now,” he said.",
      "“Maybe he will come back. Max said the old Grax is still out there. But the ring is broken now, and Max was happy at the end.”",
      "“And we will be ready,” said Pip."
     ],
     [
      "A long way away, on a black island in the sea, an old man in a black coat sat alone in a broken castle.",
      "He held a small black stone in his hand. It was a piece of the ring.",
      "For a moment, a dark light came from the stone. Then the light went out."
     ],
     [
      "But Artus didn’t know that. Not yet.",
      "On the lake, the swan put its head under its wing. Pip put his head on Artus’s back.",
      "“Good night, Pip,” said Artus.",
      "“Good night, Artus,” said Pip. And they looked at the moon on the water until they were sleeping."
     ]
    ],
    stretch: [
     "kiwi",
     "phoenix",
     "ring",
     "swan",
     "wonder"
    ]
   }
  },
  {
   id: "jg-small",
   chapter: 11,
   targets: [
    "summer",
    "early",
    "grow",
    "short",
    "catch",
    "low",
    "wake",
    "year"
   ],
   mid: {
    title: "Too Small to Fly",
    pages: [
     [
      "It was summer. In summer the sun is hot, the days are long, and the nights are short.",
      "Every morning Artus and Pip got up early, before the sun was high. Early in the morning the air was still cool, and that was the best time to fly."
     ],
     [
      "That morning Pip opened his big gold wings, and Artus climbed up on his back.",
      "“Wait for me!” shouted Jet. He ran across the grass as quickly as his little legs could go.",
      "Jet was Pip’s little cousin. He was only as tall as the middle of Artus. His green wings were short. They were not half as big as Pip’s.",
      "“One day you will catch up with us,” Artus often said. But that day was not today."
     ],
     [
      "Pip flew up, and Jet jumped after him.",
      "Jet made his short wings go up and down, very quickly. He went up a little, and a little more. He was flying! Then he looked down at the river.",
      "“Pip!” he shouted. “Look at me! Look how high I am!”",
      "But Jet was not high at all. He was very low, just over the water."
     ],
     [
      "“Jet, go up!” shouted Artus. “You are too low!”",
      "Jet made his wings go even more quickly, but they were too small to catch the wind. The wind went by them, and Jet went down, down, down.",
      "SPLASH! He came down in the river, right on his face."
     ],
     [
      "Artus laughed, but it was a kind laugh. Pip came down, caught Jet in his big claws and put him on the grass.",
      "Jet was wet from his horns to his tail. Water came out of his ears.",
      "“It’s not fair,” he said. “Pip can fly over the sea. I can’t even fly over a river. When will I grow?”"
     ]
    ],
    stretch: [
     "caught",
     "claws",
     "cool",
     "fair",
     "horns",
     "often",
     "splash"
    ]
   },
   end: {
    title: "The Dragons in the Stars",
    pages: [
     [
      "That night Jet couldn’t sleep. He went up to the roof of Grandma’s house. Grandma was there already, looking at the stars.",
      "“Can’t sleep?” said Grandma. “Come and lie next to me.”",
      "So Jet lay down next to her on the roof, and they looked at the sky together."
     ],
     [
      "“Grandma,” said Jet, “Pip is so big. When did he grow so big?”",
      "“Little by little,” said Grandma. “A year ago, he was not much bigger than you. A year is a long time. It is a summer, then an autumn, then a winter, then a spring.”",
      "“A year is too long,” said Jet. “I want to be big now.”"
     ],
     [
      "Grandma smiled. “Look up there,” she said. “Do you see those stars? They make a picture of a dragon with big wings.”",
      "Jet looked. There were lots of stars, and some of them really did make pictures of dragons. Big old dragons, flying across the night."
     ],
     [
      "“My grandma told me about them when I was little,” said Grandma. “They are the great dragons from long ago. Every one of them was small once. Every one of them fell into a river or two.”",
      "“Really?” said Jet.",
      "“Really,” said Grandma. “Nobody comes out of the egg big, Jet. You grow a little every day, and most of the time you don’t even see it.”"
     ],
     [
      "Jet looked at the star dragons for a long time.",
      "“Do they see us?” he asked.",
      "“I think they do,” said Grandma. “And I think they like what they see.”",
      "Jet put his head on Grandma’s soft side. His eyes began to close."
     ],
     [
      "“Grandma,” he said in a very small voice, “will you wake me up early tomorrow? I want to try to fly again.”",
      "“I will wake you up early,” said Grandma.",
      "But Jet didn’t hear her. He was already sleeping. And above the roof, the old dragons in the stars looked down on him until the morning."
     ]
    ],
    stretch: [
     "autumn",
     "lay",
     "spring",
     "try",
     "winter"
    ]
   }
  },
  {
   id: "jg-lake",
   chapter: 11,
   targets: [
    "swimming",
    "towel",
    "fun",
    "enjoy",
    "cook",
    "barn",
    "cow",
    "sheep"
   ],
   mid: {
    title: "A Hot Day at the Lake",
    pages: [
     [
      "The summer days were hot. Some days were so hot that even the birds stopped their songs.",
      "“Let’s go to the lake,” said Artus one morning. “It’s too hot to do anything else.”",
      "So they went to the lake: Artus, Pip, Jet, and Gus the giant."
     ],
     [
      "Artus climbed up on a big rock by the water, and he jumped. SPLASH!",
      "Pip jumped in after him and made a wave as big as a wall. Gus sat down in the lake like it was a bath. The water only came up to his middle.",
      "“Come on, Jet!” shouted Artus. “Come swimming with us! It’s fun!”"
     ],
     [
      "But Jet did not move from the grass. “Dragons don’t go swimming,” he said. “Dragons fly.”",
      "“Pip goes swimming,” said Artus.",
      "“Well, I don’t,” said Jet. He didn’t want to tell them why. He didn’t know how to swim. After the river, he was a little scared of the water."
     ],
     [
      "Gus looked at Jet with his big kind eyes. Then he put his hand out on the water, like a little boat.",
      "“Get on,” he said. “I won’t let you go.”",
      "Jet looked at the hand. Then he climbed on, very slowly.",
      "Gus put his hand down into the water, slowly, slowly, until Jet was in the water too."
     ],
     [
      "“Now move your legs,” said Gus. “Like you are running.”",
      "Jet did what Gus said. His legs went round and round, and so did his tail. And then Gus took his hand away, and Jet didn’t go down. He was swimming!",
      "“I can do it!” he shouted. “Artus, look! I’m swimming!”",
      "They were in the lake all day. It was the most fun day of the summer. Jet didn’t want to come out at all."
     ]
    ],
    stretch: [
     "bath",
     "running",
     "splash"
    ]
   },
   end: {
    title: "Corn on Gus’s Farm",
    pages: [
     [
      "In the evening they walked to Gus’s farm. Artus made himself dry with a big towel. A towel is soft, and you use it to make your body dry after a bath or a swim.",
      "Jet didn’t need a towel. He just made his body very warm, and the water went away like smoke.",
      "“That’s not fair,” laughed Artus."
     ],
     [
      "Gus’s farm was giant, like Gus. The corn was over Artus’s head, and the barn was as big as a castle. A barn is a big farm house for animals and their food.",
      "In the barn, there were cows and sheep. A cow gives us milk. A sheep has soft white hair, and we make warm things from it."
     ],
     [
      "Gus had a cow called Daisy. She was so big that Artus could walk under her.",
      "She looked at Jet, and Jet looked at her. Then Daisy said “MOO!” right in his face. Jet jumped back and hid behind Pip.",
      "All the sheep laughed at him."
     ],
     [
      "“Who is hungry?” asked Gus. He came out of the barn with a big basket of corn.",
      "“I can cook it!” said Jet. “Let me cook it!”",
      "Jet had never made food before. His fire was still very small. But Gus gave him a long stick with a piece of corn on it."
     ],
     [
      "Jet made a little flame. He held the corn in it and turned it, slowly, slowly. The corn went yellow, then gold, then a little black on one side.",
      "“It’s ready!” said Jet. He gave the first piece to Artus.",
      "Artus ate a big piece. “Jet,” he said, “this is the best corn in the world. You cook better than Grandma!”",
      "Jet’s face went very red."
     ],
     [
      "So Jet made corn for everybody: for Artus, for Pip, for Gus, and even for Daisy the cow.",
      "They sat on the grass by the barn and saw the sun go down. Nobody said much. They just ate their corn in the warm evening.",
      "“I enjoy days like this,” said Gus. “Days when nothing bad comes.”",
      "“I enjoy them too,” said Jet. He put his head on Artus’s legs. He was full, and he was very happy."
     ]
    ],
    stretch: [
     "basket",
     "bath",
     "body",
     "corn",
     "fair",
     "milk",
     "moo"
    ]
   }
  },
  {
   id: "jg-hat",
   chapter: 11,
   targets: [
    "autumn",
    "learn",
    "mistake",
    "question",
    "guess",
    "throw",
    "branch",
    "season"
   ],
   mid: {
    title: "Oren’s Hat",
    pages: [
     [
      "Then the summer was over, and autumn came. In autumn the days are not so long, and the leaves on the trees go red and gold.",
      "There are four seasons in a year: spring, summer, autumn and winter. Jet thought autumn was the best season of all, because of the leaves."
     ],
     [
      "One autumn day, Oren asked them to come to his tower.",
      "“Jet,” said Oren, “Pip tells me that your fire is still very small. Would you like to learn how to make it bigger?”",
      "“Yes!” said Jet. “Can I learn it today?”",
      "“We will see,” said Oren. “It takes time to learn.”"
     ],
     [
      "They sat on the floor of the tower, between the old books. Oren held up a candle.",
      "“A dragon’s fire is not in his mouth,” said Oren. “It is deep inside him. Take in the air, slowly. Find the warm place inside you. Then let it out.”",
      "Jet took in the air. He found a warm place deep inside him. It got hot, and then very hot."
     ],
     [
      "But the old books were grey with dirt, and the dirt went up Jet’s nose.",
      "His nose began to move. His eyes closed.",
      "“Ah… ah… AH-CHOO!”",
      "A big ball of fire came out of his nose. It flew across the room, right at Oren."
     ],
     [
      "The top of Oren’s tall blue hat was on fire!",
      "“Water! Throw water on it!” shouted Pip. Artus was first. He took a big cup of water and threw it at Oren. Pip put his wings over his eyes.",
      "Oren stood there, wet, with a little smoke coming out of his hat.",
      "Jet looked at the floor. “Sorry,” he whispered. “It was a mistake. I didn’t want to do it.”"
     ]
    ],
    stretch: [
     "ah",
     "choo",
     "sorry",
     "spring",
     "threw",
     "tower",
     "winter"
    ]
   },
   end: {
    title: "Leaves in the Wind",
    pages: [
     [
      "For a long moment, nobody said a word.",
      "Then Oren began to laugh. He laughed so much that he had to sit down.",
      "“That,” he said, “was the biggest fire I have seen from a dragon as young as you. Your fire is not small, Jet. You just made it come out of your nose!”"
     ],
     [
      "“Are you angry?” asked Jet.",
      "“Angry?” said Oren. “Why should I be angry? A mistake is how you learn. When I was young, I turned my teacher into a frog. Only for one afternoon.”",
      "Jet laughed. “Is that true?”",
      "“Guess,” said Oren, and his eyes were bright.",
      "Jet tried to guess. He looked at Oren’s face, and he still didn’t know."
     ],
     [
      "Jet asked a lot of questions that day. “Why is fire hot? Why is the sky blue? Where do the stars go in the day?”",
      "Oren tried to answer every question. When he didn’t know, he said, “Good question. Let’s find out.” And they looked in his old books together."
     ],
     [
      "When they came out of the tower, the wind was strong. The air was full of red and gold leaves.",
      "“Catch me if you can!” shouted Jet. He ran into the wind, opened his short wings, and flew after the leaves.",
      "He flew low, between the trees. He went under one branch, then over the next. A branch grows out of the side of a tree, and the leaves grow on it."
     ],
     [
      "Artus climbed up on Pip, and they flew after him.",
      "Artus held out his hand and caught a leaf. “Jet, catch!” he said, and he threw it into the wind. Jet caught it in his mouth.",
      "“Again! Throw me another one!” said Jet. So Artus threw leaf after leaf, and Jet caught every one."
     ],
     [
      "That evening Jet was very tired. He lay down by Grandma’s fire with a red leaf on his nose.",
      "“Did you learn anything today?” asked Grandma.",
      "Jet thought about it. “A mistake is not the end,” he said. “You can learn from it. And Oren looks very funny when he is wet.”"
     ]
    ],
    stretch: [
     "afternoon",
     "caught",
     "frog",
     "lay",
     "threw",
     "tower"
    ]
   }
  },
  {
   id: "jg-snow",
   chapter: 11,
   targets: [
    "winter",
    "threw",
    "weather",
    "doctor",
    "carrying",
    "fallen",
    "awake",
    "cool"
   ],
   mid: {
    title: "The Snow Fight",
    pages: [
     [
      "After autumn came winter. In winter the weather gets cold, and in this land there was snow. The weather is what the sky does: sun, rain, wind or snow.",
      "One morning Artus looked out of the window. Snow had fallen in the night. It still came down, and everything was white: the trees, the roof, the garden, the hill.",
      "“Snow!” he shouted. “Pip, Jet, wake up! There’s snow!”"
     ],
     [
      "They ran out into the cold. The snow was deep and soft. Jet had never seen snow before. He put his nose in it and jumped back.",
      "“It’s so cold!” he said.",
      "“It’s just snow,” said Artus. And then he threw a snowball at Pip, right on his nose."
     ],
     [
      "“Oh, you want a fight?” said Pip. He took a big lot of snow with his tail and threw it at Artus. Artus fell into the snow and laughed.",
      "Jet hid behind a tree. He made a small snowball, but every time he held it, it went soft and wet in his warm claws.",
      "“Your claws are too warm,” said Artus. “Make them cool, like the snow.” So Jet put his claws in the snow, and they got cool, and then his snowballs were good."
     ],
     [
      "Then the ground began to move. BOOM. BOOM. It was Gus, walking up the hill.",
      "“I want to make a snowman,” he said. “A big one.”",
      "Gus made three balls of snow, each one as big as a house, and put them on top of each other. It was the biggest snowman in the world."
     ],
     [
      "Jet hid behind the giant snowman and threw snowballs at Artus and Pip. They couldn’t find him.",
      "Grandma looked out from the door with a cup of hot chocolate.",
      "“Come in soon,” she said. “The weather is getting cold.”",
      "But then she began to cough. And she didn’t stop. It was a bad cough, and it went on and on."
     ]
    ],
    stretch: [
     "boom",
     "claws",
     "cough",
     "getting",
     "snowball",
     "snowballs",
     "snowman",
     "walking"
    ]
   },
   end: {
    title: "Jet Flies Alone",
    pages: [
     [
      "That night Grandma was in bed. She was hot, then she was cold, and her cough was worse.",
      "“We need a doctor,” said Artus. A doctor is someone who knows how to help you when you are ill.",
      "“Oren knows a lot about that,” said Pip. “He has a red drink for a bad cough. I’ll fly to his tower and get it.”"
     ],
     [
      "But when Pip went out, the weather was very, very bad. The snow came down so hard that you couldn’t see your own claws.",
      "Pip went up and came down again. “The snow is too heavy on my big wings,” he said. “I can’t get through.”"
     ],
     [
      "Jet looked out at the snow. Then he looked at Grandma in her bed, with her bad cough.",
      "“My wings are small,” he said. “Not much snow can get on small wings. I can go.”",
      "“No,” said Artus. “It’s too dark, and you are too small.”",
      "But Jet was already out of the door."
     ],
     [
      "It was a very, very hard night. The wind pushed him down, and the snow went in his eyes. His short wings began to hurt.",
      "But he didn’t stop. He flew low, just over the trees, all the way to the tower. Oren was awake, reading by a candle. He was the only one awake in the whole land.",
      "Oren gave Jet a small basket with the red drink in it. “Fly slowly,” he said."
     ],
     [
      "Jet flew back carrying the basket in his mouth. Carrying a thing is to have it with you as you go. The basket was heavy, and the wind was strong, but Jet didn’t let it go.",
      "When he came in at Grandma’s door, so much snow had fallen on him that he was white from his nose to his tail. Artus took the basket from his mouth and gave Grandma the red drink."
     ],
     [
      "By the morning, Grandma’s cough was better. She sat up in bed and looked at Jet, who was sleeping by her feet.",
      "“He flew all the way to the tower?” she said. “In that weather? Alone?”",
      "“He did,” said Artus.",
      "Grandma put her claw on Jet’s head, very slowly. Her eyes were wet. “Not so small after all,” she said."
     ]
    ],
    stretch: [
     "basket",
     "claw",
     "claws",
     "cough",
     "reading",
     "tower",
     "whole"
    ]
   }
  },
  {
   id: "jg-sky",
   chapter: 11,
   targets: [
    "spring",
    "often",
    "baby",
    "large",
    "count",
    "whole",
    "clear",
    "won"
   ],
   mid: {
    title: "A Race in the Clouds",
    pages: [
     [
      "Then winter was over. The snow went away, the first flowers came out, and it was spring.",
      "In spring, the sky dragons have their eggs. So in spring Pip often flew up to see his mother Rubi, the queen of the sky dragons. Often is another word for many times.",
      "This time, Artus and Jet came too."
     ],
     [
      "Above the clouds, the sky was clear and blue. Not one cloud was over them, only under them, like a white sea.",
      "Flint, the young blue dragon, was there. Flint was bigger than Jet but not as big as Pip.",
      "“So you are Pip’s little cousin,” said Flint. “Can you fly fast?”"
     ],
     [
      "“More quickly than you,” said Jet.",
      "“Let’s see,” said Flint. “A race around the three tall clouds and back. The first one back has won.”",
      "And they were off!"
     ],
     [
      "Flint was fast. His wings were bigger, and he went around the first cloud before Jet was half way there.",
      "But Jet was small and fast too. He didn’t go around the second cloud. He went right through it, and came out first, before Flint.",
      "“Stop that!” shouted Flint. “That’s not fair!”"
     ],
     [
      "They went around the last cloud, wing to wing. Pip and Artus shouted for Jet. Rubi looked down from her rock and smiled.",
      "In the end, Flint was first, but only by the end of his nose.",
      "“You won,” said Jet. He was very tired.",
      "“Only just,” said Flint, and he smiled. “You fly well for a little one. Next time you can win.”"
     ]
    ],
    stretch: [
     "fair",
     "race"
    ]
   },
   end: {
    title: "Eggs in the Nests",
    pages: [
     [
      "In the evening Rubi took them to the nests. On the rocks were large round nests. Large is another word for big.",
      "In every nest there were eggs: red ones, blue ones, green ones and gold ones.",
      "“Let me count them,” said Jet. “One, two, three, four…” He stopped at twenty. “There are too many to count!”"
     ],
     [
      "“There are one hundred eggs this spring,” said Rubi. “Soon each one will open, and a baby dragon will come out. A baby is very, very young. It is only just here in the world.”",
      "Jet looked at the eggs. “Was I a baby too?” he asked.",
      "“Every dragon was a baby once,” said Rubi. “Even me. Even the old, old dragons in the stars.”"
     ],
     [
      "She looked at Pip, and her eyes were soft.",
      "“Pip’s egg was here once,” she said. “In this nest. Then a storm came and took it away. That was the worst night of my whole life. For a whole year I looked for him.”",
      "Pip put his head next to hers. Nobody said anything for a long time."
     ],
     [
      "“That is why we keep the gate closed,” said Rubi. “The white gate with the two stone dragons. It only opens for two who trust each other. Bad things stay out, and our babies stay safe.”",
      "Jet looked at the gate a long way off. It was very big, and very white, and it was closed."
     ],
     [
      "Then Jet saw something else. A long way away, low in the sky, there was a dark grey cloud. Everywhere else, the sky was clear.",
      "In the middle of the dark cloud, there were two small silver lights. They looked like eyes.",
      "Jet looked again, and they were gone."
     ],
     [
      "“Artus,” whispered Jet. “Did you see that? In the grey cloud?”",
      "Artus looked. “I only see a cloud,” he said.",
      "“I think it had eyes,” said Jet.",
      "Artus looked for a long time. But the cloud was just a cloud now, and the sun was going down, and the whole sky was gold."
     ]
    ],
    stretch: [
     "storm",
     "trust"
    ]
   }
  },
  {
   id: "jg-stranger",
   chapter: 11,
   targets: [
    "speak",
    "seem",
    "reason",
    "choose",
    "join",
    "unless",
    "share",
    "sign"
   ],
   mid: {
    title: "The Old Grey Dragon",
    pages: [
     [
      "They were with the sky dragons for some days. Jet was happy there, but not always.",
      "The big dragons often said things like “Stay with the babies, Jet,” or “That is not for little ones.”",
      "One evening Pip and Flint flew to the mountains a long way off. Jet wanted to go too. “No,” said Pip. “It is too long a way for you. Stay here with Artus.”"
     ],
     [
      "Jet was angry. He went to the end of the clouds and sat on a rock, alone.",
      "“I am not a baby,” he said to nobody.",
      "“No,” said a voice. “You are not.”",
      "Jet jumped. On the next rock sat an old grey dragon. Jet had not seen him come. He was thin, and he walked like a very old dragon. He had a hood made of cloud, and he had a kind face."
     ],
     [
      "“Who are you?” said Jet.",
      "“Just an old dragon who lost his way,” he said. He began to speak slowly, in a soft voice. To speak is to say words.",
      "“I saw you in the race today. You flew through the cloud. That was very good thinking. The others don’t seem to see how good you are.”"
     ],
     [
      "Jet sat up a little. Nobody had ever said that to him before.",
      "“They think I am too small,” he said.",
      "“Small is not the same as weak,” said the old dragon. “The best things often come in small eggs.”",
      "Jet looked at him. He seemed so kind. There was no reason to be scared of him, was there? A reason is the why of something."
     ],
     [
      "They sat there until the stars came out. The old dragon knew everything about the sky: every wind, every star, every cloud.",
      "Then he stood up. “I must go,” he said. “I have no place to sleep. The gate will not open for me unless two dragons open it together. Unless is like if not.”",
      "“Will you come back tomorrow?” asked Jet.",
      "“If you want,” said the old dragon. “But this must be our secret. Can you keep a secret, Jet?”"
     ]
    ],
    stretch: [
     "hood",
     "race",
     "thinking"
    ]
   },
   end: {
    title: "The Gate in the Night",
    pages: [
     [
      "The next evening Jet went back to the rock, and the old dragon was there. And the next evening, and the next.",
      "Jet told him everything: about the egg nests, about the race, about Pip and Artus. The old dragon heard every word.",
      "Jet didn’t tell Artus. It was a secret, and you don’t share a secret. To share is to give some to others."
     ],
     [
      "On the fourth evening, the old dragon looked cold and tired. He had a bad cough, like Grandma in the winter.",
      "“The nights are cold out here,” he said. “I am too old to sleep on a rock. If only the gate would open. Just for one night.”",
      "Jet thought about Grandma in her bed. He thought about the red drink in the basket."
     ],
     [
      "“I can open the gate,” said Jet. “If Flint helps me. It opens for two.”",
      "“You would do that for me?” said the old dragon. “But you must choose, Jet. If you choose to help me, you must not tell the big dragons. For some reason, they don’t like me.”",
      "Jet didn’t like that. But the old dragon looked so cold."
     ],
     [
      "That night, Jet woke Flint.",
      "“There is an old dragon by the gate,” he whispered. “He is cold and ill. Will you join me? To join is to come and do it with me.”",
      "Flint looked at Jet for a long time. “Do you trust him?” he asked.",
      "“Yes,” said Jet. “Do you trust me?”",
      "“Yes,” said Flint."
     ],
     [
      "The two little dragons flew to the big white gate in the dark. They put their claws on the cold white stone, side by side, and pushed.",
      "For a moment there was nothing. Then the stone dragons on the gate opened their gold eyes. That was the sign that the gate heard them. A sign shows you something without words."
     ],
     [
      "Slowly, the great gate opened.",
      "There stood the old grey dragon in his hood of cloud. He smiled at them. “Thank you,” he said. “Thank you so much.”",
      "But as he came through the gate, Jet saw something new. On a thin chain, the old dragon had a small black stone. And for one moment, it gave out a dark light.",
      "It did not seem like a good sign at all."
     ]
    ],
    stretch: [
     "basket",
     "chain",
     "claws",
     "cough",
     "hood",
     "race",
     "trust"
    ]
   }
  },
  {
   id: "jg-storm",
   chapter: 11,
   targets: [
    "caught",
    "pulled",
    "net",
    "rest",
    "known",
    "wear",
    "fact",
    "crowd"
   ],
   mid: {
    title: "The Storm King",
    pages: [
     [
      "The old dragon walked into the land of the sky dragons. He did not walk like an old dragon any more. He stood up tall, then more tall, and more tall still.",
      "His hood of cloud went away in the wind. Under it was a huge dragon, long and thin, as dark and grey as a storm. His eyes were cold and silver, the eyes from the grey cloud."
     ],
     [
      "“Vorn,” said a voice. It was Rubi. She came down from her mountain, and the rest of the sky dragons came behind her, a great crowd of them. A crowd is a lot of people, or a lot of dragons, all in one place.",
      "“So, sister,” said Vorn. “It has been a long time.”",
      "Jet looked from one to the other. Sister?"
     ],
     [
      "“You can’t come in here,” said Rubi. “You know that. You have known it for a hundred years. Everybody has known it.”",
      "“I know,” said Vorn. “But the gate opened for me. Two little dragons opened it. They trust me.” He looked at Jet and smiled a thin smile. “Thank you, little Jet.”",
      "The whole crowd turned and looked at Jet. Jet felt sick."
     ],
     [
      "Then Vorn opened his mouth, and the sky went black.",
      "Wind came from everywhere. Rain came down so hard that it hurt. And lightning came out of Vorn’s horns, again and again.",
      "Rubi flew at him with fire, but Vorn was ready. The lightning made a net around her, a net of white light, and she was caught. A net is like a big bag full of holes. People catch fish in nets."
     ],
     [
      "Rubi pulled at the net. She pulled with her claws and her teeth. But every time she put a claw on it, the lightning hurt her, and the net held.",
      "“Let her go!” shouted Pip.",
      "“Why?” said Vorn. “I wanted this for a hundred years. The queen caught in a net, and the sky for me.”"
     ]
    ],
    stretch: [
     "claw",
     "claws",
     "hood",
     "horns",
     "sister",
     "storm",
     "teeth",
     "trust"
    ]
   },
   end: {
    title: "Thank You, Little Jet",
    pages: [
     [
      "Pip flew at Vorn with Artus on his back. Pip’s fire was big and hot, and it hit Vorn.",
      "But Vorn only laughed. He opened one wing, and the wind threw Pip back, over and over, into the clouds. Artus held on to Pip as hard as he could."
     ],
     [
      "Then the storm came down on the nests.",
      "Black clouds came over the rocks like big hands. They took the nests, one after the other, with all the eggs in them, and pulled them up into the sky.",
      "“The eggs!” shouted Rubi from the net. “Not the eggs!”"
     ],
     [
      "“I will take good care of them,” said Vorn. “When they open, the babies will see only me. They will think I am their king. And in a few years, I will have a whole sky full of storm dragons.”",
      "Then he put a claw on the black stone on his chain. “I wear this for a friend,” he said. “An old wizard gave it to me. He wants me to say something to you, Artus. He says: soon.”"
     ],
     [
      "Artus went cold. A piece of the black ring. It was a piece of Grax’s ring, and Vorn wears it.",
      "“In fact,” said Vorn, “I must thank you too. It is a fact. Without your little friend, I could not come in. Nobody could. The gate only opens for two who trust each other. And you trusted me, didn’t you, Jet?”",
      "Every dragon in the crowd looked at Jet."
     ],
     [
      "Jet could not look at them. He could not look at Rubi in her net, or at Pip, or at Artus.",
      "It was because of him. All of it. The eggs, the storm, the net. He opened the gate.",
      "“Jet,” said Artus. “Jet, wait…”",
      "But Jet opened his short green wings and flew. He flew away from the rocks, away from the nests, away from everybody, into the black storm."
     ],
     [
      "“Jet!” shouted Artus. “JET! Come back!”",
      "But the wind took his voice away.",
      "Artus looked into the dark for a long time. The rain ran down his face, and he didn’t know what was rain and what was something else.",
      "For the rest of that night, nobody could sleep. And a long way away, in the storm, a little red dragon flew on alone."
     ]
    ],
    stretch: [
     "chain",
     "claw",
     "ring",
     "storm",
     "trust",
     "trusted"
    ]
   }
  },
  {
   id: "sk-dark",
   chapter: 12,
   targets: [
    "kitchen",
    "milk",
    "spoon",
    "begin",
    "thinking",
    "feeling",
    "whether",
    "week"
   ],
   mid: {
    title: "Out of the Storm",
    pages: [
     [
      "When the sky began to get light, the storm was still there. Rubi was still in the net of lightning, and the nests were gone.",
      "Pip came back out of the clouds with Artus on his back. His wings were hurt, but he could still fly.",
      "“Go!” shouted Rubi from the net. “Go home, Pip! Take Artus and Flint with you. Find Jet!”"
     ],
     [
      "“We can’t leave you!” shouted Pip.",
      "“You can’t help me now,” said Rubi. “Not like this. Go, and come back when you can. I will be here.”",
      "Flint jumped up on Pip’s back next to Artus. Pip opened his hurt wings, and they jumped off the end of the clouds."
     ],
     [
      "They flew through the storm all morning. The rain hit them like little stones. Lightning was all around them, and once it went so close that Artus could smell it.",
      "Artus held on to Pip, and Flint held on to Artus.",
      "Nobody said a word. They were all thinking about Jet. Was he out here somewhere, alone, in this storm?"
     ],
     [
      "At last they came down out of the clouds, over Grandma’s house. But even here, there was rain. Grey clouds came in over the hills from the sea.",
      "“The storm is coming here too,” said Pip.",
      "Grandma ran out of the house. She looked at Pip’s hurt wings, at Flint, and at Artus. “Where is Jet?” she said."
     ],
     [
      "Artus didn’t know how to begin. To begin is to start.",
      "So Grandma took them inside, into the warm kitchen. A kitchen is the room where you make food.",
      "She put some milk in a pan on the fire and made it hot. Then she put in some honey, and she turned it slowly with a big spoon.",
      "“Now,” she said, and gave them each a cup of hot milk. “Begin at the beginning.”"
     ]
    ],
    stretch: [
     "beginning",
     "smell",
     "somewhere",
     "storm"
    ]
   },
   end: {
    title: "Grandma Knows",
    pages: [
     [
      "So Artus told her everything: the old grey dragon, the gate, the storm, the net around Rubi, the eggs in the black clouds.",
      "And Jet, flying away into the dark.",
      "When he got to the end, nobody said anything. The rain hit the kitchen window. Grandma turned her spoon in her milk, around and around."
     ],
     [
      "“It’s because of me too,” said Artus at last. “I knew Jet was not happy. I knew the big dragons said he was too small. I should have asked him what he was feeling.”",
      "“How are you feeling now?” said Grandma.",
      "“Sad,” said Artus. “And scared. I don’t know whether Jet is safe. I don’t even know whether he is cold, or hungry, or hurt.”"
     ],
     [
      "Grandma put her claw on his hand.",
      "“We will find him,” she said. “And I am thinking that it is time I told you something. I know Vorn.”",
      "Everybody looked at her.",
      "“I knew him a long time ago,” said Grandma. “When he was young, and I was young too.”"
     ],
     [
      "Outside, it began to rain more and more. The wind went around the house and through the trees.",
      "“It was a week like this one,” said Grandma. “A week is seven days. There was rain every day of that week. Day after day after day.”",
      "Pip looked at her. “What week?”",
      "“The week your egg was lost, Pip,” said Grandma."
     ],
     [
      "Nobody said anything. Pip didn’t move at all.",
      "“Vorn and the storm,” he said slowly. “It was the same storm, wasn’t it? The storm that took my egg?”",
      "“Yes,” said Grandma. “I am not sure whether you are ready to hear the whole story. But I think you must.”"
     ],
     [
      "She put down her spoon.",
      "“Drink your milk,” she said. “It is a long story, and a sad one. And it begins with two eggs in one nest.”",
      "Outside, the storm came over the hills, and the rain came down on the roof of Grandma’s house. It did not stop for a week."
     ]
    ],
    stretch: [
     "claw",
     "storm"
    ]
   }
  },
  {
   id: "sk-past",
   chapter: 12,
   targets: [
    "brother",
    "sister",
    "prince",
    "princess",
    "lead",
    "followed",
    "change",
    "built"
   ],
   mid: {
    title: "Two Eggs in One Nest",
    pages: [
     [
      "“Long ago,” said Grandma, “the queen of the sky dragons had two eggs in her nest. A red one and a grey one.”",
      "“The red egg was Rubi, and the grey egg was Vorn. They were sister and brother. Your mother has a brother, Pip. Vorn is her brother.”",
      "Pip said nothing. His eyes were very big."
     ],
     [
      "“They were the children of the queen,” said Grandma. “So Rubi was a princess, and Vorn was a prince. A prince is the boy of a king or a queen, and a princess is the girl.”",
      "“When they were little, they were the best of friends. They flew together, and they did everything together. No dragon could fly as quickly as Vorn, and no dragon was as kind as Rubi.”"
     ],
     [
      "“Then the old queen grew old and ill. One day she had to choose who would be the next queen or king. Who would lead the sky dragons after her.”",
      "“To lead is to go first and show the others the way,” said Grandma. “Vorn wanted to lead. He wanted it more than anything.”"
     ],
     [
      "“But when the queen asked the sky dragons, they all wanted Rubi. Rubi was kind. She was there for the little ones and the old ones. The dragons followed her because she was good to them. Where she went, they followed.”",
      "“So the queen said that Rubi would be the next queen. And on that day, Vorn began to change.”",
      "“To change is to be different from before,” said Flint in a small voice.",
      "“Yes,” said Grandma. “And he did change, but into something bad.”"
     ],
     [
      "“Vorn went away, a long way off, to the end of the sky. He built himself a castle out of storm clouds. He found out how to make the wind and the rain and the lightning do what he said.”",
      "“Every year, his storms got bigger. And every year he got more cold inside.”",
      "“A castle he built from storms,” said Pip slowly. “A castle as cold as he is.”",
      "Artus looked at the black window. “That is where he is now,” he said. “In his castle of storms.”"
     ]
    ],
    stretch: [
     "grew",
     "storm",
     "storms"
    ]
   },
   end: {
    title: "The Night the Egg Fell",
    pages: [
     [
      "“Then, one spring,” said Grandma, “Vorn came back. He came in the night, in the biggest storm of a hundred years.”",
      "“He wanted to take the eggs. If he had the babies, he thought, they would follow him. They would think he was their king. And one day they would help him to take the sky from his sister.”"
     ],
     [
      "“The storm came down on the nests,” said Grandma. “Just like last night. The wind took the nests up into the sky.”",
      "“But Rubi didn’t let him take them. She flew into the storm and had a great fight with her brother, fire against lightning. Her fire went through his wing, and he went down into the clouds.”",
      "“That is why his wing has a hole in it,” said Artus."
     ],
     [
      "“Yes,” said Grandma. “Vorn ran away, and the dragons got their nests back. All but one egg.”",
      "“When the wind took the nests, one egg fell out. A red egg. It fell down, down, through the clouds, into a forest a long way away.”",
      "Pip looked at his claws."
     ],
     [
      "“Under an old tree,” he said. “In the forest. And a boy found it.”",
      "Artus put his hand on Pip’s side. “I found it,” he said. “Under the old tree. It was warm, and it was red, and it was the best thing I ever found.”",
      "Pip put his big head next to Artus. They didn’t say anything for a long time."
     ],
     [
      "“So Vorn is the reason I grew up with you,” said Pip at last. “In your house, and not with my mother.”",
      "“Yes,” said Grandma. “And now he has the eggs again. All of them. This time Rubi can’t stop him.”",
      "The rain hit the window. A long way off, there was lightning over the sea."
     ],
     [
      "Flint stood up. “Then we must stop him,” he said. “The four of us.”",
      "“Four?” said Artus.",
      "“Pip, you, me,” said Flint. “And Jet. The gate only opened because Jet and I opened it together. If anyone can get in, it’s us.”",
      "Artus looked at him. “Then first,” he said, “we must find Jet.”"
     ]
    ],
    stretch: [
     "claws",
     "grew",
     "storm"
    ]
   }
  },
  {
   id: "sk-search",
   chapter: 12,
   targets: [
    "duck",
    "hen",
    "goat",
    "lamb",
    "pony",
    "rough",
    "fence",
    "yard"
   ],
   mid: {
    title: "Looking for Jet",
    pages: [
     [
      "The next morning, Pip’s wings were better, and they went to look for Jet. Artus rode on Pip, and Flint flew next to them.",
      "They flew over the forest, where Pip’s egg was found long ago. They flew over the mountains and the rivers. They shouted his name until they had no voice."
     ],
     [
      "They looked for him in the wild forest. They looked in the hot sand, where there was nothing but sand everywhere you looked.",
      "They looked over the sea. The sea was rough that day. Rough water is not still and quiet. It has big waves, and it moves up and down.",
      "But there was no little red dragon anywhere."
     ],
     [
      "On the way back, the rain began again. And when they came down over the hills, they saw that Vorn’s storm was over Gus’s farm.",
      "The rain came down hard. The river was over its sides, and the water went into the fields and the barn.",
      "Gus stood in the middle of it, and the water came up to his legs."
     ],
     [
      "“My animals!” he shouted. “Help me! The water is still coming up!”",
      "In the water there were ducks and hens, goats and lambs. A duck can swim, but a hen can’t. And a lamb is a baby sheep. It is very small, and it can’t swim at all."
     ],
     [
      "Pip flew down low over the water. Artus put out his hands and took a little lamb. Flint took two hens in his claws.",
      "Gus took the cows and goats in his big hands, three at a time, and took them up to the hill, where the water couldn’t go.",
      "Only the ducks were happy. They swam around and around in the yard, and they didn’t want to leave."
     ]
    ],
    stretch: [
     "claws",
     "rode",
     "storm"
    ]
   },
   end: {
    title: "A Bird with News",
    pages: [
     [
      "By the evening, all the animals were on the hill. The yard of the farm was under water. A yard is the place around a house or a barn. The fence was down too. A fence is like a wall made of wood, to keep animals in.",
      "Daisy the cow stood next to Gus. She was wet, and she looked very angry about it."
     ],
     [
      "There was one more animal, a little brown pony. A pony is a small horse. She was still in the water, and she was scared.",
      "Artus went into the water and took her by the head. “Come on,” he said in a soft voice. “Come with me. It’s all right.” And slowly, the pony followed him up the hill.",
      "“Thank you, Artus,” said Gus. “I didn’t see her.”"
     ],
     [
      "Gus looked at the black sky. “This storm is not like the others,” he said. “It gets bigger every day. Soon it will be everywhere.”",
      "“It’s Vorn,” said Artus. “He is getting more strong every day.”",
      "Then something white flew down out of the rain. It came down on Gus’s big hand."
     ],
     [
      "It was the white cockatoo with the yellow crown, the bird that could talk. They met it under the sea, at the stone door.",
      "“Bad weather!” said the cockatoo. “Bad, bad weather! Very rough! Very wet!”",
      "“Do you know where Jet is?” asked Artus. “A little red dragon? We are looking for him everywhere.”"
     ],
     [
      "The cockatoo put its head to one side.",
      "“Little red dragon,” it said. “Warm island. Lots of sun. Lots of fruit. Sad little dragon. Says nothing. Eats a lot.”",
      "Artus jumped up. “Where? Where is the island?”",
      "“Follow the sun,” said the cockatoo. “Over the rough sea. Where the storm can’t go.”"
     ],
     [
      "Pip looked at Artus. Artus looked at Flint.",
      "“We go at first light,” said Artus.",
      "That night they slept in Gus’s barn, with the cows and the goats and the hens, and the ducks, who came in from the yard at last.",
      "Artus could not sleep. He looked at the rain and thought about a little red dragon on a warm island, alone."
     ]
    ],
    stretch: [
     "cockatoo",
     "fruit",
     "getting",
     "met",
     "storm"
    ]
   }
  },
  {
   id: "sk-island",
   chapter: 12,
   targets: [
    "beach",
    "holiday",
    "banana",
    "lay",
    "problem",
    "usually",
    "fruit",
    "fresh"
   ],
   mid: {
    title: "The Warm Island",
    pages: [
     [
      "They flew all day, after the sun. Behind them was the storm, black and big. But over the sea, the sky was blue.",
      "In the evening, they saw it: a little green island in the blue sea, with white sand all around it.",
      "There were trees full of fruit: yellow bananas, oranges, and big red and green fruit that Artus had never seen before."
     ],
     [
      "They came down on the beach. A beach is where the sand meets the sea.",
      "And there, in the warm sand, lay Jet.",
      "He lay on his back with his feet in the air and a banana in his mouth. A little brown kiwi sat on his head. Next to him, a big old turtle was sleeping in the sun."
     ],
     [
      "“Jet!” shouted Artus. He ran across the sand.",
      "Jet looked up. For a moment his eyes were bright and happy. Then they weren’t. He turned his head away.",
      "“Oh,” he said. “It’s you.”"
     ],
     [
      "“We looked everywhere for you!” said Artus. “Are you all right? Are you hurt?”",
      "“I’m all right,” said Jet. “I’m on holiday. A holiday is when you don’t have to do anything. You just lie in the sun and eat fruit. This is Kiwi, and that is Old Turtle.”",
      "The kiwi looked at Artus. Artus looked at the kiwi. “Wait,” he said. “Is that the kiwi who took Pip’s cake?”"
     ],
     [
      "“Yes,” said Jet. “He usually takes everything. He usually takes my bananas too. But he is a good friend. He doesn’t ask questions.”",
      "The turtle opened one eye. “On this beach,” he said slowly, “we don’t talk about problems. A problem is something that is hard to make right. On this beach, there are no problems. Only fresh fruit and warm sand.”",
      "Then he closed his eye again."
     ]
    ],
    stretch: [
     "kiwi",
     "storm",
     "turtle"
    ]
   },
   end: {
    title: "Jet Says No",
    pages: [
     [
      "Artus sat down in the sand next to Jet.",
      "“Jet,” he said, “Vorn has the eggs. All of them. Rubi is still in the net. His storm is everywhere now. Gus’s farm is under water.”",
      "Jet ate his banana. He didn’t look at Artus."
     ],
     [
      "“We need you,” said Artus. “Flint says the gate only opened because the two of you opened it. If anyone can get into Vorn’s castle, it’s you.”",
      "“No,” said Jet.",
      "“Jet…”",
      "“No!” Jet stood up. The kiwi fell off his head. “Don’t you see? I am the problem! I opened the gate! Everything I do goes bad!”"
     ],
     [
      "“That’s not true,” said Pip.",
      "“It is!” said Jet. “I wanted to be big. I wanted to show everyone I was not a baby. So I didn’t tell anyone, and I let Vorn in. Because of me, the babies are gone.”",
      "He sat down again in the sand. “I’m too small,” he said in a very small voice. “I’m too small, and I only make things worse. You are better without me.”"
     ],
     [
      "Artus didn’t know what to say. He looked at Pip. Pip looked at the sea.",
      "The turtle opened his eye again. “You heard him,” he said. “He is on holiday. Have some fruit. It’s fresh. We took it from the trees this morning.”",
      "Flint got up. “Come on,” he said. “We can’t make him come.”"
     ],
     [
      "That night, Artus lay on the beach and looked at the stars. He couldn’t sleep.",
      "Usually he was good at thinking of a plan. But tonight, he had no plan at all. Jet didn’t want to come. Pip was still tired. Flint was only a young dragon.",
      "And Vorn was bigger than all of them."
     ],
     [
      "“We’ll go without him,” said Artus at last. “Tomorrow we fly to Vorn’s castle. Just the three of us.”",
      "“Without Jet,” said Pip. It was not a question.",
      "Artus looked over at the trees, where the little red dragon lay with his back to them. “Without Jet,” he said.",
      "In the trees, the little red dragon did not move. But his eyes were open, and he heard every word."
     ]
    ],
    stretch: [
     "kiwi",
     "plan",
     "storm",
     "turtle"
    ]
   }
  },
  {
   id: "sk-cloud",
   chapter: 12,
   targets: [
    "plan",
    "clue",
    "somewhere",
    "towards",
    "during",
    "cover",
    "less",
    "monster"
   ],
   mid: {
    title: "The Castle of Storms",
    pages: [
     [
      "In the morning, Jet was not on the beach. Artus looked for him, but he didn’t find him.",
      "So the three of them flew back over the sea, towards the storm. Towards is the way to something. They flew right at the black clouds."
     ],
     [
      "“We need a plan,” said Pip. A plan is what you think of before you do something, so you know how to do it.",
      "“Vorn’s castle is somewhere in the middle of the storm,” said Artus. “Somewhere is a place, but you don’t know which place. We don’t know where it is. But I have a clue.”",
      "“A clue?” said Flint.",
      "“A clue is a little thing that helps you find the answer,” said Artus. “Look at the lightning.”"
     ],
     [
      "They looked. The lightning came out of the clouds everywhere. But most of it went one way, towards one big dark cloud, like rivers going into the sea.",
      "“The lightning goes to its home,” said Artus. “Follow the lightning, and we find the castle.”",
      "“And then?” said Flint.",
      "“Then you stay outside,” said Artus. “Pip and I go in. During the night the storm is less strong. During the night is while it is night. Less is not so much.”"
     ],
     [
      "They sat on a cloud until it was dark. Then they followed the lightning, through the rain, into the middle of the storm.",
      "And there it was. A castle made of storm clouds, as big as a mountain. Its walls were grey and black, and lightning ran up and down them like water."
     ],
     [
      "Flint was outside, on a dark cloud. Pip and Artus went in through a hole in the wall.",
      "Inside, it was very quiet. There was no rain and less wind. Everything was grey: grey floors, grey walls, grey stairs going up and up.",
      "Artus took a piece of cloud and put it over himself to cover his red scarf. Pip put grey cloud over his gold wings. Now they were grey too."
     ]
    ],
    stretch: [
     "scarf",
     "storm"
    ]
   },
   end: {
    title: "Caught",
    pages: [
     [
      "They went up the grey stairs, slowly, without a sound. At the top was a huge room.",
      "And there were the nests, every one of them. A hundred eggs, red and blue and green and gold. Over them was a net of lightning, the same as the net around Rubi.",
      "Artus wanted to shout. The eggs were safe. For now."
     ],
     [
      "Vorn was there too. He lay at the other end of the room with his eyes closed. In his claw he held the black stone on its chain.",
      "From the stone came a voice. A cold voice that Artus knew very well.",
      "“When the babies come out, bring their fire to me,” said the voice. It was Grax. “All of it.”",
      "“I will,” said Vorn. “And then the sky is all for me.”"
     ],
     [
      "Pip looked at Artus. Artus didn’t say a word, and Pip didn’t say a word.",
      "He went to the next nest, very slowly, under the cover of his cloud. The net of lightning had a small hole. Through the hole, Artus could just touch one egg. A gold one.",
      "He put his hand in, and took it."
     ],
     [
      "Then the cloud went off him, and his red scarf was there for everybody to see.",
      "Vorn opened his eyes.",
      "“Well, well,” he said. “A boy in my castle. And a dragon under a cover of cloud. Did you really think I would not see you?”"
     ],
     [
      "Pip jumped between Artus and Vorn and made a great fire. But Vorn opened his mouth, and lightning came out. In a moment Pip was in a net of white light, just like his mother.",
      "“Pip!” shouted Artus.",
      "“Run!” shouted Pip. “Take the egg and run, Artus! Don’t stop!”"
     ],
     [
      "Artus didn’t want to go. But he looked at the egg in his hands, and he ran.",
      "He ran down the grey stairs, out through the hole in the wall, and into the storm.",
      "Behind him came Vorn’s voice: “Run, little boy. Run to your little friends. I am not a monster, you know. A monster is something big and bad that you are scared of. I am a king. And soon, everybody will see it.”"
     ]
    ],
    stretch: [
     "chain",
     "claw",
     "scarf",
     "storm"
    ]
   }
  },
  {
   id: "sk-stars",
   chapter: 12,
   targets: [
    "hero",
    "rode",
    "send",
    "although",
    "however",
    "listening",
    "body",
    "finish"
   ],
   mid: {
    title: "The Gold Egg",
    pages: [
     [
      "Flint was there, outside on the dark cloud. Artus jumped up on his back with the egg.",
      "“Where is Pip?” said Flint.",
      "“Vorn has him,” said Artus. “Go! Fly!”",
      "Flint was not as big as Pip, and Artus was heavy for him. However, he didn’t stop. He flew all night, through the rain and the wind."
     ],
     [
      "Artus rode on Flint’s back with the egg in his hands. He rode all night, over the black sea, back towards the warm island. His body was cold and wet, and his hands began to hurt.",
      "But he didn’t let it go. Not for a moment."
     ],
     [
      "When they came to the island, it was still night. The moon was on the water. Flint came down on the beach, and his whole body fell down in the sand. He was too tired to move.",
      "Jet was on the beach. He was sitting by himself, looking at the sea, at the storm.",
      "He looked up and saw Artus, wet and tired, with a gold egg in his hands. And no Pip."
     ],
     [
      "“Where is Pip?” said Jet.",
      "“Vorn has him,” said Artus. “He caught him in a net. Like Rubi.”",
      "Jet didn’t say anything. Then Artus came over and gave Jet the gold egg.",
      "“I couldn’t send it home,” said Artus. “To send is to make something go to another place. But no place is safe now. So I took it to you.”"
     ],
     [
      "Jet looked down at the egg. It was warm. And very, very small. It was not even as big as his head.",
      "“Why me?” he said.",
      "“Because you know how it is to be little,” said Artus. “And because, although you made a mistake, you are still my friend. Although is like even if. You can make a mistake and still be good, Jet.”"
     ]
    ],
    stretch: [
     "storm"
    ]
   },
   end: {
    title: "The Dragons in the Stars",
    pages: [
     [
      "Then Artus lay down in the sand next to Flint, and in a moment he was sleeping.",
      "Jet sat by himself with the egg. He was listening to the sea. Listening is when you are quiet and use your ears.",
      "He thought about Pip in the net. He thought about the gate. He thought about the old grey dragon, and how kind he seemed."
     ],
     [
      "“I’m not a hero,” said Jet to the egg. “A hero is someone who is brave and helps others. I’m just a little dragon who let a monster in.”",
      "The egg said nothing. But it was warm in his claws.",
      "Jet took the egg and walked to the end of the island, to a big rock by the sea. He sat down on it and looked up."
     ],
     [
      "And there they were. The old dragons in the stars, flying across the sky with their big wings. The same dragons he looked at with Grandma on the roof, a whole year ago.",
      "Jet looked up at them for a long time. And then he heard a voice. It was soft, and very old, and it came from the stars."
     ],
     [
      "“Jet,” said the voice. “Little Jet. Why are you here?”",
      "Jet jumped. “I ran away,” he said. “I made a big mistake. I opened the gate for Vorn.”",
      "“Yes,” said the voice. “And then?”",
      "“And then I ran away,” said Jet. “Because I was scared. Because I am too small.”"
     ],
     [
      "“You are small,” said the voice. “However, small is not the problem. Running away is the problem. We all made mistakes when we were young. The big ones too. But we did not let a mistake finish us.”",
      "“To finish is to come to the end,” said the voice. “Your story is not finished, little Jet. It is only beginning.”"
     ],
     [
      "Then the stars began to go around, and the great star dragon opened its wings over the whole sky.",
      "“Go back,” said the voice. “Go back to your friends. Be the dragon you are.”",
      "And then the voice was gone, and there were only stars, and the sound of the sea.",
      "Jet looked down at the egg. And for the first time, the egg began to move."
     ]
    ],
    stretch: [
     "beginning",
     "claws",
     "finished",
     "running"
    ]
   }
  },
  {
   id: "sk-hatch",
   chapter: 12,
   targets: [
    "grew",
    "meaning",
    "cub",
    "given",
    "try",
    "pair",
    "tooth",
    "smooth"
   ],
   mid: {
    title: "A Baby in the Morning",
    pages: [
     [
      "Jet sat on the rock all night with the egg in his claws. He kept it warm with his body. He didn’t sleep at all.",
      "The egg was smooth and gold. Smooth is soft, with nothing rough on it, like a stone from a river.",
      "Every now and then it gave a little jump. Tap. Tap, tap."
     ],
     [
      "When the sun came up over the sea, the smooth gold egg opened a little. Then a little more. Then there was a hole.",
      "Out of the hole came a tiny gold nose. Then a pair of tiny gold wings. A pair is two of something, like a pair of shoes or a pair of eyes.",
      "And then the whole baby dragon was there, in Jet’s claws, wet and gold, with very big eyes."
     ],
     [
      "The baby looked up at Jet with big eyes. Then it opened its mouth. There was not one tooth in it. A tooth is one of the hard white things in your mouth.",
      "“Breakfast?” said the baby dragon.",
      "Jet laughed. It was the first time he had laughed for a long time."
     ],
     [
      "Artus woke up and came running across the sand. When he saw the baby, he stopped.",
      "“It came out,” said Jet. “Just now. It says breakfast.”",
      "Artus laughed too. “That was Pip’s first word too,” he said. “It’s a dragon thing.”",
      "Jet gave the baby a little piece of banana. The baby ate it, and then it ate Jet’s claw too, but it didn’t hurt. Not one tooth."
     ],
     [
      "The kiwi came and looked at the baby. The old turtle came very slowly and looked too.",
      "“Well,” said the turtle. “A baby dragon on my beach. That is new.”",
      "The baby looked at Jet and put its head against him. It did not look at Artus, or at the turtle, or at the kiwi. Only at Jet.",
      "“It thinks you are its mother,” said Artus."
     ]
    ],
    stretch: [
     "claw",
     "claws",
     "kiwi",
     "running",
     "shoes",
     "tap",
     "turtle"
    ]
   },
   end: {
    title: "Jet Will Try",
    pages: [
     [
      "Jet looked down at the baby in his claws. It was so small. It needs me, he thought.",
      "And a hundred more like it were in Vorn’s castle, under a net of lightning, with a king who only wanted their fire.",
      "Jet looked at the storm a long way away, black over the sea. And something in him grew strong. It grew, and it grew."
     ],
     [
      "“Artus,” he said. “What is the meaning of big?”",
      "“The meaning?” said Artus.",
      "“The meaning,” said Jet. “What it really is. Is big when your wings are big? Or is it something else?”",
      "Artus thought about it. “I think big is when you don’t run away,” he said. “Even when you are scared.”"
     ],
     [
      "Jet thought about the voice in the stars. “The voice said something,” he said. “It said every big dragon was small once. Like a cub.”",
      "Flint opened his eyes. “A cub?” he said.",
      "“A cub is a very young lion or bear,” said Artus. “Or a young dragon, I think. A cub is not big yet. But it grows.”"
     ],
     [
      "Jet stood up. He gave the baby to Artus, very slowly.",
      "“I’m going back,” he said. “To the gate. To Vorn’s castle. I want to try to make it right.”",
      "“You will try?” said Artus. “Really?”",
      "“I will try,” said Jet. “I can’t say I can do it. But I will try.”"
     ],
     [
      "The old turtle looked at him for a long time.",
      "“Well,” he said. “That is the most a dragon can do. You were given a lot of love, little one, and a lot of fire. Don’t keep them on a beach. They were given to you for a reason.”",
      "Then he went back to sleep."
     ],
     [
      "Jet stood at the end of the island and looked at the storm. The sun was on his red back. The wind was in his green wings.",
      "He was still a little dragon. He had a lot to grow, and he was ready to begin.",
      "And something told Artus that Jet would grow up a lot more quickly than anyone thought."
     ]
    ],
    stretch: [
     "bear",
     "claws",
     "storm",
     "turtle"
    ]
   }
  }
 ]
};
