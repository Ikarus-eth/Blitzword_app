// Pip Learns to Fly (30 November 2026): the story chapter that opens when chapter 9 is finished. Five story-only parts,
// no fights. The parent asked for it to feel sophisticated and grand. The last right answer takes Pip to
// 70,000 XP, and he grows into Flying Pip.
// It always opens right after chapter 9 (parent's rule, 30 November 2026), which ends with Max taking Oren to the
// old school across the sea. So the story starts there: they cannot follow over the sea, and Pip must learn to fly.
// It ends on the way home; chapter 10 starts when they come home and tell Grandma and Jet everything.
// Answers are written with the right one first ('0'); the game shuffles them.
module.exports = {
  names: ['artus', 'pip', 'rubi', 'flint', 'oren', 'max'],
  parts: [
    {
      id: 'fly-song', title: 'The Song in the Wind',
      pages: [
        ['It is late at night. Max has taken Oren to the old school on the other side of the sea, and nobody can sleep.', 'Pip sits on the hill and looks at the dark sea. The wind is strong tonight. It moves the trees, and it sings in the grass.', 'Artus comes out of the house in his warm coat. “The sea is too big,” he says. “We can’t walk over it. How can we help Oren?”', '“Listen,” says Pip. “Can you hear the wind?”'],
        ['Artus listens. He can hear the trees, and he can hear an owl. That is all.', '“The wind is singing,” says Pip. “It is an old, old song. I don’t know where I heard it. But I know every word.”', 'Then Pip sings too, very quietly. His eyes shine, and the gold light comes back on his wings.', 'Artus has never heard Pip sing like that before.'],
        ['Then a great shadow moves over the moon.', 'Artus looks up. It is a dragon, a very big red dragon. She is bigger than the house, bigger than the old tree, bigger than anything Artus has ever seen. Her wings are so big that the clouds move when she flies.', 'She flies once around the moon. Then she flies away over the mountains, and she is gone.', 'Something falls from the sky. It falls over and over, and it lands in the grass next to Pip.'],
        ['It is a dragon scale, as big as a plate. It is warm, and it is red, the same deep red as Pip’s egg.', 'Pip holds it, and he does not say a word for a long time.', '“Artus,” he says at last. “I think she came for me. I think she is calling me.”', '“A dragon who can fly,” says Artus. “Maybe she can help us get over the sea.”', '“Then I have to fly too,” says Pip.'],
        ['So Pip tries. He opens his big wings, and he runs down the hill. He jumps, and he moves his wings up and down, up and down, very fast.', 'For a moment, his feet come off the ground.', 'Then, BOOM! He lands in a big pile of leaves.', 'Artus runs down the hill. Pip has leaves on his head and leaves in his mouth.', '“I have big wings,” says Pip sadly. “But I don’t know how to use them.”', '“Then we will find someone who does,” says Artus. “We will go after the red dragon. Now.”'],
      ],
      questions: [
        // Harder questions from 4 December 2026 (parent's request).
        ['Why can’t Artus and Pip go and help Oren?', 1, 'Oren is on the other side of the sea, and they can’t walk over it', 'Oren told them to stay at home', 'It is too dark to go out'],
        ['Why does Artus not hear the song?', 2, 'Only Pip can hear the song in the wind', 'The owl is too noisy', 'Pip sings too quietly'],
        ['Why is Pip quiet for a long time when he holds the scale?', 4, 'The scale is the same red as his egg', 'The scale is very hot', 'The scale hit his head'],
        ['Why does Pip say he has to fly too?', 4, 'Then they can follow the red dragon and get over the sea', 'Then he can give the scale back', 'Then he can catch the owl'],
      ],
    },
    {
      id: 'fly-road', title: 'The Road to the Sky',
      pages: [
        ['They go all night and all the next day. Pip walks fast, and Artus rides on his back.', 'The mountains get bigger, and it gets colder. When Artus is cold, Pip keeps him warm with his fire.', 'In the evening, they see it. It is the tallest mountain in the world. Its top is so high that it goes into the clouds.', '“The red dragon went up there,” says Pip. “I can feel it.”'],
        ['The path up the mountain is thin, and it goes up and up, with snow on every rock. The wind is cold and very strong.', 'Soon Artus is too tired to walk. So Pip puts him on his back, and Pip climbs. He holds on to the rocks with his big feet, and he does not stop.', 'They go up and up, over the trees, over the birds, over the last green grass.'],
        ['Then the path stops. There is a deep, deep hole in the mountain. Far below, there is only ice.', 'Over the hole, there is a bridge of ice. It is very long and very thin.', '“Can it carry a dragon?” asks Artus.', '“We have to try,” says Pip.', 'Pip puts one foot on the ice, then another one. The bridge makes a little sound. Crack.', '“Go slowly,” says Artus. “One step at a time.”'],
        ['Step by step, they go over the bridge. When Pip puts his last foot on the rock, the ice bridge breaks behind them. Crack! Boom! It falls down into the deep.', 'Artus holds on to Pip, and Pip holds on to Artus. For a long time, they do not say a word.', '“We can’t go back now,” says Artus.', '“Then we go up,” says Pip.'],
        ['At last they come out of the clouds, and they stop.', 'The sky is very blue up here. Under them, the clouds are like a white sea. Then they see a huge gate of white stone. On each side of it, there is a stone dragon with gold eyes.', 'There are old words on the gate. They are small, and some letters are broken. Pip can’t read them.', 'But Artus can. He reads slowly, one word at a time.', '“Only two who trust each other can come in,” he reads.', 'Artus looks at Pip, and Pip looks at Artus. Then, with a deep sound, the gate opens.'],
      ],
      questions: [
        // Harder questions from 4 December 2026 (parent's request).
        ['Why does Pip carry Artus up the mountain?', 2, 'Artus is too tired to walk', 'Artus is afraid of the snow', 'The path is too thin for two'],
        ['Why does Artus say, “One step at a time”?', 3, 'The ice bridge is thin, and it makes a cracking sound', 'Pip is walking too slowly', 'He wants to count the steps'],
        ['Why do they have to go up after the bridge?', 4, 'The bridge broke, so they can’t go back', 'Pip can see the red dragon at the top', 'Artus wants to see the clouds'],
        ['Why does the gate open?', 5, 'Artus reads the words, and he and Pip trust each other', 'Pip reads the broken letters', 'The stone dragons open it'],
      ],
    },
    {
      id: 'fly-queen', title: 'The Dragons Above the Clouds',
      pages: [
        ['Behind the gate, there is a land that no one has ever seen.', 'There are dragons everywhere. Blue dragons sleep in the sun. Green dragons fly over a lake. Little gold dragons play in the clouds, as if the clouds are snow.', 'On the rocks, there are big round nests. In every nest there are eggs: red, blue, green and gold.', 'All the dragons stop and look at Pip. It is very quiet.'],
        ['Then the red dragon comes down from the top of the mountain.', 'She is very old. Her eyes are gold, and they are kind. When she walks, the ground moves.', 'She puts her head down near Pip, and she looks at him for a long time.', '“I am Rubi,” she says. Her voice is deep, like thunder far away. “I am the queen of the sky dragons. And I know you, little one. You are my son.”'],
        ['Pip can’t say anything. So Rubi tells the story.', '“Long ago, there was a very bad storm,” she says. “It was the worst storm in a hundred years. It came in the night, and it took one egg from my nest. A red egg. We looked for it over every forest and every river. We looked for a year. But we never found it.”', '“I found it,” says Artus quietly. “It was under an old tree.”', 'Rubi looks at Artus. “And you kept it warm,” she says. “And you kept him safe.”'],
        ['That night, there is a party for Pip. The dragons make fire in the sky, and they sing the old song, the song in the wind. Now Pip knows where he heard it. He heard it in his egg, before he came out.', 'But later, when the party is over, Rubi asks him something.', '“This is your home, Pip,” she says. “Your family is here. Will you stay with us?”', 'Pip looks at the dragons, and the nests, and the beautiful sky. Then he looks at Artus.'],
        ['“I am happy that I found you,” Pip says to Rubi. “But Artus found me first. And our friend Oren needs us. Where Artus goes, I go.”', 'Artus is so happy that he cries a little.', 'Rubi is quiet for a moment. Then she smiles.', '“Then you must learn to fly with him,” she says. “A dragon who can fly is never far from home. In the morning, when the sun comes up, you will do the Sky Jump. Every sky dragon does it, one time in his life.”'],
      ],
      questions: [
        // Harder questions from 4 December 2026 (parent's request).
        ['How did Pip’s egg end up under an old tree?', 3, 'A storm took it from Rubi’s nest long ago', 'Rubi hid it there', 'Artus took it from the mountain'],
        ['Where did Pip hear the old song before?', 4, 'In his egg, before he came out', 'In the wind on the hill', 'At Grandma’s house'],
        ['Why is it hard for Pip to answer Rubi?', 4, 'His family is here, but Artus and Oren need him', 'He does not like the sky dragons', 'Rubi is angry with him'],
        ['Why does Rubi say Pip must learn to fly?', 5, 'A dragon who can fly is never far from home', 'Every young dragon has to fly away', 'So he can fight Flint'],
      ],
    },
    {
      id: 'fly-test', title: 'The Sky Jump',
      pages: [
        ['Pip can’t sleep. He sits at the edge of the mountain and looks down at the clouds.', '“What if I can’t do it?” he asks. “What if I fall again?”', 'Artus sits next to him. “Do you remember when I could only read little words?” he asks. “Long words were hard. But then I learned to read them one piece at a time. Now I can read a whole story.”', '“So flying is like a long word?” asks Pip.', '“Maybe,” says Artus. “One piece at a time.”'],
        ['When the sun comes up, all the dragons are there.', 'Rubi takes them to the highest rock. It is the edge of the world. Under it, there is nothing but clouds, deep and white.', '“Listen to me,” says Rubi. “Strong wings are not enough. You must not fight the wind. Open your wings, and let the wind carry you. And you, Artus, must hold on and trust him, even when you fall.”'],
        ['Pip jumps. He moves his wings up and down, fast, faster, as fast as he can. But he is fighting the wind, and the wind is stronger.', 'They fall into the clouds, down and down, and Artus closes his eyes.', 'Then something big and warm catches them. It is Rubi. She carries them back up to the rock.', 'A young blue dragon called Flint laughs at them. “He flies like a stone!” he says.', 'Rubi looks at Flint, and Flint stops laughing.'],
        ['Pip puts his head down. “I can’t do it,” he says.', '“You did not stop when the ice bridge broke,” says Artus. “You did not stop in the dark forest, or in the storm. You don’t stop. That is who you are.”', 'Pip looks at Artus for a long moment.', '“This time, don’t fight the wind,” says Artus. “Wait for it. I trust you.”', 'Pip goes back to the edge.'],
        ['This time, Pip does not move his wings. He closes his eyes, and he listens. He can hear the wind. It is singing the old song.', 'Then he jumps.', 'They fall. They fall through the clouds, and the cold wind is in Artus’s ears. Down and down and down.', 'Artus holds on, and he does not close his eyes.', 'Then Pip opens his wings, big, bigger than ever before. And the wind catches them.'],
      ],
      questions: [
        // Harder questions from 4 December 2026 (parent's request).
        ['How does Artus help Pip when Pip is afraid?', 1, 'He says flying is like reading a long word: one piece at a time', 'He sings him the old song', 'He says Rubi will catch them'],
        ['What does Rubi tell Artus to do?', 2, 'Hold on and trust Pip, even when they fall', 'Close his eyes', 'Help Pip move his wings'],
        ['Why do they fall the first time?', 3, 'Pip fights the wind, and the wind is stronger', 'Artus closes his eyes', 'Flint pushes them'],
        ['What does Pip do differently the second time?', 5, 'He waits and listens to the wind before he opens his wings', 'He moves his wings faster', 'Rubi carries him'],
      ],
    },
    {
      id: 'fly-wings', title: 'Wings of Gold',
      pages: [
        ['The wind carries them up.', 'Up through the clouds, up over the top of the mountain, up into the morning sun. Pip moves his wings slowly now, big and strong, like Rubi.', '“Artus!” Pip shouts. “I am flying! I am really flying!”', 'Artus can’t say anything. He is laughing too much.'],
        ['From up here, they can see the whole world.', 'There is the forest, where the lights came back to the trees. There is the river, where they rang the bells. There is the snow where they found the stars, and Thunder Mountain, black and tall. Far away, there is the wizard’s tower, very small.', 'And far away, on the other side of the sea, there is the old school, black and broken. Oren is in there.', '“It is not far now,” says Pip. “Not for us.”'],
        ['Then the sky is full of dragons.', 'Red ones and blue ones, green ones and gold ones, they all fly up around Pip and Artus in a great ring. Even Flint is there.', 'Then, all at the same time, they open their mouths, and they make fire. A great ring of fire shines in the morning sky.', '“That is how dragons say: you are one of us,” says Rubi.'],
        ['When they land, Pip looks at his wings. The edges are not red now. They are gold, and they shine in the sun.', '“Only sky dragons have gold wings,” says Rubi. “You did it, my son.”', 'Then it is time to go. Pip puts his head next to Rubi’s head.', '“I will come back,” he says. “I can fly now. The mountain is not far.”', '“I know,” says Rubi. “Now you have two homes. And two homes are better than one.”'],
        ['On the way home, the gold light comes back on Pip. It gets brighter and brighter. It is brighter than the sun.', '“Pip!” says Artus. “The gold light is back!”', '“I know,” says Pip, and he smiles. “I think I am going to grow one more time.”', 'Artus holds on to the saddle.', '“Hold on, Artus,” says Pip. “Now we can go anywhere, even over the sea. First we fly home. Then we go and get Oren.”'],
      ],
      questions: [
        // Harder questions from 4 December 2026 (parent's request).
        ['What can they see from the sky?', 2, 'The places of their old adventures, and the school across the sea', 'Only clouds', 'Rubi’s nest'],
        ['What does the ring of fire mean?', 3, 'The dragons say that Pip is one of them', 'The dragons are angry', 'A storm is coming'],
        ['Why are the edges of Pip’s wings gold now?', 4, 'Only sky dragons have gold wings', 'The sun made them gold', 'Rubi gave him gold'],
        ['What does Rubi mean by “two homes”?', 4, 'Pip can live with Artus and still come back to the dragons', 'Pip has two houses at Grandma’s', 'Pip must choose one home'],
      ],
    },
  ],
};
