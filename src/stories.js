// Texte entre ** ** = phrase que l'enfant répète avec le parent.
// Chaque histoire se raconte en 3 minutes ou plus à voix haute (environ 120 mots par minute, avec les pauses).
// Pour ajouter la voix : déposer public/audio/histoires/<id>.mp3 (le bouton son apparaît tout seul).
export const STORIES = [
  {
    id: "datte",
    scene: "forest",
    title: "Le petit lion et la datte",
    emoji: "🦁",
    cover: "lion",
    retient: "Dire Bismillah avant de manger, Alhamdulillah après, et partager.",
    pages: [
      {
        emoji: "🦁",
        art: "lion",
        lines: [
          "Il était une fois, au bord d'une grande forêt, un petit lion qui s'appelait Alifou.",
          "Ce matin-là, le soleil se levait tout doucement. Les oiseaux chantaient. Et le ventre d'Alifou faisait : « Gruuuu, gruuuu ! »",
          "« Oh là là, dit Alifou en se frottant le ventre, j'ai très, très, très faim ! »",
        ],
      },
      {
        emoji: "🌴",
        art: "dates",
        lines: [
          "Maman Lionne sortit de la maison avec quelque chose dans la patte. C'était une belle datte, toute brillante et toute sucrée.",
          "Les yeux d'Alifou devinrent grands comme des soleils. Il tendit vite sa patte pour la prendre.",
          "« Attends, mon cœur ! dit Maman en souriant. Qu'est-ce qu'on dit avant de manger ? »",
        ],
      },
      {
        emoji: "🍽️",
        art: "lion",
        lines: [
          "Alifou réfléchit un petit moment. Puis il se souvint, et il dit très fort :",
          "« **Bismillah !** »",
          "Cela veut dire : « Au nom d'Allah ». C'est une façon de dire merci à Allah avant même de commencer. Maman lui donna la datte, et Alifou la prit dans ses deux pattes.",
        ],
      },
      {
        emoji: "🐦",
        art: "bird",
        lines: [
          "Alifou s'assit sous un grand arbre pour savourer sa datte. Mais tout à coup, il entendit un tout petit bruit : « Pip… pip… pip… »",
          "Sur une branche, il y avait Piou, le petit oiseau bleu. Il avait la tête baissée et les ailes qui tombaient.",
          "« Bonjour, Piou, pourquoi es-tu triste ? demanda Alifou. »",
          "« Je n'ai rien trouvé à manger ce matin, répondit Piou d'une toute petite voix. Mon ventre fait gruuuu, comme le tien. »",
        ],
      },
      {
        emoji: "🤔",
        art: "lion",
        lines: [
          "Alifou regarda sa datte. Elle était si belle ! Il avait tellement envie de la manger en entier.",
          "Il y avait comme deux petites voix dans sa tête. L'une disait : « Garde-la pour toi ! » Et l'autre disait : « Piou a faim aussi. »",
          "Alors Alifou se rappela ce que Maman disait toujours : « Quand on partage, le cœur devient plus grand. »",
        ],
      },
      {
        emoji: "💛",
        art: "bird",
        pose: "happy",
        lines: [
          "Alifou prit une grande respiration, et il coupa sa datte en deux, bien proprement. Un morceau pour lui. Un morceau pour Piou.",
          "« Tiens, Piou, dit-il, c'est pour toi ! »",
          "Piou ouvrit grand les yeux. Il battit des ailes de joie. « Merci, Alifou ! Tu es le meilleur ami du monde ! »",
          "Et ensemble, ils dirent : « **Bismillah !** »",
        ],
      },
      {
        emoji: "🌱",
        art: "tree",
        lines: [
          "Ils mangèrent doucement, tout doucement, pour sentir le bon goût sucré. Et quand ils eurent fini, il restait un tout petit noyau dur.",
          "« On ne le jette pas, dit Piou. Si on le plante dans la terre, un jour il deviendra un grand palmier, et il donnera des centaines de dattes ! »",
          "Alors Alifou fit un trou avec sa patte, Piou posa le noyau dedans, et ils le recouvrirent de terre. Alifou versa un peu d'eau dessus. « Grandis bien, petit noyau ! »",
        ],
      },
      {
        emoji: "🌙",
        art: "lion",
        pose: "sleep",
        lines: [
          "Le soir, Alifou raconta tout à Maman : la datte, Piou, le noyau planté dans la terre.",
          "Maman le serra très fort dans ses bras. « Je suis fière de toi, mon petit lion. Allah aime ceux qui partagent. »",
          "Alifou posa sa tête sur son oreiller. « **Alhamdulillah !** Merci Allah pour la datte, pour Piou, et pour Maman. »",
          "Il ferma les yeux et rêva d'un immense palmier plein de dattes. Bonne nuit, Alifou.",
        ],
      },
    ],
  },
  {
    id: "merci",
    scene: "garden",
    title: "Alifou dit merci",
    emoji: "☀️",
    cover: "star",
    retient: "Remercier Allah pour tout ce qu'on a : Alhamdulillah.",
    pages: [
      {
        emoji: "☀️",
        art: "sun",
        lines: [
          "Un matin, Alifou ouvrit un œil, puis l'autre. Un joli rayon de soleil entrait par la fenêtre et lui chatouillait le nez.",
          "« Oh ! dit Alifou. Le soleil est déjà là pour moi ! »",
          "Maman passa la tête dans la chambre. « Alifou, qu'est-ce qu'on dit quand on se réveille et que tout va bien ? »",
          "« **Alhamdulillah !** répondit Alifou. Merci Allah ! »",
        ],
      },
      {
        emoji: "💧",
        art: "faucet",
        lines: [
          "Alifou alla se laver le visage. Il tourna le robinet et l'eau fraîche coula, plic, ploc, sur ses joues.",
          "« Quelle bonne eau ! Elle est claire et elle est fraîche. Beaucoup d'enfants n'en ont pas autant. »",
          "Alifou fit un grand sourire. « **Alhamdulillah**, merci Allah pour l'eau ! »",
        ],
      },
      {
        emoji: "🥛",
        art: "milk",
        lines: [
          "Dans la cuisine, Papa avait préparé le petit déjeuner : du lait tout chaud et du bon pain.",
          "« Bismillah ! » dit Alifou, et il mangea de bon appétit. Quand son assiette fut vide, il dit encore :",
          "« **Alhamdulillah !** C'était délicieux ! »",
          "Papa lui fit un clin d'œil. « Tu sais, Alifou, chaque petite chose est un cadeau d'Allah. »",
        ],
      },
      {
        emoji: "🧸",
        art: "bear",
        lines: [
          "« Un cadeau ? demanda Alifou. Même mon nounours ? »",
          "« Même ton nounours, dit Papa. Et tes jouets, et ta chambre, et ton lit tout doux. »",
          "Alors Alifou décida de faire un jeu : compter tous ses cadeaux, un par un, et de dire merci à chaque fois.",
        ],
      },
      {
        emoji: "🐾",
        art: "lion",
        lines: [
          "« Un : le soleil ! **Alhamdulillah**. Deux : l'eau ! **Alhamdulillah**. Trois : Papa et Maman ! **Alhamdulillah**. »",
          "Il regarda ses pattes. « Quatre : mes pattes qui courent vite ! **Alhamdulillah**. »",
          "Il toucha ses yeux. « Cinq : mes yeux qui voient les belles couleurs ! **Alhamdulillah**. »",
          "Il écouta le chant des oiseaux. « Six : mes oreilles qui entendent la musique ! **Alhamdulillah**. »",
        ],
      },
      {
        emoji: "🐦",
        art: "bird",
        lines: [
          "Dans le jardin, Alifou rencontra Piou, qui avait l'air un peu grognon. « Rien ne va aujourd'hui, dit Piou. Il y a un nuage devant le soleil. »",
          "« Regarde, dit Alifou en souriant. Le nuage est là, mais il y a aussi le ciel, les fleurs, et tes ailes pour voler ! Tu veux compter avec moi ? »",
          "Ils comptèrent ensemble, de plus en plus fort. Et petit à petit, Piou se mit à sourire.",
        ],
      },
      {
        emoji: "🤗",
        art: "heart",
        lines: [
          "Quand Maman rentra, Alifou courut vers elle. « Merci, Maman, pour les câlins et pour les histoires ! »",
          "Maman fut toute émue. « Quand on remercie les gens qui nous aiment, dit-elle, on remercie aussi Allah qui nous les a donnés. »",
          "Alifou serra Maman très fort. « **Merci**, Maman. **Alhamdulillah**. »",
        ],
      },
      {
        emoji: "🌙",
        art: "lion",
        pose: "sleep",
        lines: [
          "Le soir, dans son lit, Alifou voulut compter encore. Mais il y avait tellement de choses qu'il n'arrivait pas à tout compter !",
          "Alors il sourit et il dit tout doucement : « Merci Allah. Pour tout. »",
          "Son cœur était rempli de lumière, comme une petite lanterne. Et il s'endormit avec un grand sourire. Bonne nuit, Alifou.",
        ],
      },
    ],
  },
  {
    id: "salam",
    scene: "forest",
    title: "Salam, Piou !",
    emoji: "🐦",
    cover: "bird",
    retient: "Dire salam, c'est souhaiter la paix, et c'est un cadeau qui ne coûte rien.",
    pages: [
      {
        emoji: "🌳",
        art: "lion",
        lines: [
          "Il était une fois un petit lion qui adorait se promener dans la forêt. Il s'appelait Alifou.",
          "Ce jour-là, Papa lui avait appris un mot magique. « Quand tu rencontres quelqu'un, Alifou, dis-lui : **Assalamu alaykum**. »",
          "« Qu'est-ce que ça veut dire ? demanda Alifou. »",
          "« Que la paix soit sur toi, répondit Papa. C'est un très beau vœu. »",
        ],
      },
      {
        emoji: "🐦",
        art: "bird",
        pose: "happy",
        lines: [
          "Alifou marcha dans la forêt, sous les grands arbres. Et au bout d'un moment, il vit son ami Piou, perché sur une branche.",
          "Il leva la tête et dit, avec un grand sourire : « **Assalamu alaykum**, Piou ! »",
          "Piou fut tout surpris. Il se mit à danser sur sa branche. « **Wa alaykum assalam**, Alifou ! Et que la paix soit aussi sur toi ! »",
        ],
      },
      {
        emoji: "🐰",
        art: "rabbit",
        lines: [
          "Plus loin, dans l'herbe, un petit lapin blanc grignotait une carotte. C'était Doudou.",
          "« **Assalamu alaykum**, Doudou ! dit Alifou. »",
          "Doudou leva ses grandes oreilles. « **Wa alaykum assalam**, Alifou ! Quelle jolie façon de dire bonjour ! »",
          "Et Doudou voulut apprendre lui aussi. Alifou lui répéta le mot magique, trois fois, jusqu'à ce que Doudou le sache par cœur.",
        ],
      },
      {
        emoji: "🐢",
        art: "turtle",
        lines: [
          "Au bord de la rivière, il y avait une vieille tortue qui avançait très lentement. Elle portait une lourde carapace.",
          "Alifou ne voulait pas passer sans la saluer. « **Assalamu alaykum**, grand-mère Tortue ! »",
          "La tortue sourit de toute sa vieille figure. « **Wa alaykum assalam**, mon petit. Tu es poli, et c'est très bien. Dire salam aux plus grands, c'est leur montrer du respect. »",
        ],
      },
      {
        emoji: "🐸",
        art: "frog",
        lines: [
          "Un peu plus loin, Alifou vit une grenouille verte, assise sur une feuille, avec une mine toute boudeuse.",
          "« **Assalamu alaykum**, Grenouille ! dit Alifou. »",
          "Mais la grenouille ne répondit pas. Elle tourna la tête et regarda ailleurs.",
          "Alifou fut un peu triste. Mais il se dit : « Peut-être qu'elle a eu une mauvaise journée. Moi, j'ai fait ce qu'il fallait. »",
        ],
      },
      {
        emoji: "🐱",
        art: "cat",
        lines: [
          "Soudain, Minou le chaton arriva en courant. « Alifou ! Alifou ! La grenouille pleure : elle a perdu sa petite pierre brillante ! »",
          "Alors Alifou, Piou, Doudou et Minou se mirent à chercher. Ils cherchèrent sous les feuilles, sous les cailloux, dans l'herbe haute.",
          "C'est Piou qui la vit du haut du ciel, tout au fond d'un trou. Alifou la sortit avec sa grande patte.",
        ],
      },
      {
        emoji: "😊",
        art: "frog",
        pose: "idle",
        lines: [
          "Quand la grenouille retrouva sa pierre, elle se mit à rire de bonheur. « Merci, merci ! Et pardon de ne pas t'avoir répondu tout à l'heure. »",
          "« Ce n'est rien, dit Alifou. **Assalamu alaykum**, Grenouille ! »",
          "Cette fois, elle sourit et répondit : « **Wa alaykum assalam**, Alifou ! »",
          "Et tout le monde comprit que le salam rapproche les cœurs, même quand on est un peu grognon.",
        ],
      },
      {
        emoji: "🌙",
        art: "moon",
        lines: [
          "Le soir, Alifou rentra à la maison, fatigué et heureux. Il raconta sa journée à Papa.",
          "« Tu sais, Papa, un salam, c'est un tout petit mot, mais il rend tout le monde content. »",
          "« Oui, dit Papa. C'est un cadeau qui ne coûte rien et qui vaut beaucoup. »",
          "Alifou dit « salam » à la lune par la fenêtre. Puis il ferma les yeux. Bonne nuit, Alifou.",
        ],
      },
    ],
  },
  {
    id: "jouets",
    scene: "garden",
    title: "Le coffre à jouets",
    emoji: "🧸",
    cover: "bear",
    retient: "Ranger ses affaires, partager ses jouets et dire Bismillah.",
    pages: [
      {
        emoji: "🧸",
        art: "bear",
        lines: [
          "Il y avait une fois une chambre où vivait un petit lion nommé Alifou. Et dans cette chambre, il y avait… des jouets, des jouets, des jouets, partout !",
          "Un ballon sous le lit. Des cubes sur le tapis. Un nounours sur la chaise. Une petite voiture dans la corbeille à linge.",
          "« Oh là là ! dit Maman en ouvrant la porte. Mais où est le sol ? »",
        ],
      },
      {
        emoji: "🧺",
        art: "cubes",
        lines: [
          "« Alifou, on range ? proposa Maman. Tu sais, quand on range, c'est comme si on remerciait Allah pour les jouets qu'on a. »",
          "Alifou n'avait pas très envie. Il voulait continuer à jouer. Mais il vit le coffre à jouets, grand ouvert, qui attendait.",
          "« D'accord, dit-il, mais on le fait en jouant ! Bismillah ! »",
          "« **Bismillah !** » répéta Maman.",
        ],
      },
      {
        emoji: "⚽",
        art: "ball",
        lines: [
          "« On commence par compter ! dit Alifou. UN ballon… »",
          "Il lança le ballon, et pof ! il tomba dans le coffre.",
          "« DEUX cubes… » Pof, pof ! Les deux cubes sautèrent dans le coffre.",
          "« TROIS peluches… » Il posa le nounours, le petit lapin et la girafe. Pof, pof, pof !",
        ],
      },
      {
        emoji: "🚗",
        art: "car",
        lines: [
          "« QUATRE voitures ! » dit Alifou, en les faisant rouler jusqu'au coffre : vroum, vroum, vroum, vroum !",
          "« CINQ crayons ! » Il les rangea un par un dans la boîte, bien alignés, comme des petits soldats.",
          "« Et voilà ! Mais il manque quelque chose… Mon petit train ! Où est-il passé ? »",
        ],
      },
      {
        emoji: "🔍",
        art: "train",
        lines: [
          "Alifou chercha sous le lit. Il chercha derrière la porte. Il chercha dans le placard.",
          "Il n'était nulle part ! Alifou fut un peu triste. « Je l'ai perdu… »",
          "« Allah sait où il est, dit Maman. On peut le chercher, et demander à Allah de nous aider. »",
          "Alors Alifou dit tout doucement : « Ya Allah, aide-moi à retrouver mon train. » Et il regarda encore.",
        ],
      },
      {
        emoji: "🐰",
        art: "rabbit",
        pose: "jump",
        lines: [
          "Soudain, on frappa à la porte. Toc, toc, toc ! C'était Doudou le lapin, avec son petit train dans les pattes.",
          "« Je l'ai trouvé dans le jardin, dit Doudou. Tu l'avais oublié hier. »",
          "« Merci, Doudou ! dit Alifou. **Alhamdulillah**, Allah m'a aidé ! »",
          "Et il regarda son ami, qui n'avait presque pas de jouets chez lui.",
        ],
      },
      {
        emoji: "🤝",
        art: "doll",
        lines: [
          "« Tu veux jouer avec moi ? demanda Alifou. On peut s'amuser avec les cubes, ou avec le ballon, comme tu veux. »",
          "Doudou fit un grand saut de joie. « Oh oui ! »",
          "Ils construisirent une petite ville avec les cubes. Ils jouèrent au ballon, chacun son tour. Et Alifou prêta même son nounours préféré à Doudou pour qu'il le serre dans ses bras.",
          "Alifou découvrit une chose merveilleuse : un jouet partagé est plus amusant qu'un jouet tout seul !",
        ],
      },
      {
        emoji: "😴",
        art: "lion",
        pose: "sleep",
        lines: [
          "Quand Doudou rentra chez lui, la chambre d'Alifou était toute propre, et tout était bien rangé dans le coffre.",
          "« Bravo, mon grand, dit Maman. Tu as rangé, tu as partagé, et tu as dit Bismillah. »",
          "« **Alhamdulillah !** dit Alifou. J'ai les plus beaux jouets du monde, et un bon ami. »",
          "Il se glissa dans son lit tout bien rangé, et il s'endormit en rêvant de trains et de ballons. Bonne nuit, Alifou.",
        ],
      },
    ],
  },
  {
    id: "minou",
    scene: "river",
    title: "Minou a soif",
    emoji: "🐱",
    cover: "cat",
    retient: "Être gentil avec les animaux, c'est aimer ce qu'Allah a créé.",
    pages: [
      {
        emoji: "🥵",
        art: "lion",
        lines: [
          "Il faisait très, très chaud ce jour-là. Le soleil brillait si fort que même les fleurs baissaient la tête.",
          "Alifou jouait à l'ombre d'un grand arbre quand il entendit un tout petit « miaou », tout faible, tout fatigué.",
        ],
      },
      {
        emoji: "🐱",
        art: "cat",
        lines: [
          "C'était Minou le chaton, couché dans l'herbe, la langue sortie. Il avait chaud, il était essoufflé, et son poil tout orange était plein de poussière.",
          "« Minou, qu'est-ce que tu as ? demanda Alifou en s'approchant. »",
          "« J'ai soif… murmura Minou. J'ai tellement soif. Je n'ai rien bu depuis ce matin. »",
        ],
      },
      {
        emoji: "💧",
        art: "faucet",
        lines: [
          "Alifou réfléchit vite. « Reste là, Minou ! Je reviens tout de suite ! »",
          "Il courut jusqu'à la maison, aussi vite que ses pattes pouvaient le porter. Il se glissa dans la cuisine et prit un joli bol.",
          "Puis il ouvrit le robinet. Plic, ploc, plic, ploc ! Le bol se remplit d'une belle eau fraîche et claire.",
        ],
      },
      {
        emoji: "🫗",
        art: "cat",
        pose: "drink",
        lines: [
          "Alifou revint en marchant très doucement, pour ne pas renverser une seule goutte. C'était difficile !",
          "Il posa le bol devant Minou. « **Bismillah** », dit-il. « Tiens, bois, Minou ! »",
          "Minou plongea son museau dans l'eau. Il but, but, but, à petites gorgées. Slurp, slurp, slurp !",
        ],
      },
      {
        emoji: "😸",
        art: "cat",
        lines: [
          "Quand il eut fini, Minou leva la tête. Ses yeux brillaient. Il sautillait de joie.",
          "« Miaou ! Merci, Alifou ! Tu m'as sauvé ! »",
          "« **Alhamdulillah**, dit Alifou, tout fier. C'est Allah qui a mis de l'eau dans le monde pour nous tous, les petits comme les grands. »",
        ],
      },
      {
        emoji: "👩",
        art: "heart",
        lines: [
          "Maman avait tout vu depuis la fenêtre. Elle sortit et prit Alifou dans ses bras.",
          "« Tu sais, mon cœur, dit-elle, on raconte qu'autrefois un homme a vu un chien qui mourait de soif. Il lui a donné de l'eau. Et Allah a été content de lui, et lui a pardonné. »",
          "« Même un petit geste, comme donner de l'eau, a beaucoup de valeur auprès d'Allah. »",
        ],
      },
      {
        emoji: "🐾",
        art: "bird",
        lines: [
          "Alifou eut alors une idée. Il prit un deuxième bol, tout propre, et le remplit d'eau fraîche pour le laisser dans le jardin.",
          "« Comme ça, dit-il, les oiseaux, les chats et tous les petits animaux pourront boire quand ils auront soif. »",
          "Piou arriva aussitôt, et trempa son bec avec plaisir. « Merci, Alifou ! Tu penses à tout le monde ! »",
        ],
      },
      {
        emoji: "😴",
        art: "cat",
        pose: "sleep",
        lines: [
          "Le soir venu, la chaleur était tombée. Minou, tout propre et tout content, vint se rouler en boule contre Alifou.",
          "Ronron, ronron, ronron… « Bonne nuit, Alifou, ronronna-t-il. »",
          "« Bonne nuit, Minou. **Alhamdulillah** pour cette belle journée. »",
          "Et les deux amis s'endormirent, côte à côte, dans la douce fraîcheur de la nuit.",
        ],
      },
    ],
  },
  {
    id: "bonne-nuit",
    scene: "bedroom-night",
    title: "Bonne nuit, Alifou",
    emoji: "🌙",
    cover: "moon",
    retient: "Une petite routine du soir : se laver, lire, dire un mot à Allah et s'endormir paisiblement.",
    pages: [
      {
        emoji: "🌆",
        art: "lion",
        lines: [
          "Le soleil se couchait derrière les montagnes, et le ciel devenait tout rose, puis tout orange, puis tout bleu foncé.",
          "« C'est l'heure de se préparer pour la nuit, dit Maman. »",
          "Alifou bâilla très fort : « Aaaaah… » Il avait les yeux qui piquaient un peu.",
        ],
      },
      {
        emoji: "🛁",
        art: "faucet",
        lines: [
          "D'abord, Alifou prit son bain. Plic, ploc ! Il fit des bulles et des bulles qui montaient jusqu'au plafond.",
          "Il se frotta bien les pattes, derrière les oreilles, et même le bout de la queue !",
          "« **Bismillah** », dit-il en entrant dans l'eau. C'était si bon et si chaud.",
        ],
      },
      {
        emoji: "🪥",
        art: "star",
        lines: [
          "Puis il mit son pyjama bleu, celui avec des petites étoiles. Il se brossa les dents, en haut, en bas, devant, derrière.",
          "« Brosse, brosse, brosse ! Les petits microbes sont tous partis ! »",
          "« C'est très bien, dit Maman. Prendre soin de son corps, c'est une manière de remercier Allah de nous l'avoir donné. »",
        ],
      },
      {
        emoji: "📖",
        art: "quran",
        lines: [
          "Alifou se glissa dans son lit, sous sa couverture toute douce. Maman s'assit à côté de lui et ouvrit un livre d'histoires.",
          "Elle lui lut l'histoire d'un petit nuage qui voulait voir la mer. Alifou écoutait, la tête sur l'oreiller, les yeux de plus en plus petits.",
          "« Encore un peu ! dit-il. »",
          "« Demain, mon cœur, sourit Maman. Maintenant, c'est l'heure du petit mot à Allah. »",
        ],
      },
      {
        emoji: "🤲",
        art: "dua-hands",
        lines: [
          "Alifou ouvrit ses deux pattes, comme pour recevoir un cadeau. Maman lui apprit à souffler doucement dedans, puis à les passer sur son visage et sur son ventre.",
          "Avant, on récite des petites sourates qu'on connaît déjà : Al-Ikhlas, Al-Falaq et An-Nas, pour demander la protection d'Allah.",
          "C'est ce que le Prophète Muhammad (paix sur lui) faisait chaque soir avant de dormir.",
        ],
      },
      {
        emoji: "🌙",
        art: "moon",
        lines: [
          "« Maintenant, on dit la petite prière du coucher, dit Maman. Répète après moi : »",
          "« **Bismika Allahumma amutu wa ahya.** »",
          "Cela veut dire : « C'est avec ton nom, ô Allah, que je m'endors et que je me réveille. »",
          "Alifou la répéta lentement, mot après mot. Il se sentait déjà en sécurité, comme enveloppé dans une grosse couverture de lumière.",
        ],
      },
      {
        emoji: "⭐",
        art: "star-smile",
        lines: [
          "Maman l'aida à se coucher sur le côté droit, comme le Prophète le faisait. Elle posa un baiser sur son front.",
          "« Regarde par la fenêtre, dit-elle tout bas. La lune brille et les étoiles te font coucou. Allah les a mises là-haut pour que tu n'aies pas peur du noir. »",
          "Alifou regarda le ciel. Il y avait des centaines de petites lumières, qui scintillaient doucement.",
        ],
      },
      {
        emoji: "😴",
        art: "lion",
        pose: "sleep",
        lines: [
          "« Merci pour cette belle journée, Maman. **Alhamdulillah**. »",
          "« Bonne nuit, mon petit lion. Qu'Allah te protège, et que tu fasses de beaux rêves. »",
          "Alifou respira doucement, tout doucement. Ses yeux se fermèrent. Sa queue ne bougeait plus. Dans toute la maison, tout était calme.",
          "Bonne nuit, Alifou.",
        ],
      },
    ],
  },
  {
    id: "pardon",
    scene: "garden",
    title: "Pardon, Doudou",
    emoji: "🧱",
    cover: "rabbit",
    retient: "Dire la vérité, demander pardon et pardonner rend le cœur léger.",
    pages: [
      {
        emoji: "🧱",
        art: "rabbit",
        lines: [
          "Doudou le lapin avait passé tout l'après-midi à construire une tour avec ses cubes colorés. Un cube rouge, un cube bleu, un cube jaune, un cube vert, et encore un rouge…",
          "La tour était si haute qu'elle arrivait presque au niveau de ses grandes oreilles. Doudou était très fier.",
        ],
      },
      {
        emoji: "🏗️",
        art: "cubes",
        lines: [
          "« Alifou, viens voir ! cria Doudou. J'ai construit la plus grande tour du monde ! »",
          "Alifou arriva en courant, très excité. Il regardait la tour avec des yeux brillants. Il courait si vite qu'il ne regardait pas où il mettait ses pattes.",
          "Et là… BOUM !",
        ],
      },
      {
        emoji: "💥",
        art: "lion",
        pose: "surprised",
        lines: [
          "Sa grosse queue toucha la tour. Les cubes tombèrent de partout : bim, bam, boum, patatras !",
          "Il y avait des cubes sous la table, des cubes sous le lit, des cubes dans les chaussures.",
          "Doudou resta sans voix. Ses yeux devinrent tout rouges, et deux grosses larmes roulèrent sur ses joues.",
        ],
      },
      {
        emoji: "😨",
        art: "lion",
        pose: "sad",
        lines: [
          "Alifou eut très peur. Son cœur battait fort : poum, poum, poum. Il pensa : « Je vais dire que ce n'est pas moi. Comme ça, personne ne se fâchera. »",
          "Il ouvrit la bouche… mais il ne put rien dire. Quelque chose le serrait dans le ventre. C'était comme un petit caillou très lourd.",
          "Il savait au fond de lui que ce n'était pas bien de cacher la vérité.",
        ],
      },
      {
        emoji: "👩",
        art: "heart",
        lines: [
          "Maman, qui avait entendu le bruit, arriva dans la pièce. Elle vit les cubes éparpillés, Doudou qui pleurait, et Alifou la tête baissée.",
          "Elle s'accroupit à côté de lui et dit doucement : « Alifou, que s'est-il passé ? Je ne me fâcherai pas si tu me dis la vérité. Allah aime ceux qui sont honnêtes. »",
          "Alifou prit une grande respiration. C'était difficile, mais il dit :",
        ],
      },
      {
        emoji: "🥺",
        art: "rabbit",
        pose: "sad",
        lines: [
          "« C'est moi. J'ai fait tomber la tour en courant. Je n'ai pas fait exprès. »",
          "Puis il se tourna vers Doudou : « **Pardon**, Doudou. Je suis vraiment désolé. »",
          "Le petit caillou dans son ventre devint tout léger, comme une plume.",
          "Doudou renifla, essuya ses larmes, regarda son ami droit dans les yeux. Puis il sourit un tout petit peu : « C'est pardonné, Alifou. Tu as dit la vérité, et ça compte beaucoup pour moi. »",
        ],
      },
      {
        emoji: "🤝",
        art: "cubes",
        lines: [
          "« Si on la reconstruisait ensemble ? proposa Alifou. Cette fois, je regarderai où je mets les pattes ! »",
          "Alors ils se mirent au travail. Alifou posait les cubes du bas, Doudou posait ceux du haut. Piou apporta les cubes rouges, Minou les bleus.",
          "Cube après cube, la tour montait, montait… Et elle devint encore plus haute que la première !",
        ],
      },
      {
        emoji: "🌙",
        art: "lion",
        pose: "sleep",
        lines: [
          "Le soir, avant de dormir, Alifou dit à Maman : « J'avais très peur de dire la vérité. Mais maintenant je me sens tout léger. »",
          "« Allah pardonne beaucoup à ceux qui reconnaissent leurs erreurs, dit Maman. Et il aime aussi ceux qui pardonnent. »",
          "« **Alhamdulillah** », murmura Alifou. Et il s'endormit, le cœur plein de paix. Bonne nuit, Alifou.",
        ],
      },
    ],
  },
];
