// Thèmes à découvrir. Même format que stories.js : **texte** = phrase répétée avec le parent.
// Chaque histoire se raconte en 3 minutes ou plus à voix haute.
// Règles : aucun prophète n'est dessiné (on montre des objets et des animaux), aucun récit non établi,
// les hadiths cités sont authentiques. Récits adaptés aux 3-5 ans, à relire avec un imam ou un enseignant.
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
    scene: "desert-night",
        title: "1. Je témoigne",
        cover: "star",
        emoji: "☝️",
        retient: "Il n'y a qu'un seul Dieu, Allah, et Muhammad est son messager.",
        pages: [
          {
            art: "lion",
            lines: [
              "Un soir, Alifou le petit lion était assis dehors avec Papa, sur le pas de la porte. Le ciel devenait tout sombre, et les étoiles apparaissaient une à une.",
              "« Papa, dit Alifou, j'ai une grande question. Qui a mis toutes ces étoiles dans le ciel ? »",
            ],
          },
          {
            art: "star-smile",
            lines: [
              "Papa sourit. « C'est une très belle question, mon petit lion. C'est Allah. Allah a créé les étoiles, la lune, le soleil, les montagnes, la mer, les animaux, et même toi. »",
              "« Même moi ? demanda Alifou, les yeux ronds. »",
              "« Même toi, avec tes belles pattes et ta crinière toute douce. »",
            ],
          },
          {
            art: "moon",
            lines: [
              "« Et il y en a combien, des Allah ? demanda Alifou. »",
              "« Un seul, répondit Papa. Allah est Unique. Il n'a pas de maman, pas de papa, pas d'enfant, et personne n'est comme Lui. C'est le plus important à savoir. »",
              "Alifou regarda la lune longtemps, sans rien dire. Il réfléchissait de tout son cœur.",
            ],
          },
          {
            art: "mosque",
            lines: [
              "« Quand on croit cela, dit Papa, on le dit avec une belle phrase. On l'appelle la Chahada. C'est le premier pilier de l'islam. Répète avec moi : »",
              "« **La ilaha illallah.** »",
              "« Cela veut dire : il n'y a pas d'autre dieu qu'Allah. »",
              "Alifou la répéta, une fois, deux fois, trois fois, jusqu'à bien la connaître.",
            ],
          },
          {
            art: "quran",
            lines: [
              "« Il y a une deuxième partie, ajouta Papa. Allah a envoyé des messagers aux gens, pour leur apprendre à être bons et à Le connaître. Le dernier de tous s'appelle Muhammad, que la paix soit sur lui. »",
              "« **Muhammadun rasulullah.** Muhammad est le messager d'Allah. »",
              "Alifou répéta lentement, en pensant fort à chaque mot.",
            ],
          },
          {
            art: "heart",
            lines: [
              "« Et il était comment, le Prophète ? demanda Alifou. »",
              "« Il était très doux et très bon, dit Papa. Il souriait aux gens, il aidait les plus faibles, il disait toujours la vérité, il était gentil avec les enfants et même avec les animaux. »",
              "Alifou serra Papa fort dans ses pattes. « Moi aussi, je veux être comme lui. »",
            ],
          },
          {
            art: "bird",
            lines: [
              "Le lendemain matin, Alifou rencontra Piou dans le jardin. « Piou, tu sais qui a créé les étoiles ? »",
              "« Non… dit Piou en penchant la tête. Qui ? »",
              "Alifou se redressa fièrement. « C'est Allah, et Il est Unique ! **La ilaha illallah.** »",
              "Piou fut très impressionné. Et ensemble, ils répétèrent la phrase, en regardant le grand ciel bleu.",
            ],
          },
          {
            art: "dua-hands",
            lines: [
              "Le soir, avant de dormir, Alifou dit tout doucement la Chahada, les yeux fermés : « Je témoigne qu'il n'y a pas d'autre dieu qu'Allah, et que Muhammad est son messager. »",
              "Son cœur se sentit tout chaud et tout paisible, comme sous une couverture de lumière.",
              "C'était le premier pilier de l'islam : croire en Allah, le Dieu Unique, et dans son messager. Bonne nuit, Alifou.",
            ],
          },
        ],
      },
      {
        id: "pilier-priere",
    scene: "mosque-sunset",
        title: "2. La prière",
        cover: "dua-hands",
        emoji: "🕌",
        retient: "Les musulmans prient Allah cinq fois par jour, en paroles et en gestes, tournés vers la Kaaba.",
        pages: [
          {
            art: "lion",
            lines: [
              "À l'aube, avant que le soleil se lève, Alifou entendit un petit bruit dans la maison. Il ouvrit un œil. C'était Papa qui se levait tout doucement.",
              "Alifou le suivit sur la pointe des pattes. « Papa, où vas-tu ? »",
              "« Je vais prier, dit Papa. C'est l'heure de la prière de l'aube, qu'on appelle Fajr. On prie Allah avec des paroles et avec des gestes. »",
            ],
          },
          {
            art: "boy-wudu",
            lines: [
              "Papa se dirigea vers la salle de bain. « D'abord, on fait les ablutions, avec de l'eau. On dit aussi : le woudou. »",
              "Alifou le regarda attentivement. Papa dit « **Bismillah** », puis il se lava les mains, la bouche, le nez, le visage, puis les bras jusqu'aux coudes. Il passa ses mains mouillées sur sa tête et sur ses oreilles, puis il se lava les pieds jusqu'aux chevilles.",
              "« Avant de prier, on se prépare avec l'eau, expliqua Papa. C'est la façon qu'Allah nous a apprise. »",
            ],
          },
          {
            art: "prayer-mat",
            lines: [
              "Alifou voulut essayer. Papa l'aida à faire les ablutions, avec de l'eau tiède. Plic, ploc, la, la, la !",
              "Puis ils sortirent un tapis de prière, bleu et doré, avec une jolie mosquée dessinée dessus. Papa en prit aussi un tout petit pour Alifou.",
              "« On se met tous dans la même direction, dit Papa. On prie Allah en se tournant vers la Kaaba, à La Mecque. »",
            ],
          },
          {
            art: "kaaba",
            lines: [
              "Papa se tint debout et leva les mains à la hauteur des oreilles. « **Allahu akbar** », dit-il. Allah est le plus grand.",
              "« Je te montre juste quelques gestes, dit Papa. Quand tu seras plus grand, tu apprendras toute la prière petit à petit. »",
              "Alifou regarda Papa, puis il fit pareil, avec ses petites pattes. « **Allahu akbar !** »",
            ],
          },
          {
            art: "bear",
            lines: [
              "Puis Papa s'inclina, le dos bien droit, les mains sur les genoux. Il dit : « **Subhana rabbiyal azim.** » Gloire à mon Seigneur, le Très Grand.",
              "Alifou s'inclina aussi, comme un petit arbre qui plie dans le vent.",
              "Papa se redressa, puis posa son front sur le tapis, en prosternation. « **Subhana rabbiyal a'la.** » Gloire à mon Seigneur, le Très Haut.",
            ],
          },
          {
            art: "heart",
            lines: [
              "« Dans la prosternation, on est tout près d'Allah, dit Papa. C'est un bon moment pour Lui demander de l'aide, avec des invocations. »",
              "Alifou posa son petit front sur son tapis. Papa lui souffla un petit mot : « Merci Allah pour Maman, pour Papa, pour la maison. »",
              "Alifou se sentit tout léger, comme un petit nuage.",
            ],
          },
          {
            art: "hourglass",
            lines: [
              "Après la prière, Alifou demanda : « On prie une seule fois ? »",
              "« Non, dit Papa, on prie cinq fois par jour : Fajr à l'aube, Dhuhr quand le soleil a dépassé son point le plus haut, Asr dans l'après-midi, Maghrib au coucher du soleil, et Isha quand la lueur du soir a disparu. »",
              "« Cinq fois ! Comme les doigts de ma patte ! compta Alifou. »",
            ],
          },
          {
            art: "moon",
            lines: [
              "Ce soir-là, Alifou regarda Papa se tourner vers la Kaaba et prier Allah. Il prépara son petit tapis à côté de lui, pour regarder et imiter.",
              "Maman sourit : « Que tu aimes toujours la prière, mon petit lion. Qu'Allah t'aide à l'apprendre. »",
              "Alifou comprit que la prière est un moment important de la journée, cinq fois par jour. Bonne nuit, Alifou.",
            ],
          },
        ],
      },
      {
        id: "pilier-zakat",
    scene: "garden",
        title: "3. Partager",
        cover: "gift",
        emoji: "🎁",
        retient: "La zakat, c'est une part des biens que les grands donnent chaque année à ceux qui en ont besoin. Et on peut toujours faire une sadaqa, un petit don.",
        pages: [
          {
            art: "lion",
            lines: [
              "Un jour, Alifou accompagna Maman au marché du village. Il y avait des fruits, des légumes, des tapis colorés, et des gens qui parlaient fort.",
              "Alifou regardait tout avec ses grands yeux. Mais au coin d'une rue, il vit quelqu'un de très triste.",
            ],
          },
          {
            art: "sheep",
            lines: [
              "C'était un vieux mouton assis à l'ombre d'un mur, qui demandait de l'aide aux passants. Il avait l'air triste.",
              "« Maman, pourquoi ce monsieur est-il assis là ? demanda Alifou. »",
              "« Il a besoin d'aide, mon cœur, dit Maman. Allons lui dire bonjour. »",
            ],
          },
          {
            art: "gift",
            lines: [
              "Maman parla doucement au vieux mouton, puis elle expliqua à Alifou : « Allah donne plus à certains, et moins à d'autres. Ceux qui ont reçu plus peuvent aider ceux qui ont moins. »",
              "« Pour les grands, il y a un don obligatoire sous certaines conditions : c'est un des cinq piliers de l'islam. On l'appelle la zakat. »",
              "Alifou répéta : « La zakat… »",
            ],
          },
          {
            art: "apple",
            lines: [
              "« Chaque année, expliqua Maman, les grands qui ont assez de biens donnent une part précise à ceux qui en ont besoin. C'est ça, la zakat. Les enfants ne la paient pas, mais ils peuvent apprendre à partager. »",
              "« Et il y a aussi la sadaqa, ajouta-t-elle : un petit don qu'on fait quand on veut, même un sourire ou un bon mot. Toi, tu peux faire une sadaqa. »",
            ],
          },
          {
            art: "heart",
            lines: [
              "Alifou réfléchit. Dans sa poche, il avait deux pièces pour s'acheter une glace. Il les regarda.",
              "C'était difficile ! La glace lui faisait tellement envie. Mais il pensa au vieux mouton.",
              "Il demanda : « Maman, je peux lui donner une pièce ? » Maman dit oui. Alifou mit une pièce dans la main du vieux mouton, et garda l'autre pour lui.",
            ],
          },
          {
            art: "star-smile",
            lines: [
              "Le vieux mouton lui sourit : « Merci, petit lion ! Qu'Allah te bénisse ! »",
              "Alifou sourit aussi. Il était content d'avoir aidé.",
              "« J'ai donné ma pièce toute seule, dit-il fièrement. »",
            ],
          },
          {
            art: "orange",
            emoji: "🍞",
            lines: [
              "Maman sourit. « Ce que tu as fait, c'est une sadaqa : un don qu'on choisit de faire. La zakat, c'est le don que les grands doivent verser. »",
              "Puis Maman acheta du pain et des fruits, et Alifou les apporta lui-même au vieux monsieur, avec un grand sourire.",
              "« **Alhamdulillah**, dit le mouton. Merci pour votre aide. »",
            ],
          },
          {
            art: "moon",
            lines: [
              "Le soir, Alifou s'endormit en pensant à cette belle journée. Il avait compris que le troisième pilier, la zakat, apprend à partager avec ceux qui ont moins. Et que lui aussi pouvait déjà donner, en petit.",
              "« Demain, murmura-t-il, je penserai à qui je peux aider. »",
              "Et il s'endormit avec le cœur léger. Bonne nuit, Alifou.",
            ],
          },
        ],
      },
      {
        id: "pilier-ramadan",
    scene: "mosque-sunset",
        title: "4. Le Ramadan",
        cover: "lantern",
        emoji: "🌙",
        retient: "Pendant le Ramadan, les grands jeûnent pour faire plaisir à Allah et apprennent la patience.",
        pages: [
          {
            art: "lantern",
            lines: [
              "Un soir, toute la famille d'Alifou se réunit sur la terrasse. Papa montra le ciel du doigt : « Regardez ! »",
              "Tout là-haut, il y avait un petit croissant de lune, fin comme un sourire.",
              "« C'est la nouvelle lune ! dit Papa. Le mois de Ramadan commence ! Demain à l'aube, les grands commenceront le jeûne. »",
            ],
          },
          {
            art: "lion",
            lines: [
              "« Qu'est-ce que c'est, le Ramadan ? demanda Alifou. »",
              "« C'est un mois très spécial, dit Maman. Les musulmans qui peuvent jeûner ne mangent pas et ne boivent pas de l'aube jusqu'au coucher du soleil. C'est le jeûne, un des cinq piliers de l'islam. On le fait pour obéir à Allah. »",
              "Alifou ouvrit grand les yeux. « Pas même de l'eau ? »",
            ],
          },
          {
            art: "star",
            lines: [
              "« Pas même de l'eau, confirma Maman. Mais les petits comme toi ne jeûnent pas : c'est pour les grands. Toi, tu manges et tu bois comme d'habitude. »",
              "« Moi, je peux aider quand même ! dit Alifou. »",
              "Et le lendemain matin, avant l'aube, toute la famille mangea un petit repas tranquille, le souhour. Alifou, lui, prit son petit déjeuner avec eux.",
            ],
          },
          {
            art: "sheep",
            lines: [
              "Pendant la journée, Papa et Maman allaient travailler sans manger ni boire. Alifou les regardait avec respect.",
              "Alifou, lui, mangeait et buvait normalement. Mais il aidait : il rangeait ses jouets, il mettait la table, et il disait des mots gentils.",
              "« Merci de m'aider, dit Maman. Le jeûne aide à obéir à Allah et à devenir plus patient. »",
            ],
          },
          {
            art: "heart",
            lines: [
              "Alifou pensa à des enfants qui n'ont pas toujours de quoi manger. Il en parla à Maman.",
              "« Pendant le Ramadan, on pense encore plus aux autres, dit Maman. On peut partager. »",
              "Alifou proposa de donner une datte à Piou, sans toucher à son propre repas. Piou fut ravi.",
            ],
          },
          {
            art: "banana",
            lines: [
              "Le soir, tout le monde attendit avec impatience, autour de la table. Les plats étaient prêts, l'eau était servie. Quand le soleil fut couché, on entendit l'appel à la prière.",
              "« Maintenant ! dit Papa. On rompt le jeûne ! »",
              "Alifou avait aidé à poser les dattes sur la table. Papa prit une datte, et dit : « **Bismillah.** » Il la mangea, puis but une gorgée d'eau. L'eau convient aussi, quand il n'y a pas de dattes.",
            ],
          },
          {
            art: "mosque",
            lines: [
              "Plus tard dans la soirée, certaines personnes allèrent à la mosquée pour prier ensemble. Il y avait beaucoup de monde, des grands, des petits, des mamies, des papas.",
              "On entendait la belle voix de l'imam qui récitait le Coran. Alifou se sentit tout petit et tout heureux.",
              "C'est ce qui rend le Ramadan si joyeux : on se retrouve, et on pense à Allah.",
            ],
          },
          {
            art: "moon",
            lines: [
              "Dans les dix dernières nuits, il y a une nuit très spéciale : la nuit du Destin. Elle vaut mieux que beaucoup, beaucoup de nuits. On la cherche dans les nuits impaires.",
              "Alifou, lui, s'endormit sur les genoux de Maman, bercé par la récitation du Coran.",
              "« **Alhamdulillah**, murmura-t-il. Quel beau Ramadan ! » Bonne nuit, Alifou.",
            ],
          },
        ],
      },
      {
        id: "pilier-hajj",
    scene: "desert-night",
        title: "5. Le grand voyage",
        cover: "kaaba",
        emoji: "🕋",
        retient: "Le Hajj est dû une fois à ceux qui en ont la capacité : ils vont à La Mecque pour adorer Allah.",
        pages: [
          {
            art: "camel",
            lines: [
              "Un matin, Alifou vit ses voisins faire de grandes valises. Des gens étaient venus les saluer avant leur départ. Tout le monde était ému et content pour eux.",
              "« Où partent-ils ? demanda Alifou à Papa. »",
              "« Ils partent à La Mecque, répondit Papa. Ils vont faire le Hajj, le grand pèlerinage. C'est le cinquième pilier de l'islam. »",
            ],
          },
          {
            art: "kaaba",
            lines: [
              "« À La Mecque, il y a la Kaaba, expliqua Papa. Le Coran dit qu'Ibrahim et Ismaïl en ont élevé les fondations. On n'adore pas la Kaaba : on adore Allah seul, en se tournant vers elle. »",
              "« Le Hajj est dû une fois à ceux qui en ont la capacité. »",
            ],
          },
          {
            art: "lion",
            lines: [
              "Alifou demanda : « Et on s'habille comment, pour un si grand voyage ? »",
              "« Les hommes mettent souvent deux grands tissus blancs, répondit Papa. Les femmes portent des vêtements simples, pas un uniforme. »",
              "« La richesse ne rend pas meilleur devant Allah. »",
            ],
          },
          {
            art: "dua-hands",
            lines: [
              "Papa lui apprit une phrase que les pèlerins répètent à de nombreux moments du voyage : « **Labbayk Allahumma labbayk.** »",
              "Cela veut dire : « Me voici, ô Allah, je réponds à ton appel ! »",
              "Alifou répéta, de plus en plus fort : « **Labbayk Allahumma labbayk !** » Il se sentait déjà pèlerin.",
            ],
          },
          {
            art: "mosque",
            lines: [
              "« À La Mecque, continua Papa, les pèlerins tournent sept fois autour de la Kaaba. On appelle cela le tawaf. »",
              "Papa dessina un grand cercle sur la table. Alifou suivit les sept tours avec son doigt, tout doucement.",
            ],
          },
          {
            art: "bottle",
            lines: [
              "« Ensuite, ils marchent entre deux collines, Safa et Marwa, expliqua Papa. Cela rappelle l'histoire de Hajar, la maman du petit Ismaïl. Elle cherchait de l'eau pour son bébé, et elle allait d'une colline à l'autre. »",
              "« Allah a fait jaillir une source, qu'on appelle Zamzam, juste à côté de l'enfant. Elle coule encore aujourd'hui ! »",
            ],
          },
          {
            art: "star",
            lines: [
              "« Il y a aussi la journée d'Arafat, continua Papa. Les pèlerins se rendent à Arafat. Ils demandent pardon à Allah, et ils espèrent sa miséricorde. »",
              "Alifou imagina beaucoup de familles qui priaient en silence, sous le grand ciel.",
            ],
          },
          {
            art: "moon",
            lines: [
              "« Un jour, dit Papa, si Allah le veut, nous irons peut-être ensemble, quand tu seras grand. »",
              "Alifou serra Papa dans ses bras. « Je veux bien, Papa. **Labbayk Allahumma labbayk.** »",
              "Ce soir-là, il rêva de la Kaaba et de familles en blanc. Bonne nuit, Alifou.",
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
    intro: "Les prophètes (paix sur eux) ont appelé les gens à adorer Allah seul. On ne les dessine pas : on écoute leur histoire.",
    items: [
      {
        id: "prophete-nuh",
    scene: "river",
        title: "Nouh et le grand bateau",
        cover: undefined,
        emoji: "🚢",
        retient: "Faire confiance à Allah, même quand les autres se moquent.",
        pages: [
          {
            emoji: "🌍",
            lines: [
              "Il y a très, très longtemps, vivait un prophète qui s'appelait Nouh, que la paix soit sur lui. Son peuple avait oublié Allah. Ils adoraient des idoles qui ne pouvaient ni voir, ni entendre, ni aider.",
              "Nouh les appelait à adorer Allah seul : Lui seul les a créés, et Lui seul peut les aider.",
            ],
          },
          {
            emoji: "😔",
            lines: [
              "Mais presque personne ne l'écoutait. Certains se bouchaient les oreilles. D'autres se moquaient de lui.",
              "Nouh ne se découragea pas. Il parla aux gens le jour, il parla aux gens la nuit, en secret et devant tous. Il resta parmi son peuple presque mille ans, dit le Coran.",
              "Il continuait parce qu'Allah le lui avait demandé.",
            ],
          },
          {
            emoji: "🔨",
            lines: [
              "Un jour, Allah lui dit de construire un grand bateau, une arche.",
              "Nouh se mit au travail, avec du bois et des clous. Il construisit, jour après jour, sans se plaindre.",
              "Les chefs de son peuple passaient et se moquaient de lui. Nouh leur répondit qu'un jour, ce serait eux qui se moqueraient, et qu'ils sauraient qui avait raison.",
            ],
          },
          {
            emoji: "🙂",
            lines: [
              "Nouh continua de construire. Il était sûr qu'Allah savait ce qu'Il faisait.",
              "C'est la confiance en Allah : même quand les autres ne comprennent pas, on continue à faire ce qui est juste.",
            ],
          },
          {
            emoji: "🐾",
            lines: [
              "Quand le bateau fut prêt, Allah dit à Nouh d'y faire monter un couple de chaque espèce d'animaux, sa famille, et ceux qui avaient cru.",
              "Les animaux montèrent à bord, deux par deux. Quelques croyants montèrent aussi.",
              "Nouh appela son fils à monter avec eux, mais celui-ci ne voulut pas.",
            ],
          },
          {
            emoji: "🌧️",
            lines: [
              "Alors la pluie se mit à tomber, et l'eau jaillit aussi de la terre. Les vagues devinrent grandes comme des montagnes.",
              "Au moment de monter à bord, Nouh avait dit : « **Bismillah**, qu'Il la fasse voguer et qu'Il la fasse arrêter ! »",
            ],
          },
          {
            emoji: "🌈",
            lines: [
              "Puis Allah ordonna : « Ô terre, avale ton eau ! Ô ciel, arrête-toi ! » Et l'eau redescendit.",
              "L'arche se posa sur une montagne qu'on appelle Joudi.",
              "Une fois à bord, Allah avait appris à dire : « **Alhamdulillah**, louange à Allah qui nous a sauvés ! »",
            ],
          },
          {
            emoji: "🌱",
            lines: [
              "Cette histoire nous apprend que la patience et la confiance en Allah sont précieuses. Nouh avait attendu et travaillé sans se décourager.",
              "Quand les autres se moquent de nous parce qu'on fait ce qui est bien, on peut penser à Nouh.",
              "Allah dit dans le Coran : « Allah est avec ceux qui patientent. »",
            ],
          },
        ],
      },
      {
        id: "prophete-ibrahim",
    scene: "desert-night",
        title: "Ibrahim et la Kaaba",
        cover: "kaaba",
        emoji: "🕋",
        retient: "Aimer Allah plus que tout, et Lui obéir avec confiance.",
        pages: [
          {
            art: "star",
            lines: [
              "Il y a très longtemps vivait le prophète Ibrahim, que la paix soit sur lui. Il adorait Allah seul.",
              "Un jour, Allah lui ordonna d'emmener Hajar, sa femme, et leur petit garçon Ismaïl, dans un endroit où il n'y avait pas d'eau.",
            ],
          },
          {
            emoji: "🔨",
            lines: [
              "Ibrahim les laissa près d'un arbre, avec un peu de nourriture et de l'eau. Puis il partit.",
              "Hajar demanda : « Allah t'a demandé de nous laisser ici ? » — « Oui », dit Ibrahim. — « Alors Il ne nous abandonnera pas », répondit-elle.",
              "Elle avait un peu peur, mais elle faisait confiance à Allah.",
            ],
          },
          {
            emoji: "🗿",
            lines: [
              "Bientôt, l'eau manqua. Hajar chercha de l'eau pour son bébé. Elle allait d'une colline à l'autre : Safa, puis Marwa.",
              "Et Allah fit jaillir une source tout près d'Ismaïl : c'est Zamzam. Hajar était si contente !",
              "Elle coule encore aujourd'hui.",
            ],
          },
          {
            emoji: "🔥",
            lines: [
              "Quelques personnes vinrent s'installer près de la source. Ismaïl grandit parmi elles.",
              "Un jour, Ibrahim revint. Il avait vu des gens qui adoraient des idoles, et il leur avait montré qu'elles ne pouvaient rien faire.",
              "Allah avait protégé Ibrahim quand on avait voulu lui faire du mal : Il avait rendu le feu frais et sûr.",
            ],
          },
          {
            emoji: "🧒",
            lines: [
              "Quand Ismaïl devint un grand garçon, Allah demanda à Ibrahim de construire une maison pour L'adorer. Ibrahim et Ismaïl se mirent au travail.",
              "Pierre après pierre, ils bâtirent la Kaaba. Ismaïl apportait les pierres, Ibrahim les posait. Ils étaient côte à côte, père et fils, travaillant pour Allah.",
            ],
          },
          {
            art: "kaaba",
            lines: [
              "En construisant, ils faisaient cette prière, que le Coran nous rapporte :",
              "« **Rabbana taqabbal minna, innaka antas-samiul-alim.** »",
              "Cela veut dire : « Notre Seigneur, accepte ceci de notre part, Tu es Celui qui entend et qui sait tout. »",
              "Même quand on travaille bien, on demande à Allah d'accepter ce qu'on fait.",
            ],
          },
          {
            emoji: "🙏",
            lines: [
              "Aujourd'hui encore, des millions de gens viennent du monde entier prier vers la Kaaba, la maison qu'Ibrahim et Ismaïl ont élevée.",
              "Quand tu pries, tu te tournes vers elle, pour adorer Allah seul.",
              "Ibrahim est aussi appelé l'ami d'Allah. **Alhamdulillah.**",
            ],
          },
          {
            art: "mosque",
            lines: [
              "Aujourd'hui encore, des millions de gens viennent du monde entier prier vers la Kaaba, la maison qu'Ibrahim et Ismaïl ont bâtie.",
              "Quand tu pries, tu te tournes vers elle. Tu penses peut-être à ces deux constructeurs, un père et son fils, qui aimaient Allah plus que tout.",
              "Ibrahim est aussi appelé l'ami d'Allah, parce que son cœur était rempli d'amour et de confiance. **Alhamdulillah.**",
            ],
          },
        ],
      },
      {
        id: "prophete-yunus",
    scene: "river",
        title: "Yunus et la baleine",
        cover: "whale",
        emoji: "🐋",
        retient: "Allah entend ceux qui L'appellent, même dans le noir le plus profond.",
        pages: [
          {
            emoji: "🏙️",
            lines: [
              "Il y a longtemps, vivait un prophète qui s'appelait Yunus, que la paix soit sur lui. Allah l'avait envoyé vers beaucoup de gens, cent mille ou davantage.",
              "Les prophètes sont des hommes choisis par Allah pour dire aux gens la vérité. Tous appellent à adorer Allah seul.",
              "Yunus leur dit : « Adorez Allah, soyez bons les uns avec les autres ! » Mais les gens ne voulaient pas l'écouter.",
            ],
          },
          {
            emoji: "😞",
            lines: [
              "Yunus essaya encore et encore. Mais personne ne changeait. Un jour, il partit, fâché.",
              "Ce n'était pas la meilleure décision : on attend l'ordre d'Allah, même quand c'est long.",
              "Quand on est découragé, on peut respirer, se calmer, et demander à Allah de l'aide.",
            ],
          },
          {
            emoji: "⛵",
            lines: [
              "Yunus monta sur un bateau chargé de monde. Le bateau avança sur les vagues.",
              "Il y eut un problème à bord, et on tira au sort. Le sort tomba sur Yunus.",
              "Yunus était seul face à ce qui arrivait, mais Allah le voyait.",
            ],
          },
          {
            art: "whale",
            lines: [
              "Yunus tomba dans la mer. Et un grand poisson, une baleine, l'avala.",
              "Il se retrouva à l'intérieur, dans le noir. Le Coran dit simplement « un grand poisson » : on dit « baleine » pour que ce soit plus facile à imaginer.",
              "Il comprit qu'il aurait dû être plus patient.",
            ],
          },
          {
            emoji: "🙏",
            lines: [
              "Alors Yunus appela Allah. On peut appeler Allah même si on pleure : Il entend tout le monde.",
              "« **La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin.** »",
              "Cela veut dire : « Il n'y a de dieu que Toi. Gloire à Toi ! J'ai eu tort. »",
              "Quand on a fait une bêtise, on peut le dire à Allah et Lui demander pardon.",
            ],
          },
          {
            emoji: "🌊",
            lines: [
              "Allah entendit Yunus. Le poisson le rejeta sur la terre ferme, très faible, malade.",
              "Allah fit pousser au-dessus de lui une plante, pour lui faire de l'ombre.",
              "Allah prit soin de Yunus, pas à pas.",
            ],
          },
          {
            emoji: "🏝️",
            lines: [
              "Le peuple de Yunus avait fini par croire en Allah. Allah le préserva du châtiment.",
              "Yunus comprit qu'Allah est Miséricordieux, et qu'il faut être patient, même quand ça paraît long.",
              "Il avait appris à ne pas partir sans l'ordre d'Allah.",
            ],
          },
          {
            emoji: "⭐",
            lines: [
              "Quand tu as peur, ou que tu es triste, ou que tu as fait une bêtise, tu peux dire comme Yunus : « La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin. »",
              "Allah entend ceux qui L'appellent, à n'importe quelle heure, dans n'importe quel endroit.",
              "Alifou ferma les yeux et dit tout doucement la phrase de Yunus. **Alhamdulillah.** Bonne nuit, Alifou.",
            ],
          },
        ],
      },
      {
        id: "prophete-yusuf",
    scene: "desert-night",
        title: "Yusuf, patient et gentil",
        cover: "star",
        emoji: "⭐",
        retient: "Être patient, rester honnête et pardonner.",
        pages: [
          {
            art: "star",
            lines: [
              "Il y avait une fois un petit garçon qui s'appelait Yusuf, que la paix soit sur lui. Il vivait avec son papa, le prophète Yaqub, et ses frères.",
              "Un matin, Yusuf courut voir son père : « Papa, j'ai fait un rêve ! Onze étoiles, le soleil et la lune se prosternaient devant moi ! »",
            ],
          },
          {
            art: "heart",
            lines: [
              "Yaqub l'écouta avec tendresse. « Mon cher enfant, dit-il, ne raconte pas ce rêve à tes frères. Ils pourraient être jaloux. »",
              "Un papa protège ses enfants avec des conseils sages. Yusuf écouta son père.",
            ],
          },
          {
            emoji: "😠",
            lines: [
              "Mais les frères de Yusuf étaient jaloux, car leur papa l'aimait beaucoup. Ils l'emmenèrent loin de la maison, et le jetèrent dans un puits.",
              "Yusuf fit confiance à Allah. Allah lui révéla qu'un jour, il leur rappellerait ce qu'ils avaient fait.",
              "Mais cela ne dura pas : une caravane arriva très vite.",
            ],
          },
          {
            emoji: "🐪",
            lines: [
              "Presque aussitôt, une caravane de voyageurs arriva pour chercher de l'eau. Un homme descendit son seau, et il remonta… un petit garçon !",
              "Ils l'emmenèrent en Égypte. Là-bas, un homme important l'acheta et dit à son épouse : « Accueille-le bien. »",
              "Yusuf grandit. Plus tard, on l'accusa à tort, et on l'enferma en prison.",
            ],
          },
          {
            emoji: "🏰",
            lines: [
              "Dans sa prison, Yusuf resta patient. Il invitait les autres prisonniers à adorer Allah seul.",
              "Allah lui avait donné un don : il savait expliquer les rêves. Deux prisonniers lui racontèrent chacun leur rêve, et il les expliqua.",
              "Plus tard, le roi d'Égypte fit un rêve qui l'inquiétait : sept vaches grasses mangées par sept vaches maigres.",
              "Personne ne savait l'expliquer.",
            ],
          },
          {
            art: "cow",
            lines: [
              "Le roi envoya un messager voir Yusuf en prison. Yusuf n'était pas pressé de sortir : il voulait que la vérité soit connue.",
              "Yusuf dit : « Vous aurez sept bonnes récoltes, puis sept années difficiles. Gardez le blé des bonnes années pour les années difficiles ! »",
              "Le roi lui confia la responsabilité des réserves du pays. Yusuf fit ce travail avec soin.",
            ],
          },
          {
            art: "corn",
            lines: [
              "Pendant les années difficiles, des gens vinrent chercher du blé en Égypte. Parmi eux, il y avait des frères de Yusuf, qui ne le reconnurent pas.",
              "Il les revit à plusieurs reprises. Yusuf les reconnut. Il aurait pu se venger. Mais il ne le fit pas.",
              "Il leur dit : « Aujourd'hui, nul reproche contre vous. Qu'Allah vous pardonne. »",
              "Il choisit de ne pas se venger.",
            ],
          },
          {
            art: "heart",
            lines: [
              "Yusuf fit venir ses parents. La famille se retrouva, après de longues années.",
              "Le rêve de l'enfant s'était réalisé, de la meilleure des manières.",
              "Yusuf nous apprend à être patient et à ne pas se venger. Quand quelqu'un nous fait de la peine, on peut respirer, et choisir la gentillesse, quand on est prêt.",
              "**Alhamdulillah.** Bonne nuit, Alifou.",
            ],
          },
        ],
      },
      {
        id: "prophete-musa",
    scene: "river",
        title: "Musa et le coffre sur le fleuve",
        cover: undefined,
        emoji: "🧺",
        retient: "Allah a protégé Musa et Il a tenu sa promesse à sa maman.",
        pages: [
          {
            emoji: "🏺",
            lines: [
              "Il y a très longtemps, en Égypte, régnait un roi très dur qu'on appelait Pharaon. Il faisait du mal au peuple des enfants d'Israël.",
              "Les mamans étaient inquiètes pour leurs bébés.",
            ],
          },
          {
            emoji: "👶",
            lines: [
              "À cette époque, une maman donna naissance à un petit garçon. Elle l'aimait de tout son cœur.",
              "Allah lui inspira : « Allaite-le. Quand tu auras peur pour lui, mets-le dans un coffre sur le fleuve. N'aie pas peur, ne sois pas triste, Nous te le rendrons. »",
              "C'était une situation exceptionnelle : ce n'est jamais un geste à reproduire.",
            ],
          },
          {
            emoji: "🧺",
            lines: [
              "La maman fit confiance à Allah. Elle posa son bébé dans le coffre, sur le grand fleuve.",
              "Elle dit à sa fille, la grande sœur du bébé : « Suis-le de loin, et regarde ce qui se passe. »",
              "La grande sœur suivit le coffre depuis la rive.",
            ],
          },
          {
            emoji: "🌊",
            lines: [
              "Le fleuve emporta le coffre jusqu'à la maison de Pharaon. Les gens du palais le trouvèrent.",
              "La femme de Pharaon dit : « Ce bébé sera un réconfort pour moi et pour toi. Ne le tuez pas ! »",
              "Et ils décidèrent de le garder.",
            ],
          },
          {
            emoji: "🍼",
            lines: [
              "Mais le bébé ne voulait pas téter les nourrices. Une nourrice est une personne qui peut nourrir un bébé.",
              "Alors sa grande sœur, qui l'avait suivi de loin, dit : « Voulez-vous que je vous indique une famille qui pourrait s'occuper de lui ? »",
              "On accepta. Et elle ramena sa propre maman !",
            ],
          },
          {
            emoji: "🤱",
            lines: [
              "La maman prit son bébé dans ses bras. Allah avait tenu sa promesse : Il lui avait rendu son enfant.",
              "« **Alhamdulillah** », dit-elle, les yeux brillants.",
              "Cette histoire est un récit particulier : Allah a protégé Musa et Il a tenu sa promesse à sa maman.",
            ],
          },
          {
            emoji: "⛰️",
            lines: [
              "Quand Musa devint grand, Allah lui parla près d'une montagne, et lui confia une mission : appeler Pharaon au message d'Allah et demander la libération des enfants d'Israël.",
              "Musa avait déjà un bâton. Allah lui demanda de s'en servir pour un signe. Le signe venait d'Allah.",
              "Musa demanda à Allah de l'aider, et d'envoyer son frère Haroun avec lui. Allah accepta.",
            ],
          },
          {
            emoji: "🌊",
            lines: [
              "Plus tard, Allah dit à Musa de partir de nuit avec son peuple.",
              "Allah lui dit de frapper la mer avec son bâton. Et la mer s'ouvrit en deux. Musa et les siens la traversèrent sains et saufs. **Alhamdulillah.**",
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
    scene: "classroom",
        title: "Le cartable d'Alifou",
        cover: "school-bus",
        emoji: "🎒",
        retient: "En sortant, on demande à Allah de nous guider et de nous protéger.",
        pages: [
          {
            art: "lion",
            lines: [
              "Le grand matin était arrivé : c'était la rentrée des classes ! Alifou se réveilla tôt. Aujourd'hui, il allait à l'école pour la première fois.",
              "« Maman, j'ai un peu peur », avoua-t-il en se frottant les yeux.",
              "« Tu peux avoir un peu peur, mon cœur, dit Maman. La maîtresse va t'aider et je reviens te chercher. »",
            ],
          },
          {
            art: "backpack",
            lines: [
              "Il avait préparé son cartable la veille, avec beaucoup de soin. Un cahier avec des étoiles sur la couverture. Une trousse pleine de crayons de couleur. Une gomme en forme de petit lion.",
              "Papa l'avait aidé à écrire son prénom dessus, en lettres bien droites : A-L-I-F-O-U.",
              "Alifou le portait fièrement sur son dos, comme un grand.",
            ],
          },
          {
            art: "heart",
            lines: [
              "Avant de partir, Maman lui dit : « Il y a une petite invocation qu'on dit en sortant de la maison. »",
              "« **Bismillah, tawakkaltu 'ala Allah, wa la hawla wa la quwwata illa billah.** »",
              "« Cela veut dire : Au nom d'Allah, je m'en remets à Allah, il n'y a de force ni de puissance qu'avec l'aide d'Allah. »",
            ],
          },
          {
            art: "lion",
            lines: [
              "Alifou la répéta plusieurs fois, jusqu'à bien la retenir.",
              "« On demande à Allah de nous guider et de nous protéger, dit Maman. »",
              "Alifou serra la patte de Maman. Et ils sortirent sur le chemin, la patte dans la patte.",
            ],
          },
          {
            art: "school-bus",
            lines: [
              "Devant la porte de l'école, un grand bus jaune s'arrêta. Des enfants en descendirent, certains qui riaient, d'autres un peu inquiets.",
              "La maîtresse les accueillit avec un grand sourire. C'était une belle girafe très gentille, avec une voix toute douce.",
              "« Bonjour, mes petits ! Je suis ravie de vous voir. Entrez, entrez ! »",
            ],
          },
          {
            art: "chalkboard",
            lines: [
              "Dans la classe, il y avait des petites chaises colorées, des dessins sur les murs, et un grand tableau noir. On y avait écrit, en belles lettres : « Bienvenue ».",
              "Alifou trouva sa place, avec un enfant à côté de lui. Il sortit son cahier et ses crayons.",
              "La maîtresse leur apprit une comptine parlée pour dire bonjour. Alifou se sentit plus à l'aise.",
            ],
          },
          {
            art: "cupcake",
            lines: [
              "À la récréation, Alifou sortit son goûter. Il n'oublia pas de dire « **Bismillah** » avant de manger, à voix basse.",
              "Un petit voisin, à côté de lui, le regarda. « Qu'est-ce que tu dis ? demanda-t-il. »",
              "« Je dis Bismillah, répondit Alifou. Ça veut dire : au nom d'Allah. » Le petit voisin trouva ça joli.",
            ],
          },
          {
            art: "star",
            lines: [
              "À la sortie de l'école, Maman attendait Alifou, les bras ouverts. Il courut vers elle.",
              "« Maman, j'ai appris une comptine, j'ai dessiné un soleil, et j'ai rencontré un enfant gentil ! »",
              "« **Alhamdulillah**, dit Maman en l'embrassant. Je suis contente de ta journée. »",
              "Alifou sourit. Il savait que demain, il pourrait retourner à l'école.",
            ],
          },
        ],
      },
      {
        id: "rentree-ami",
    scene: "classroom",
        title: "Un nouvel ami",
        cover: "rabbit",
        emoji: "🤝",
        retient: "Dire salam, sourire et partager pour se faire des amis.",
        pages: [
          {
            art: "lion",
            lines: [
              "Cette histoire raconte la première rencontre de Piou et d'Alifou. C'était le deuxième jour d'école d'Alifou.",
              "Ce matin-là, il remarqua un petit oiseau bleu, assis tout seul dans un coin de la classe. Il avait l'air triste et timide.",
            ],
          },
          {
            art: "bird",
            lines: [
              "Les autres enfants jouaient et riaient, mais le petit oiseau ne bougeait pas. Il serrait son cartable contre lui, et regardait par terre.",
              "Alifou se rappela ce que Papa lui avait dit : « Quand tu vois quelqu'un de seul, tu peux aller lui parler. Un salam, c'est un bon début. »",
              "Alors Alifou s'approcha, un peu timidement.",
            ],
          },
          {
            art: "heart",
            lines: [
              "« **Assalamu alaykum !** dit-il avec un grand sourire. Je m'appelle Alifou. Et toi ? »",
              "Le petit oiseau leva la tête, tout surpris. Ses yeux brillèrent. « **Wa alaykum assalam**, répondit-il d'une toute petite voix. Je m'appelle Piou. »",
              "« Tu veux jouer avec moi, Piou ? »",
              "Piou sourit pour la première fois de la matinée.",
            ],
          },
          {
            art: "apple",
            lines: [
              "À la récréation, ils s'assirent ensemble sur un banc. Alifou sortit sa pomme, déjà coupée par Maman, et dit : « **Bismillah**. »",
              "« Tu en veux un morceau ? »",
              "« Oh oui, merci ! dit Piou. Moi, j'ai oublié mon goûter. »",
              "Ils étaient contents de la manger ensemble.",
            ],
          },
          {
            art: "ball",
            lines: [
              "Après le goûter, Alifou proposa de jouer au ballon. Piou choisit : « Oui ! »",
              "Piou volait pour attraper le ballon quand il montait haut. Alifou courait pour le rattraper quand il roulait loin.",
              "D'autres enfants s'approchèrent. « On peut jouer aussi ? » demanda un petit lapin blanc.",
              "« Bien sûr ! dit Alifou. »",
            ],
          },
          {
            art: "rabbit",
            lines: [
              "C'est ainsi que le petit lapin, qui s'appelait Doudou, devint aussi un ami de la bande. Ils formèrent une équipe de trois, qui riait et courait dans la cour.",
              "Alifou et ses amis se disaient « salam » avec un grand sourire.",
            ],
          },
          {
            art: "doll",
            lines: [
              "Un jour, Piou dit à Alifou : « Au début, j'avais un peu peur. »",
              "« Moi aussi, dit Alifou. Mais maintenant, on est trois ! »",
              "Piou se blottit contre son épaule. « Merci d'être venu me parler. »",
            ],
          },
          {
            art: "star-smile",
            lines: [
              "Le soir, en rentrant, Alifou raconta tout à Papa : le salam, le partage, le ballon, les nouveaux amis.",
              "« Tu vois, mon fils, dit Papa, un salam peut faire plaisir. Et un sourire aussi. Le Prophète disait que sourire à son frère est une aumône, c'est-à-dire un petit geste qui fait du bien. »",
              "« **Alhamdulillah** pour les amis ! » dit Alifou, et il s'endormit.",
            ],
          },
        ],
      },
      {
        id: "rentree-science",
    scene: "classroom",
        title: "Rabbi zidni ilma",
        cover: "chalkboard",
        emoji: "📚",
        retient: "On peut dire « Rabbi zidni ilma » : Seigneur, donne-moi plus de savoir. Et on enseigne ce qui est bon et utile.",
        pages: [
          {
            art: "chalkboard",
            lines: [
              "Un matin, à l'école, la maîtresse écrivit une grande phrase au tableau, en arabe : رَبِّ زِدْنِي عِلْمًا",
              "« Qui sait ce que cela veut dire ? demanda-t-elle. »",
              "Les enfants se regardèrent. Personne ne savait. Alors la maîtresse sourit et dit : « Je vais vous l'expliquer. »",
            ],
          },
          {
            art: "quran",
            lines: [
              "« C'est une petite prière qu'Allah nous apprend dans le Coran, dit-elle. Elle se dit : **Rabbi zidni ilma.** »",
              "Les enfants répétèrent : « **Rabbi zidni ilma !** »",
              "« Cela veut dire : Seigneur, donne-moi plus de savoir ! On peut la dire quand on commence à apprendre quelque chose. »",
            ],
          },
          {
            art: "lion",
            lines: [
              "Alifou leva la patte. « Mais pourquoi demander à Allah ? On apprend avec la maîtresse, non ? »",
              "« Très bonne question ! dit la maîtresse. Oui, on apprend avec moi, avec les livres, avec les adultes. Mais c'est Allah qui nous donne l'intelligence, la mémoire, et l'envie d'apprendre. »",
              "« On peut Lui dire : Aide-moi à comprendre et à me souvenir. »",
            ],
          },
          {
            art: "bookshelf",
            lines: [
              "Alifou rentra à la maison avec la phrase dans la tête. Il trouva Papa dans son bureau, entouré de livres.",
              "« Papa, tu connais Rabbi zidni ilma ? »",
              "« Bien sûr, dit Papa. Je peux la dire en apprenant quelque chose de nouveau. »",
            ],
          },
          {
            art: "boy-reading",
            lines: [
              "Papa lui montra comment on tient un livre avec respect, comment on tourne les pages doucement, comment on pose son doigt sous les mots pour mieux lire.",
              "« Beaucoup de livres nous apprennent quelque chose, dit-il. C'est comme ouvrir une petite fenêtre sur le monde. »",
              "Alifou prit un livre d'images. Il regarda les animaux, les montagnes, les étoiles, les mers. Il y avait tant à découvrir !",
            ],
          },
          {
            art: "bird",
            lines: [
              "Le lendemain, à l'école, Alifou voulut aider son ami Piou, qui avait du mal avec les lettres.",
              "Il montra à Piou deux lettres au tableau : ا et ب. « Tu vois la différence ? » Il attendit un peu.",
              "Piou réfléchit. Puis il répondit : « Le ba a un point en dessous ! » Il fit un grand saut de joie.",
            ],
          },
          {
            art: "star",
            lines: [
              "La maîtresse vit la scène. « Alifou, tu as appris à Piou ce que tu savais. C'est bien d'enseigner quelque chose de bon et d'utile. »",
              "Alifou rougit un peu.",
              "« Celui qui enseigne quelque chose de bon et d'utile à quelqu'un a une belle récompense. »",
            ],
          },
          {
            art: "moon",
            lines: [
              "Le soir, dans son lit, Alifou dit : « **Rabbi zidni ilma.** Mon Seigneur, donne-moi plus de savoir. »",
              "Maman lui sourit : « Tu peux demander cela quand tu veux, mon cœur. Allah t'entend. »",
              "Alifou ferma les yeux. Bonne nuit, Alifou.",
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
    scene: "mosque-sunset",
        title: "L'Aïd après le Ramadan",
        cover: "moon",
        emoji: "🌙",
        retient: "On remercie Allah, on se réjouit ensemble et on pense aux autres, avec la zakat al-fitr avant la prière.",
        pages: [
          {
            art: "lantern",
            lines: [
              "Les jours du Ramadan touchaient à leur fin. Dans la maison d'Alifou, tout le monde était à la fois un peu triste que ce beau mois s'en aille, et impatient de fêter l'Aïd.",
              "« Ce soir, c'est le vingt-neuvième jour, dit Papa. Si on voit la nouvelle lune, demain sera l'Aïd. Sinon, on complète trente jours. Notre mosquée annoncera la décision. »",
            ],
          },
          {
            art: "moon",
            lines: [
              "Le soir, toute la famille sortit sur la terrasse pour chercher le fin croissant. Alifou plissa les yeux, regarda à gauche, à droite…",
              "« Je le vois ! cria-t-il. Tout petit, tout fin, comme un sourire ! »",
              "Papa dit : « Allons voir ce que la communauté annonce. » Ils apprirent que demain était l'Aïd. « **Allahu akbar !** »",
            ],
          },
          {
            art: "gift",
            lines: [
              "Avant la prière de l'Aïd, il y avait une chose importante à faire : donner la zakat al-fitr. C'est une aumône prescrite pour la fin du Ramadan, qui nourrit les pauvres.",
              "Alifou accompagna Papa pour la remettre à une famille qui en avait besoin.",
              "« Comme ça, dit Papa, ceux qui en ont besoin peuvent aussi fêter l'Aïd. »",
            ],
          },
          {
            art: "boy-wave",
            lines: [
              "Le matin de l'Aïd, Alifou se réveilla tôt. Sur son lit, il y avait ses habits propres. Il prit une bonne douche, et s'habilla avec soin.",
              "Maman avait préparé des dattes. Avant la prière de l'Aïd al-Fitr, on mange quelque chose, comme le Prophète le faisait, des dattes en nombre impair.",
              "Alifou était impatient de partir.",
            ],
          },
          {
            art: "mosque",
            lines: [
              "Toute la famille partit pour le lieu de la prière, en disant : « **Allahu akbar, Allahu akbar, la ilaha illallah. Allahu akbar, Allahu akbar, wa lillahil hamd.** »",
              "Chacun pouvait le dire à sa façon, sans forcer. Dans la rue, on voyait d'autres familles en habits de fête.",
              "Alifou se sentait fier de faire partie de la famille des musulmans.",
            ],
          },
          {
            art: "prayer-mat",
            lines: [
              "Beaucoup de personnes se rangèrent côte à côte, rangée après rangée, pour la prière de l'Aïd. Petits et grands étaient là.",
              "Après la prière, l'imam dit quelques mots : il rappela de remercier Allah et d'aider ceux qui sont dans le besoin.",
              "Alifou écoutait, assis sur le tapis, les yeux brillants.",
            ],
          },
          {
            art: "cupcake",
            lines: [
              "Après la prière, on se souhaita une belle fête. « **Taqabbal Allahu minna wa minkum !** Qu'Allah accepte de nous et de vous ! »",
              "Puis la famille rendit visite aux grands-parents et aux voisins. Alifou apporta une part de gâteau préparée pour un voisin.",
              "Il y avait des gâteaux, des dattes, des jus de fruits.",
            ],
          },
          {
            art: "moon",
            lines: [
              "Le soir, Alifou s'endormit épuisé mais heureux. Dans ses rêves, il y avait la lune, les lumières, les sourires.",
              "« **Alhamdulillah**, murmura-t-il, quelle belle fête ! »",
              "L'Aïd, c'est le jour où l'on remercie Allah pour le Ramadan, où l'on se retrouve en famille, et où l'on pense aux autres. Bonne nuit, Alifou.",
            ],
          },
        ],
      },
      {
        id: "aid-adha",
    scene: "mosque-sunset",
        title: "L'Aïd du partage",
        cover: "sheep",
        emoji: "🐑",
        retient: "Obéir à Allah avec confiance, et partager avec ceux qui en ont besoin.",
        pages: [
          {
            art: "kaaba",
            lines: [
              "Il y a très longtemps vivait le prophète Ibrahim, que la paix soit sur lui. Il adorait Allah de tout son cœur. Il avait un fils, qu'on dit être Ismaïl, selon le commentaire d'Ibn Kathir.",
              "Allah mit Ibrahim à l'épreuve. Ibrahim et son fils firent confiance à Allah. Ibrahim fut obéissant.",
            ],
          },
          {
            art: "star",
            lines: [
              "Le fils d'Ibrahim dit : « Père, fais ce qui t'est ordonné. Tu me trouveras, si Allah le veut, parmi les patients. »",
              "Quel enfant courageux ! Il faisait confiance à Allah.",
              "Les enfants n'ont pas à obéir quand quelque chose est dangereux : cette histoire est spéciale, un ordre d'Allah à un prophète.",
            ],
          },
          {
            art: "heart",
            lines: [
              "Allah appela : « Ô Ibrahim ! Tu as confirmé ton rêve ! Nous récompensons ainsi les bienfaisants. C'était une épreuve claire. »",
              "Son fils resta sain et sauf. Allah le racheta par un grand sacrifice.",
              "Ibrahim et son fils furent soulagés et heureux.",
            ],
          },
          {
            art: "mosque",
            lines: [
              "Depuis, les musulmans fêtent l'Aïd al-Adha. Alifou se réveilla tôt et mit ses habits propres.",
              "Toute la famille alla prier la prière de l'Aïd. Après la prière, ceux qui le peuvent offrent un animal, par exemple un mouton.",
              "Le sacrifice a lieu après la prière de l'Aïd.",
            ],
          },
          {
            art: "dua-hands",
            lines: [
              "« Pourquoi le fait-on ? demanda Alifou. »",
              "« Pour remercier Allah et partager avec les autres, dit Papa. Le mouton est un exemple : ce n'est pas le seul animal permis. »",
              "Alifou écouta attentivement. Il comprit que cette fête est faite de gratitude et de générosité.",
            ],
          },
          {
            art: "sheep",
            lines: [
              "« On peut manger une part de la viande, en offrir, et en donner à ceux qui en ont besoin, dit Papa. »",
              "Alifou aida Maman à préparer une part pour un voisin.",
              "« Aujourd'hui, expliqua Maman, on partage avec la famille et avec les voisins. »",
            ],
          },
          {
            art: "gift",
            lines: [
              "Alifou accompagna Papa pour apporter une assiette à un voisin. Il frappa à la porte : « Aïd moubarak ! C'est pour vous ! »",
              "Le voisin sourit et le remercia. Alifou se sentait comme un petit messager de joie.",
            ],
          },
          {
            art: "moon",
            lines: [
              "Le soir, assis avec sa famille, Alifou dit : « Papa, je crois que j'ai compris. L'Aïd, c'est quand on remercie Allah et qu'on partage. »",
              "« C'est exactement ça, mon fils, dit Papa. Et Allah est généreux. »",
              "« **Alhamdulillah**, murmura Alifou. Aïd moubarak à tout le monde ! » Bonne nuit, Alifou.",
            ],
          },
        ],
      },
    ],
  },
];
