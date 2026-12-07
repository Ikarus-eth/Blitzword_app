// Jet Grows Up (7 December 2026): Jet's growth story into Ride on Jet. Five story-only parts, no fights, like
// Pip Grows Up. Parent's rule (5 December 2026): Jet earns his own XP from 5 December and grows like Pip did, each
// growth with a short story. It opens at 44,000 Jet XP; quests pause until it is read, and its last right answer
// takes Jet to 45,000 XP, when Artus can ride on him.
// It is set after chapter 14 (Sunny's birthday): Jet is Big Jet, he can fly, but he cannot carry Artus far yet.
// New words (unmet in Artus's report of 7 December 2026, explained in the text): slide, boot, tidy, bush, jacket,
// goat, swing, plant, wash, brush. Questions follow the harder, fair rule of 7 December 2026.
// Answers are written with the right one first ('0'); the game shuffles them.
module.exports = {
  names: ['artus', 'jet', 'pip', 'sunny', 'grandma', 'gus', 'oren', 'rubi', 'bramble'],
  targets: ['slide', 'boot', 'tidy', 'bush', 'jacket', 'goat', 'swing', 'plant', 'wash', 'brush'],
  parts: [
    {
      id: 'jr-small', title: 'Not Big Enough',
      pages: [
        ['The morning after Sunny’s party, the garden was very quiet.', 'Rubi and the ninety nine babies had gone. Pip had gone with them. The babies had to learn to fly over the sea, and Pip was the best teacher in the sky.', '“We will come back in a week,” said Pip. “Be good, little brother.”', '“I am not little,” said Jet. But Pip was already high in the clouds.'],
        ['Jet looked at Artus. “Do you want to go to the river?” he asked. “I can carry you.”', '“All the way?” said Artus.', '“All the way,” said Jet. “I am big now. Look at me.”', 'It was true. Jet was taller than Artus now, and his wings were long and strong. Artus got on his back and held on.'],
        ['Jet ran, and jumped, and flew. They went up over Grandma’s roof, over the apple trees, over the road.', '“Yes!” shouted Artus. The wind was in his hair.', 'But after a short way, Jet began to go down. His wings were tired. He went down, and down, and down.', '“Hold on!” he said.'],
        ['They landed in the mud by the river, and they began to slide. To slide is to move fast over something wet or smooth, when you can’t stop.', 'They went into the river with a big SPLASH.', 'Artus stood up. The water came up to his legs. He had lost one boot. A boot is a big, strong shoe that goes up over your foot. His boot was going down the river, all alone.'],
        ['Jet sat in the mud. He did not laugh.', '“I am not big enough,” he said. “Pip carried you over the mountains. I can’t even carry you to the river.”', '“You carried me home from the city,” said Artus.', '“Only a short way,” said Jet. “I will never be big enough.” And a little green smoke came out of his nose, the way it did when he was sad.'],
      ],
      questions: [
        ['Why did Pip go away with Rubi?', 1, 'To help the babies learn to fly over the sea', 'To find Vorn in the clouds', 'To be away from Jet for a week'],
        ['Why did Jet and Artus come down so soon?', 3, 'Jet’s wings were tired after a short way', 'Artus wanted to look at the river', 'The wind was too strong'],
        ['“They began to slide.” What does that tell you?', 4, 'They moved fast over the wet mud and could not stop', 'They sat down in the mud to rest', 'They walked slowly to the water'],
        ['How did Jet feel at the end, and how can you tell?', 5, 'Sad, because green smoke came out of his nose', 'Happy, because he laughed in the mud', 'Angry, because he shouted at Artus'],
      ],
    },
    {
      id: 'jr-saddle', title: 'Grandma’s Old Saddle',
      pages: [
        ['When they came home, Grandma gave Artus a towel and Jet a big cup of hot milk.', '“You need a new boot,” she said. “There is an old pair in the barn. Go and look.”', 'The barn was not tidy. Tidy means that every thing is in its place. In Grandma’s barn, nothing was in its place. There were boxes on boxes, old tables, old bikes, and a lot of spiders.'],
        ['Artus found the boots. But under the boots, in the dark, he found something else.', 'It was an old brown seat, with long ropes on each side.', '“What is it?” asked Jet.', '“It is a saddle,” said Grandma at the door. “A saddle is a seat you put on an animal’s back, so you can ride. That one is for a dragon.”'],
        ['“Whose saddle is it?” asked Artus.', 'Grandma sat down on an old box. She did not say anything for a long time.', '“It was mine,” she said at last. “When I was a young dragon, a girl rode on my back. Her name was Bramble.”', 'Artus and Jet looked at each other. Somebody rode on Grandma?'],
        ['“Bramble had wild brown hair, like a bush,” said Grandma. “A bush is like a little tree, low and full of leaves. She was little, and she was afraid of nothing. We went everywhere together.”', '“Where is she now?” asked Jet.', '“People get old before dragons do,” said Grandma softly. “She was very old when she went. When I look at the stars, I think of her.”'],
        ['Jet looked at the saddle. It was too small for Pip. But it was too big for Jet.', '“How did you get big enough to carry her?” asked Jet.', 'Grandma smiled. “That is what I asked my grandma,” she said. “She told me: a dragon does not grow when he wants to. A dragon grows when somebody needs him.”', 'Jet did not understand. But he did not forget.'],
      ],
      questions: [
        ['Why did Artus go into the barn?', 1, 'To find a boot to put on', 'To look for the saddle', 'To play with the old bikes'],
        ['“The barn was not tidy.” What was it like?', 1, 'Nothing was in its place, and there were boxes on boxes', 'It was very clean and quiet', 'It was full of dragons'],
        ['Who was Bramble?', 3, 'A girl who rode on Grandma’s back long ago', 'Grandma’s old dragon', 'A bush in Grandma’s garden'],
        ['What did Grandma’s grandma say makes a dragon grow?', 5, 'Somebody who needs him', 'Lots of food and milk', 'Wanting very much to be big'],
      ],
    },
    {
      id: 'jr-lost', title: 'Where Is Sunny?',
      pages: [
        ['Three days later, the rain came. It rained all morning and all afternoon. Grandma said nobody could go out.', 'In the evening, Artus went to Sunny’s bed, by the fire. It was empty.', '“Sunny?” he said. He looked under the table. He looked in the kitchen. He looked behind the door.', 'Sunny was not there.'],
        ['“The window,” said Jet. It was open, just a little. On it, there was a small gold scale.', 'Gus came in from the farm, wet all over. “I saw her,” he said. “She went after a butterfly, up to the hills. I called, but she did not come back.”', '“The hills?” said Grandma. “In this rain? The river comes down from the hills. It will be very high tonight.”'],
        ['Artus put on his new old boots and his jacket. A jacket is a short coat. Grandma gave him a light.', '“Pip is far away,” said Grandma. “I am too old for hills in the rain. Jet, you must go. But be careful.”', '“I will carry Artus,” said Jet. “As far as I can.”'],
        ['Jet carried Artus to the end of Gus’s farm. Then he had to stop and rest. So they walked.', 'They walked by the goats. A goat is an animal with horns and a little beard, and it can climb almost anything. The goats were in their shed, out of the rain. One old goat looked at them, then looked up at the hills.', '“Did she go that way?” asked Artus. The goat said, “Meh.” It sounded like yes.'],
        ['They went up into the hills. It was dark now, and the rain was cold. Artus held the light up high.', 'Then Jet stopped. “Listen,” he said.', 'Over the sound of the rain, there was another sound. A very small voice was singing a song. It was the birthday song from the party. Sunny sings it when she is scared.'],
      ],
      questions: [
        ['How did Artus and Jet know Sunny went out of the window?', 2, 'It was open, and one of her gold scales was on it', 'Gus saw her climb out of it', 'They heard her singing outside it'],
        ['Why was Grandma afraid when she heard “the hills”?', 2, 'The rain would make the river very high', 'There are wolves in the hills', 'Sunny can’t fly up there'],
        ['Why did Grandma send Jet and not Pip?', 3, 'Pip was far away with the babies', 'Pip was too big for the hills', 'Pip was sleeping'],
        ['Why was Sunny singing the birthday song?', 5, 'She sings it when she is scared', 'She wanted another party', 'It was her birthday again'],
      ],
    },
    {
      id: 'jr-river', title: 'The Rock in the River',
      pages: [
        ['They came to the river. It was not a little river now. It was brown and fast, and it went over the rocks with a great sound.', 'In the middle, on a big black rock, sat Sunny. She was wet and cold, and she held on with all her claws. On each side of the rock, the water went by very fast.', 'A little way down the river, there was a waterfall. Artus could hear it.'],
        ['“Sunny!” shouted Artus. “Hold on! We are coming!”', 'Jet flew to the rock and put out his claws. “Come, Sunny. Jump to me.”', 'But Sunny did not move. “I can’t!” she said. “The water is too big! I want Artus!”', 'Jet came back. “She is too scared,” he said. “She will only come to you.”'],
        ['Artus looked at the river. It was much too fast to walk in.', '“Then you must carry me,” said Artus. “Over the water. To the rock.”', 'Jet looked at the river. Then he looked at Artus. “And if my wings get tired? Like at the river by Grandma’s?”', '“Then we get wet,” said Artus. “Sunny needs us.”'],
        ['Artus got on Jet’s back. There was a tree on the side of the river, and the wind made its long branches swing. To swing is to move from one side to the other, again and again.', '“On the third swing,” said Artus. “One, two, three!”', 'Jet jumped into the air. The rain hit them. The wind pushed them down to the water. Jet’s wings went up and down, up and down.'],
        ['In the middle of the river, Jet’s wings began to hurt. They went down. The water was very close now.', '“I can’t,” said Jet. “I am not big enough.”', 'And then he heard it. Not with his ears. Inside him. A dragon grows when somebody needs him.', 'Sunny needed him. Artus needed him. Jet closed his eyes, and he did not stop.'],
      ],
      questions: [
        ['Why could Artus not just walk to Sunny’s rock?', 1, 'The river was much too fast and high', 'The rock was too far up', 'There was ice on the water'],
        ['Why did Sunny not jump to Jet?', 2, 'She was too scared, and she only wanted Artus', 'She was angry with Jet', 'She was sleeping on the rock'],
        ['What did Artus mean by “Then we get wet”?', 3, 'Falling in the river is better than leaving Sunny there', 'He wants to go for a swim', 'Jet can fly them home and stay dry'],
        ['What did Jet remember when his wings began to hurt?', 5, 'Grandma’s words: a dragon grows when somebody needs him', 'Pip’s words: be good, little brother', 'The birthday song from the party'],
      ],
    },
    {
      id: 'jr-hop', title: 'Hop On',
      pages: [
        ['A light came out of Jet. It was green and gold together, like the fire Sunny gave him. It went from his nose to the end of his tail.', 'Under Artus, Jet was growing. His back got bigger. His legs got longer. His wings opened, long and strong, longer than the river.', 'And then they were not going down any more. They were going up.'],
        ['Jet flew to the rock, and he took Sunny softly in his claws. She was very cold.', '“You came,” she said.', '“We will always come,” said Artus.', 'Then Jet went up, high over the river and the waterfall, high into the rain. His wings did not get tired. Artus held on and laughed.'],
        ['Grandma was at the door with a light when they landed in the garden. She looked at Jet for a long time.', '“Well,” she said. “Look at you.”', 'Jet was as big as a house now. Not as big as Pip. But big enough.', 'Sunny was sleeping in his claws. Grandma took her in to her warm bed by the fire.'],
        ['The next morning, the sun came out. Artus gave Jet a wash with the garden water. To wash is to make something clean with water. The mud came off, and his red scales were bright in the sun.', 'Then Artus gave him a brush. A brush has lots of little hard hairs, and it makes things clean and smooth. Jet liked the brush very much. He made a sound like a big cat.'],
        ['Grandma came out with the old saddle. She put it on Jet’s back. It was just right.', '“Bramble would like you,” said Grandma. Then she looked at the plants in her garden. A plant is anything green that grows, like grass, flowers or trees. “Things grow when it is time,” she said. “Not before. Not after.”', 'Jet put his head down by Artus. “Hop on,” he said. And Artus got on his back, and they went up into the blue sky, as far as they wanted to go.'],
      ],
      questions: [
        ['What did the light that came out of Jet look like?', 1, 'Green and gold together, like Sunny’s fire', 'Red, like Rubi’s wings', 'Silver, like the stars'],
        ['How was flying different after Jet grew?', 2, 'His wings did not get tired any more', 'He flew lower over the water', 'He could only fly in the sun'],
        ['Jet was as big as a house. How big was he next to Pip?', 3, 'Still not as big as Pip', 'Bigger than Pip', 'As big as Pip'],
        ['What did Grandma mean by “Things grow when it is time”?', 5, 'You can’t make something grow before it is ready', 'Plants only grow in the morning', 'Jet should stop growing now'],
      ],
    },
  ],
};
