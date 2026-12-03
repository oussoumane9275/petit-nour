// Thèmes à découvrir. Même format que stories.js : **texte** = phrase répétée avec le parent.
// Règles : aucun prophète n'est dessiné (on montre des objets et des animaux), aucun récit non établi,
// les hadiths cités sont authentiques. Sens et récits adaptés aux 3-5 ans, à relire avec un imam ou un enseignant.
export const THEMES = [
  {
    id: "piliers",
    title: "Les 5 piliers de l'islam",
    art: "mosque-green",
    color: "#16806E",
    bg: "#D6F3EE",
    intro: "L'islam est comme une maison solide, construite sur cinq piliers.",
    items: [
      {
        id: "pilier-chahada",
        title: "1. Je témoigne",
        cover: "star",
        emoji: "☝️",
        retient: "Il n'y a qu'un seul Dieu, Allah.",
        pages: [
          {
            art: "star",
            lines: [
              "L'islam est comme une maison. Pour qu'elle tienne debout, il faut cinq piliers.",
              "Le premier pilier, c'est la **Chahada**. C'est dire qu'on croit en Allah.",
            ],
          },
          {
            art: "moon",
            lines: [
              "On dit : « **La ilaha illallah** ».",
              "Cela veut dire : il n'y a qu'un seul Dieu, c'est Allah.",
              "Et on dit aussi : « **Muhammadun rasulullah** ». Muhammad est le messager d'Allah.",
            ],
          },
        ],
      },
      {
        id: "pilier-priere",
        title: "2. La prière",
        cover: "dua-hands",
        emoji: "🕌",
        retient: "On prie Allah cinq fois par jour.",
        pages: [
          {
            art: "boy-wudu",
            lines: [
              "Avant de prier, on fait la **wudu** : on se lave les mains, le visage, les bras et les pieds avec de l'eau.",
              "« **Bismillah** ! » Et on se sent tout propre.",
            ],
          },
          {
            art: "prayer-mat",
            lines: [
              "Puis on met le tapis de prière. On se tient debout, on s'incline, on se prosterne.",
              "On dit : « **Allahu akbar** ». Allah est le plus grand.",
            ],
          },
          {
            art: "mosque",
            lines: [
              "On prie cinq fois par jour : le matin, à midi, l'après-midi, au coucher du soleil et le soir.",
              "Prier, c'est parler à Allah. Il nous écoute toujours.",
            ],
          },
        ],
      },
      {
        id: "pilier-zakat",
        title: "3. Partager",
        cover: "gift",
        emoji: "🎁",
        retient: "On partage avec ceux qui ont moins que nous.",
        pages: [
          {
            art: "gift",
            lines: [
              "Le troisième pilier s'appelle la **Zakat**. C'est donner une partie de ce qu'on a à ceux qui en ont besoin.",
              "Allah nous donne beaucoup. Alors on partage.",
            ],
          },
          {
            art: "apple",
            lines: [
              "Alifou a deux pommes. Piou n'en a pas.",
              "Alifou lui en donne une. Piou est tout content.",
              "« **Alhamdulillah** ! » disent-ils. Quand on partage, le cœur est plus léger.",
            ],
          },
        ],
      },
      {
        id: "pilier-ramadan",
        title: "4. Le Ramadan",
        cover: "lantern",
        emoji: "🌙",
        retient: "Pendant le Ramadan, les grands jeûnent pour faire plaisir à Allah.",
        pages: [
          {
            art: "lantern",
            lines: [
              "Un mois par an, c'est le **Ramadan**. On voit la nouvelle lune dans le ciel.",
              "Les grands ne mangent et ne boivent pas pendant la journée. C'est le jeûne.",
            ],
          },
          {
            art: "star",
            lines: [
              "Les petits ne jeûnent pas encore. Mais ils peuvent aider à mettre la table, et attendre le soir avec la famille.",
              "Quand le soleil se couche, on dit « **Bismillah** » et on mange ensemble.",
            ],
          },
          {
            art: "banana",
            lines: [
              "On rompt le jeûne avec une datte et de l'eau, et on dit « **Alhamdulillah** ».",
              "Le Ramadan nous apprend la patience et à penser à ceux qui ont faim.",
            ],
          },
        ],
      },
      {
        id: "pilier-hajj",
        title: "5. Le grand voyage",
        cover: "kaaba",
        emoji: "🕋",
        retient: "Les grands vont à La Mecque, une fois dans leur vie, s'ils le peuvent.",
        pages: [
          {
            art: "kaaba",
            lines: [
              "Le cinquième pilier, c'est le **Hajj**. C'est un grand voyage vers la ville de La Mecque.",
              "Là-bas, il y a la **Kaaba**, la maison qu'on tourne autour pour adorer Allah.",
            ],
          },
          {
            art: "camel",
            lines: [
              "Des gens viennent du monde entier, et tous s'habillent de la même façon, tout en blanc.",
              "Riches ou pauvres, petits ou grands : devant Allah, tout le monde est pareil.",
              "On dit : « **Labbayk Allahumma labbayk** ». Me voici, ô Allah, je réponds à ton appel.",
            ],
          },
        ],
      },
    ],
  },

  {
    id: "prophetes",
    title: "Histoires des prophètes",
    art: "quran",
    color: "#6238B8",
    bg: "#E9E0FA",
    intro: "Les prophètes (paix sur eux) ont aidé les gens à connaître Allah. On ne les dessine pas : on écoute leur histoire.",
    items: [
      {
        id: "prophete-nuh",
        title: "Nouh et le grand bateau",
        cover: undefined,
        emoji: "🚢",
        retient: "Faire confiance à Allah, même quand les autres se moquent.",
        pages: [
          {
            emoji: "🔨",
            lines: [
              "Il y a très longtemps, le prophète **Nouh** (paix sur lui) disait aux gens : « Adorez Allah ! »",
              "Presque personne ne l'écoutait. Certains se moquaient de lui.",
            ],
          },
          {
            emoji: "🚢",
            lines: [
              "Allah lui dit de construire un grand bateau. Nouh dit « **Bismillah** » et se met au travail.",
              "Les gens rient : « Un bateau, ici, sans eau ? » Mais Nouh continue, patiemment.",
            ],
          },
          {
            emoji: "🌧️",
            lines: [
              "Un jour, la pluie tombe, tombe, tombe. L'eau monte partout.",
              "Nouh fait monter dans le bateau ceux qui croient, et un couple de chaque animal.",
            ],
          },
          {
            emoji: "🌈",
            lines: [
              "Puis la pluie s'arrête. Le bateau se pose doucement sur la terre.",
              "Tout le monde dit « **Alhamdulillah** ». Allah a protégé Nouh et ceux qui l'ont cru.",
            ],
          },
        ],
      },
      {
        id: "prophete-ibrahim",
        title: "Ibrahim et la Kaaba",
        cover: "kaaba",
        emoji: "🕋",
        retient: "On aime Allah et on obéit à Allah.",
        pages: [
          {
            art: "kaaba",
            lines: [
              "Le prophète **Ibrahim** (paix sur lui) aimait Allah de tout son cœur.",
              "Avec son fils **Ismaïl**, il a construit la Kaaba, la Maison d'Allah, pierre après pierre.",
            ],
          },
          {
            emoji: "🧱",
            lines: [
              "Ils portaient les pierres ensemble, et ils faisaient cette prière :",
              "« **Rabbana taqabbal minna** ». Notre Seigneur, accepte ce que nous faisons.",
            ],
          },
          {
            art: "mosque",
            lines: [
              "Aujourd'hui encore, des millions de gens viennent prier vers la Kaaba.",
              "Chaque fois que tu pries, tu te tournes vers la maison qu'Ibrahim et Ismaïl ont construite.",
            ],
          },
        ],
      },
      {
        id: "prophete-yunus",
        title: "Yunus et la baleine",
        cover: "whale",
        emoji: "🐋",
        retient: "Allah entend ceux qui l'appellent, même dans le noir.",
        pages: [
          {
            art: "whale",
            lines: [
              "Le prophète **Yunus** (paix sur lui) était parti en bateau sur la grande mer.",
              "Une tempête arrive. Et une très grande baleine avale Yunus !",
            ],
          },
          {
            emoji: "🌑",
            lines: [
              "Il fait tout noir dans le ventre de la baleine. Mais Yunus n'a pas peur : il pense à Allah.",
              "Il dit : « **La ilaha illa anta, subhanaka** ». Il n'y a de dieu que Toi, gloire à Toi !",
            ],
          },
          {
            emoji: "🏝️",
            lines: [
              "Allah entend Yunus. La baleine le dépose sur le rivage, sain et sauf.",
              "Quand tu as peur ou que tu es triste, tu peux appeler Allah. Il t'entend toujours.",
            ],
          },
        ],
      },
      {
        id: "prophete-yusuf",
        title: "Yusuf, patient et gentil",
        cover: "star",
        emoji: "⭐",
        retient: "Être patient et pardonner.",
        pages: [
          {
            art: "star",
            lines: [
              "Le prophète **Yusuf** (paix sur lui) a fait un rêve : onze étoiles, le soleil et la lune lui faisaient un salut.",
              "Son papa, le prophète Yaqub, a compris que Yusuf était choisi par Allah.",
            ],
          },
          {
            emoji: "🕳️",
            lines: [
              "Mais ses frères étaient jaloux. Ils ont été méchants avec lui.",
              "Yusuf est resté patient. Il a continué à faire confiance à Allah.",
            ],
          },
          {
            art: "gift",
            lines: [
              "Plus tard, Allah l'a rendu sage et honnête. Quand il a revu ses frères, il leur a pardonné.",
              "« **Alhamdulillah** ! » Pardonner rend le cœur léger, et Allah aime ceux qui pardonnent.",
            ],
          },
        ],
      },
      {
        id: "prophete-musa",
        title: "Musa et le panier sur le fleuve",
        cover: undefined,
        emoji: "🧺",
        retient: "Allah protège ceux qu'on aime.",
        pages: [
          {
            emoji: "🧺",
            lines: [
              "Il y a longtemps, un tout petit bébé s'appelait **Musa**. Il était en danger.",
              "Sa maman, qui faisait confiance à Allah, l'a mis dans un panier sur le grand fleuve.",
            ],
          },
          {
            emoji: "🌊",
            lines: [
              "Le panier a flotté, doucement, doucement. Allah le guidait.",
              "Il est arrivé jusqu'à un palais, où l'on a pris soin du bébé.",
            ],
          },
          {
            emoji: "🤱",
            lines: [
              "Allah a fait en sorte que Musa retrouve sa maman. Elle était tellement heureuse !",
              "« **Alhamdulillah** ! » Musa est devenu un prophète. Allah protège toujours ceux qui lui font confiance.",
            ],
          },
        ],
      },
    ],
  },

  {
    id: "rentree",
    title: "La rentrée des classes",
    art: "chalkboard",
    color: "#1F63C4",
    bg: "#DCEBFF",
    intro: "C'est la rentrée ! Alifou et ses amis apprennent plein de choses.",
    items: [
      {
        id: "rentree-cartable",
        title: "Le cartable d'Alifou",
        cover: "school-bus",
        emoji: "🎒",
        retient: "On dit « Bismillah » en sortant, et on demande à Allah de nous aider.",
        pages: [
          {
            art: "lion",
            lines: [
              "Aujourd'hui, c'est la rentrée ! Alifou a un cartable tout neuf. Il est un peu inquiet.",
              "Maman lui dit : « Avant de sortir, on dit : **Bismillah**, je compte sur Allah. »",
            ],
          },
          {
            art: "bookshelf",
            lines: [
              "Alifou dit : « **Bismillah** ! » et il prend son cartable : un cahier, un crayon, une trousse.",
              "Il se sent déjà plus courageux.",
            ],
          },
          {
            art: "star",
            lines: [
              "À la sortie de l'école, Alifou est tout content : il a appris de nouvelles choses !",
              "« **Alhamdulillah** ! » dit-il. Merci Allah.",
            ],
          },
        ],
      },
      {
        id: "rentree-ami",
        title: "Un nouvel ami",
        cover: "rabbit",
        emoji: "🤝",
        retient: "Dire « salam » et partager pour se faire des amis.",
        pages: [
          {
            art: "bird",
            lines: [
              "Dans la classe, Alifou voit Piou, un petit oiseau qui est tout seul. Il n'ose pas parler.",
              "Alifou s'approche et dit : « **Salam** Piou ! »",
            ],
          },
          {
            art: "apple",
            lines: [
              "« **Wa alaykum salam** ! » répond Piou, avec un grand sourire.",
              "À la récréation, Alifou partage sa pomme avec lui. Ils deviennent amis.",
            ],
          },
        ],
      },
      {
        id: "rentree-science",
        title: "Rabbi zidni ilma",
        cover: "chalkboard",
        emoji: "📚",
        retient: "On demande à Allah de nous donner plus de science.",
        pages: [
          {
            art: "boy-reading",
            lines: [
              "Apprendre, c'est une très belle chose. Allah aime ceux qui apprennent.",
              "Dans le Coran, Allah nous apprend cette petite prière :",
            ],
          },
          {
            art: "quran",
            lines: [
              "« **Rabbi zidni ilma** ».",
              "Cela veut dire : Seigneur, donne-moi plus de science. On peut la dire avant de commencer à apprendre.",
            ],
          },
          {
            art: "girl-reading",
            lines: [
              "Alifou la dit tout bas avant la leçon. Il écoute bien la maîtresse.",
              "Et il aide ses camarades. Le savoir, c'est encore mieux quand on le partage !",
            ],
          },
        ],
      },
    ],
  },

  {
    id: "aid",
    title: "La fête de l'Aïd",
    art: "lantern",
    color: "#B07F00",
    bg: "#FFF0C2",
    intro: "Il y a deux grandes fêtes en islam : l'Aïd al-Fitr et l'Aïd al-Adha.",
    items: [
      {
        id: "aid-fitr",
        title: "L'Aïd après le Ramadan",
        cover: "moon",
        emoji: "🌙",
        retient: "On remercie Allah et on se réjouit ensemble.",
        pages: [
          {
            art: "moon",
            lines: [
              "Le Ramadan est fini. On voit la nouvelle lune dans le ciel : c'est l'**Aïd al-Fitr** !",
              "C'est un jour de fête et de joie.",
            ],
          },
          {
            art: "mosque",
            lines: [
              "On met de beaux habits. On va à la mosquée pour la prière de l'Aïd.",
              "On dit « **Allahu akbar** » ! Allah est le plus grand.",
            ],
          },
          {
            art: "gift",
            lines: [
              "On se rend visite, on embrasse ceux qu'on aime, on partage des gâteaux.",
              "On se dit : « **Aïd Moubarak** ! », c'est-à-dire : belle fête, bénie.",
            ],
          },
        ],
      },
      {
        id: "aid-adha",
        title: "L'Aïd du mouton",
        cover: "sheep",
        emoji: "🐑",
        retient: "Obéir à Allah et partager avec les autres.",
        pages: [
          {
            art: "kaaba",
            lines: [
              "L'**Aïd al-Adha** nous rappelle l'histoire du prophète Ibrahim (paix sur lui).",
              "Ibrahim aimait Allah plus que tout. Il voulait toujours lui obéir.",
            ],
          },
          {
            art: "sheep",
            lines: [
              "Allah a vu qu'Ibrahim lui obéissait de tout son cœur, et il l'a protégé. Il lui a envoyé un mouton à la place.",
              "« **Alhamdulillah** ! » Allah est très bon, et il est plein de miséricorde.",
            ],
          },
          {
            art: "gift",
            lines: [
              "Aujourd'hui, pour l'Aïd, ceux qui le peuvent offrent un mouton.",
              "On partage la viande avec la famille, les voisins et ceux qui en ont besoin. Quand on partage, tout le monde est heureux.",
            ],
          },
        ],
      },
    ],
  },
];
