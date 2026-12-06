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
        retient: "On prie Allah cinq fois par jour. Prier, c'est parler à Allah.",
        pages: [
          {
            art: "lion",
            lines: [
              "Tôt le matin, avant même que le soleil se lève, Alifou entendit un petit bruit dans la maison. Il ouvrit un œil. C'était Papa qui se levait tout doucement.",
              "Alifou le suivit sur la pointe des pattes. « Papa, où vas-tu ? »",
              "« Je vais prier, dit Papa. C'est l'heure de la prière du matin, qu'on appelle Fajr. »",
            ],
          },
          {
            art: "boy-wudu",
            lines: [
              "Papa se dirigea vers la salle de bain. « D'abord, on se prépare avec de l'eau. C'est la wudu. »",
              "Alifou le regarda attentivement. Papa dit « **Bismillah** », puis il se lava les mains, la bouche, le nez, le visage, les bras, passa sa main mouillée sur sa tête et les oreilles, puis se lava les pieds.",
              "« On se purifie avant de se tenir devant Allah, expliqua Papa. Comme quand on se lave avant d'aller voir quelqu'un qu'on aime. »",
            ],
          },
          {
            art: "prayer-mat",
            lines: [
              "Alifou voulut essayer. Papa l'aida à faire la wudu, avec de l'eau tiède. Plic, ploc, la, la, la !",
              "Puis ils sortirent un tapis de prière, bleu et doré, avec une jolie mosquée dessinée dessus. Papa en prit aussi un tout petit pour Alifou.",
              "« On se met tous dans la même direction, dit Papa. Vers la Kaaba, la maison d'Allah, à La Mecque. »",
            ],
          },
          {
            art: "kaaba",
            lines: [
              "Papa se tint debout et leva les mains à la hauteur des oreilles. « **Allahu akbar** », dit-il. Allah est le plus grand.",
              "Alifou fit pareil, avec ses petites pattes. « **Allahu akbar !** »",
              "Papa récita doucement des paroles du Coran. Alifou écoutait, et il répétait ce qu'il savait déjà.",
            ],
          },
          {
            art: "bear",
            lines: [
              "Puis Papa s'inclina, le dos bien droit, les mains sur les genoux. Il dit : « **Subhana rabbiyal azim.** » Gloire à mon Seigneur, le Très Grand.",
              "Alifou s'inclina aussi, comme un petit arbre qui plie dans le vent.",
              "Papa se releva, puis posa son front sur le tapis, en prosternation. « **Subhana rabbiyal a'la.** » Gloire à mon Seigneur, le Très Haut.",
            ],
          },
          {
            art: "heart",
            lines: [
              "« C'est le moment où on est le plus proche d'Allah, dit Papa. On peut Lui parler, Lui dire merci, Lui demander ce qu'on veut. »",
              "Alifou posa son petit front sur son tapis, et il parla à Allah dans son cœur : « Merci pour Maman, pour Papa, pour Piou, pour la maison. Aide-moi à être sage. »",
              "Son cœur se sentit tout léger, comme un petit nuage.",
            ],
          },
          {
            art: "hourglass",
            lines: [
              "Après la prière, Alifou demanda : « On prie une seule fois ? »",
              "« Non, dit Papa, on prie cinq fois par jour : Fajr au lever du jour, Dhuhr à midi, Asr dans l'après-midi, Maghrib au coucher du soleil, et Isha le soir. »",
              "« Cinq fois ! Comme les doigts de ma patte ! compta Alifou. »",
              "« Exactement. Et à chaque fois, on retrouve Allah. »",
            ],
          },
          {
            art: "moon",
            lines: [
              "Ce soir-là, Alifou dit tout seul : « Maman, c'est l'heure de la prière de Isha, je prépare mon tapis ! »",
              "Maman fut très émue. Elle l'embrassa : « Allah est content de toi, mon petit lion. »",
              "Alifou comprit que la prière n'est pas une corvée : c'est un rendez-vous d'amour avec Allah, cinq fois par jour. Bonne nuit, Alifou.",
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
              "C'était un vieux mouton tout seul, assis sur une couverture usée, avec un petit chapeau posé devant lui. Il ne vendait rien. Il avait l'air fatigué et affamé.",
              "« Maman, pourquoi ce monsieur est-il assis là ? demanda Alifou. »",
              "« Parce qu'il a besoin d'aide, mon cœur, dit Maman. Il n'a pas assez d'argent pour acheter à manger. »",
            ],
          },
          {
            art: "gift",
            lines: [
              "« Mais nous, nous avons de quoi manger ! dit Alifou. Pourquoi lui n'en a pas ? »",
              "« Allah donne plus à certains, et moins à d'autres, expliqua Maman. Et ceux qui ont reçu plus doivent partager avec ceux qui ont moins. Pour les grands, il y a un don obligatoire chaque année : c'est un des cinq piliers de l'islam. On l'appelle la zakat. »",
              "Alifou répéta, un peu ébloui : « La zakat… »",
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
              "Alifou réfléchit. Dans sa poche, il avait quelques pièces qu'il gardait pour s'acheter une glace. Il les sortit et les regarda.",
              "C'était difficile ! La glace lui faisait tellement envie. Mais il pensa au vieux monsieur tout triste.",
              "Alors il courut vers le mouton, et mit ses pièces dans le petit chapeau. « Tiens, c'est pour toi, dit-il. »",
            ],
          },
          {
            art: "star-smile",
            lines: [
              "Le vieux mouton leva la tête. Son visage s'éclaira tout à coup, comme si le soleil se levait. « Merci, petit lion ! Qu'Allah te bénisse ! »",
              "Alifou sentit son cœur grandir, grandir, grandir, comme un ballon qui se gonfle de bonheur.",
              "« C'est drôle, dit-il à Maman. J'ai moins de pièces, mais je me sens plus riche ! »",
            ],
          },
          {
            art: "orange",
            emoji: "🍞",
            lines: [
              "Maman sourit. « Ce que tu as fait, c'est une sadaqa. Quand on donne avec le cœur, Allah est content, et la joie grandit. »",
              "Puis Maman acheta du pain et des fruits, et Alifou les apporta lui-même au vieux monsieur, avec un grand sourire.",
              "« **Alhamdulillah**, dit le mouton. Allah ne m'a pas oublié aujourd'hui. »",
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
              "Un soir, toute la famille d'Alifou se réunit sur la terrasse. Papa montra le ciel du doigt : « Regardez, mes amis ! »",
              "Tout là-haut, il y avait un petit croissant de lune, fin comme un sourire.",
              "« C'est la nouvelle lune ! dit Papa. Demain commence le mois de Ramadan ! »",
            ],
          },
          {
            art: "lion",
            lines: [
              "« Qu'est-ce que c'est, le Ramadan ? demanda Alifou. »",
              "« C'est un mois très spécial, dit Maman. Pendant ce mois, les grands ne mangent pas et ne boivent pas de l'aube jusqu'au coucher du soleil. C'est le jeûne, un des cinq piliers de l'islam. On le fait pour Allah. »",
              "Alifou ouvrit grand les yeux. « Pas même de l'eau ? »",
            ],
          },
          {
            art: "star",
            lines: [
              "« Pas même de l'eau, confirma Maman. Mais les petits comme toi ne jeûnent pas : c'est pour les grands. Toi, tu peux apprendre la patience, par exemple en attendant ton goûter sans te plaindre. »",
              "« Moi, je peux aider quand même ! dit Alifou. »",
              "Et le lendemain matin, avant l'aube, toute la famille mangea un petit repas tranquille, le souhour, pour avoir de la force pendant la journée.",
            ],
          },
          {
            art: "sheep",
            lines: [
              "Pendant la journée, Papa et Maman allaient travailler sans manger, ni boire. Alifou les regardait avec respect.",
              "Il décida de s'entraîner à sa façon : il essaya d'attendre jusqu'à midi avant de manger son goûter. C'était dur ! Son ventre faisait « gruuu » mais il tint bon.",
              "« Bravo ! lui dit Maman. Tu apprends la patience, et c'est très beau. »",
            ],
          },
          {
            art: "heart",
            lines: [
              "Le jeûne apprend plein de choses. Alifou comprit qu'il y a des gens qui ont faim tous les jours, même quand ce n'est pas le Ramadan.",
              "« Alors je vais donner mon goûter à Piou, dit-il, qui n'a pas toujours à manger. »",
              "Pendant le Ramadan, on est plus gentil, plus patient, plus généreux. On pense aux autres.",
            ],
          },
          {
            art: "banana",
            lines: [
              "Le soir, tout le monde attendit avec impatience, autour de la table. Les plats étaient prêts, l'eau était servie. On entendit l'appel à la prière du coucher du soleil.",
              "« Maintenant ! dit Papa. On rompt le jeûne ! »",
              "Papa prit une datte, et dit : « **Bismillah.** » Il la mangea, puis but une gorgée d'eau. Alifou fit pareil. Qu'elle était bonne, cette datte, après une longue journée !",
            ],
          },
          {
            art: "mosque",
            lines: [
              "Ensuite, toute la famille alla à la mosquée pour prier ensemble. Il y avait beaucoup de monde, des grands, des petits, des mamies, des papas, tous réunis.",
              "On entendait la belle voix de l'imam qui récitait le Coran. Alifou se sentit tout petit et tout heureux, au milieu de tant de lumière.",
              "C'est ce qui rend le Ramadan si joyeux : on se retrouve tous ensemble, et on se rapproche d'Allah.",
            ],
          },
          {
            art: "moon",
            lines: [
              "À la fin du mois, il y eut une nuit très spéciale, qu'on appelle la nuit du Destin, meilleure que mille mois. Beaucoup de gens restaient éveillés pour prier.",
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
        retient: "Les grands vont à La Mecque, une fois dans leur vie, s'ils le peuvent.",
        pages: [
          {
            art: "camel",
            lines: [
              "Un matin, Alifou vit ses voisins faire de grandes valises, et leur dire au revoir. Il y avait beaucoup de monde, et tout le monde pleurait de joie.",
              "« Où partent-ils ? demanda Alifou à Papa. »",
              "« Ils partent à La Mecque, répondit Papa. Ils vont faire le Hajj, le grand pèlerinage. C'est le cinquième pilier de l'islam. »",
            ],
          },
          {
            art: "kaaba",
            lines: [
              "« À La Mecque, il y a la Kaaba, expliqua Papa, la maison construite par les prophètes Ibrahim et Ismaïl pour adorer Allah. Chaque jour, des musulmans du monde entier prient dans sa direction. »",
              "« Mais quand on va à La Mecque, on peut la voir de ses propres yeux. Ceux qui ont assez d'argent et de santé doivent y aller au moins une fois dans leur vie. »",
            ],
          },
          {
            art: "lion",
            lines: [
              "Alifou demanda : « Et on s'habille comment, pour un si grand voyage ? »",
              "« Tous les hommes mettent deux grands tissus blancs, sans couture, répondit Papa. Les femmes portent des vêtements simples. Ainsi, riches et pauvres, rois et paysans, tout le monde est habillé pareil. »",
              "« Devant Allah, on est tous égaux ! »",
            ],
          },
          {
            art: "dua-hands",
            lines: [
              "Papa lui apprit la phrase que les pèlerins répètent tout le long du chemin : « **Labbayk Allahumma labbayk.** »",
              "Cela veut dire : « Me voici, ô Allah, je réponds à ton appel ! »",
              "Alifou répéta, de plus en plus fort : « **Labbayk Allahumma labbayk !** » Il se sentait déjà pèlerin.",
            ],
          },
          {
            art: "mosque",
            lines: [
              "« Arrivés à La Mecque, continua Papa, les pèlerins tournent sept fois autour de la Kaaba, en disant des prières. On appelle cela le tawaf. »",
              "Alifou imagina des milliers de personnes, tournant lentement en cercle, comme une grande rivière de lumière autour de la maison d'Allah.",
            ],
          },
          {
            art: "bottle",
            lines: [
              "« Ensuite, ils marchent entre deux collines, Safa et Marwa, expliqua Papa. Cela rappelle l'histoire de Hajar, la maman du petit Ismaïl. Elle cherchait de l'eau pour son bébé, et elle courait entre les deux collines, en priant. »",
              "« Allah a fait jaillir une source, qu'on appelle Zamzam, juste à côté de l'enfant. Elle coule encore aujourd'hui ! »",
            ],
          },
          {
            art: "star",
            lines: [
              "« Puis il y a la grande journée d'Arafat, continua Papa. Des millions de personnes se tiennent debout dans un grand désert, les mains levées vers le ciel. Tous demandent pardon à Allah, et Allah pardonne. »",
              "Alifou imagina le soleil brûlant, le grand ciel, tous ces gens en blanc qui priaient en silence. Il frissonna.",
            ],
          },
          {
            art: "moon",
            lines: [
              "« Un jour, dit Papa, si Allah le veut, nous irons peut-être ensemble, quand tu seras grand. »",
              "Alifou serra Papa dans ses bras. « Je veux bien, Papa. **Labbayk Allahumma labbayk.** »",
              "Ce soir-là, il rêva d'un grand désert, de la Kaaba noire et dorée, et de milliers de gens en blanc. Bonne nuit, Alifou.",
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
    scene: "river",
        title: "Nouh et le grand bateau",
        cover: undefined,
        emoji: "🚢",
        retient: "Faire confiance à Allah, même quand les autres se moquent.",
        pages: [
          {
            emoji: "🌍",
            lines: [
              "Il y a très, très longtemps, vivait un prophète qui s'appelait Nouh, que la paix soit sur lui. Les gens de son village avaient oublié Allah. Ils adoraient des statues de pierre qui ne pouvaient ni voir, ni entendre, ni aider.",
              "Nouh les aimait beaucoup. Il leur dit : « Mes amis, adorez Allah seul ! Lui seul vous a créés et Lui seul peut vous aider. »",
            ],
          },
          {
            emoji: "😔",
            lines: [
              "Mais presque personne ne l'écoutait. Certains se bouchaient les oreilles. D'autres lui répondaient méchamment. D'autres encore se moquaient de lui.",
              "Nouh ne se fâcha pas. Il était patient. Il parla aux gens le jour, il parla aux gens la nuit, en secret et devant tous, pendant très, très longtemps : le Coran dit pendant presque mille ans !",
              "Et à chaque fois, il disait : « Revenez à Allah. »",
            ],
          },
          {
            emoji: "🔨",
            lines: [
              "Un jour, Allah lui dit : « Nouh, construis un grand bateau. »",
              "Nouh dit « **Bismillah** » et il se mit au travail. Il rassembla du bois, des clous, des cordes. Il construisit, jour après jour, avec ses mains, sans se plaindre.",
              "Un bateau ? Mais il n'y avait pas de mer ! Les gens passaient et riaient : « Regardez Nouh qui construit un bateau en plein désert ! Il est fou ! »",
            ],
          },
          {
            emoji: "🙂",
            lines: [
              "Nouh souriait. Il ne répondait pas méchamment. Il disait simplement : « Un jour, vous comprendrez. Et vous saurez qui avait raison. »",
              "Il continua de construire. Il tapait avec son marteau : toc, toc, toc. Il était sûr qu'Allah savait ce qu'Il faisait.",
              "C'est la confiance en Allah : même quand les autres ne comprennent pas, on continue à faire ce qui est juste.",
            ],
          },
          {
            emoji: "🐾",
            lines: [
              "Quand le bateau fut fini, Allah dit à Nouh : « Fais monter dedans ceux qui croient, et de chaque espèce d'animaux, un couple. »",
              "Alors les animaux arrivèrent deux par deux. Il y avait des éléphants, des lapins, des oiseaux, des chameaux, des petits insectes. Tous montaient tranquillement.",
              "Quelques personnes qui croyaient en Allah montèrent aussi. Mais le fils de Nouh refusa de venir. Il dit qu'il monterait sur une montagne. Nouh était très triste.",
            ],
          },
          {
            emoji: "🌧️",
            lines: [
              "Soudain, le ciel devint noir. La pluie se mit à tomber, tomber, tomber, comme jamais auparavant. Et l'eau jaillit aussi de la terre.",
              "L'eau montait, montait, montait. Elle monta si haut que tout fut recouvert, même les maisons, même les arbres.",
              "Mais le bateau flottait, tout doucement, sur les vagues. Nouh dit : « **Bismillah**, qu'Il le fasse voguer et qu'Il le fasse arriver ! »",
            ],
          },
          {
            emoji: "🌈",
            lines: [
              "Puis, un jour, Allah ordonna : « Ô terre, avale ton eau ! Ô ciel, arrête-toi ! » Et la pluie s'arrêta. L'eau redescendit petit à petit.",
              "Le bateau se posa doucement sur une montagne qu'on appelle Joudi. Tout le monde descendit. Les animaux se dispersèrent sur la terre.",
              "Nouh se prosterna. « **Alhamdulillah**, dit-il. Merci Allah de nous avoir sauvés ! »",
            ],
          },
          {
            emoji: "🌱",
            lines: [
              "Cette histoire nous apprend que la patience et la confiance en Allah sont récompensées. Nouh avait attendu, travaillé, supporté les moqueries, sans jamais se décourager.",
              "Et Allah le sauva, lui et ceux qui croyaient avec lui.",
              "Quand on a un travail difficile à faire, ou quand les autres se moquent de nous parce qu'on fait ce qui est bien, on peut penser à Nouh : « Allah est avec ceux qui patientent. »",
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
              "Il y a très longtemps vivait un homme très intelligent, qui s'appelait Ibrahim, que la paix soit sur lui. Il aimait regarder le ciel et se poser des questions.",
              "Les gens de son pays adoraient des statues, des étoiles ou la lune. Mais Ibrahim se disait : « Les étoiles disparaissent le matin, la lune aussi. Un vrai Dieu ne disparaît jamais. »",
            ],
          },
          {
            emoji: "🔨",
            lines: [
              "« Il n'y a qu'un seul Dieu, celui qui a créé les étoiles et la lune ! » dit Ibrahim à son peuple.",
              "Un jour, quand tout le monde était parti à la fête, Ibrahim alla dans le temple où se trouvaient les statues. Il brisa toutes les petites statues, sauf la plus grande, et il pendit son marteau à son cou.",
              "Quand les gens revinrent, ils furent furieux. « Qui a fait ça à nos dieux ? »",
            ],
          },
          {
            emoji: "🗿",
            lines: [
              "« Demandez à la grande statue, dit Ibrahim, elle a peut-être fait ça ! »",
              "« Mais elle ne peut pas parler ! répondirent-ils. »",
              "« Alors pourquoi l'adorez-vous ? dit Ibrahim. Elle ne peut ni vous entendre, ni vous aider. »",
              "Les gens se turent, mais ils étaient très fâchés. Ils voulurent le punir.",
            ],
          },
          {
            emoji: "🔥",
            lines: [
              "Ils allumèrent un immense feu, si grand qu'on ne pouvait pas s'en approcher. Et ils jetèrent Ibrahim dedans.",
              "Mais Allah dit au feu : « Ô feu, sois fraîcheur et sécurité pour Ibrahim ! »",
              "Et le feu ne le brûla pas du tout. Il en sortit sain et sauf, avec un grand sourire.",
            ],
          },
          {
            emoji: "🧒",
            lines: [
              "Plus tard, Ibrahim eut un fils, qu'il aimait de tout son cœur. Il s'appelait Ismaïl. Il l'emmena avec sa maman Hajar dans une vallée très sèche, où il n'y avait ni eau ni arbres, par ordre d'Allah.",
              "Hajar demanda : « Allah t'a demandé de nous laisser ici ? » — « Oui », dit Ibrahim. — « Alors Il ne nous abandonnera pas », répondit-elle sereinement.",
              "Et en effet, Allah fit jaillir l'eau de Zamzam pour eux.",
            ],
          },
          {
            art: "kaaba",
            lines: [
              "Quand Ismaïl devint un grand garçon, Allah demanda à Ibrahim de construire une maison pour L'adorer. Ibrahim et Ismaïl se mirent au travail.",
              "Pierre après pierre, ils bâtirent la Kaaba. Ismaïl apportait les pierres, Ibrahim les posait. Ils étaient côte à côte, père et fils, travaillant pour Allah.",
            ],
          },
          {
            emoji: "🙏",
            lines: [
              "En construisant, ils faisaient cette prière, que le Coran nous rapporte :",
              "« **Rabbana taqabbal minna, innaka antas-samiul-alim.** »",
              "Cela veut dire : « Notre Seigneur, accepte ceci de notre part, Tu es Celui qui entend et qui sait tout. »",
              "Même quand on travaille bien, on demande à Allah d'accepter ce qu'on fait.",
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
              "Il y a longtemps, dans une grande ville, vivait un prophète qui s'appelait Yunus, que la paix soit sur lui. Allah l'avait envoyé parler aux gens de cette ville, très nombreux, plus de cent mille.",
              "Yunus leur dit : « Adorez Allah, soyez bons les uns avec les autres ! » Mais les gens ne voulaient pas l'écouter.",
            ],
          },
          {
            emoji: "😞",
            lines: [
              "Pendant longtemps, Yunus essaya encore et encore. Mais personne ne changeait. Un jour, il fut très découragé et se dit : « Ils ne m'écoutent pas. Je m'en vais ! »",
              "Il quitta la ville sans attendre que Allah le lui permette. Il fut fâché et partit au loin.",
              "Mais ce n'était pas la meilleure décision : un prophète doit attendre l'ordre d'Allah.",
            ],
          },
          {
            emoji: "⛵",
            lines: [
              "Yunus arriva au bord de la mer et monta sur un bateau chargé de monde. Le bateau avança sur les vagues, bien tranquillement.",
              "Mais soudain, une grande tempête se leva. Le vent hurlait, les vagues étaient immenses, le bateau tanguait. Tout le monde avait peur.",
              "On dit : « Il y a trop de poids, il faut jeter quelqu'un à l'eau ! » On tira au sort, et le sort tomba sur Yunus.",
            ],
          },
          {
            art: "whale",
            lines: [
              "Yunus tomba dans la mer. Et à ce moment-là, une immense baleine arriva et l'avala, tout entier, sans lui faire de mal.",
              "Il se retrouva dans son ventre. Il y faisait tout noir, tout humide. Il y avait la nuit au-dessus de lui, la mer tout autour, et la baleine par-dessus tout.",
              "Il était seul, dans trois obscurités à la fois. Il comprit qu'il aurait dû être plus patient.",
            ],
          },
          {
            emoji: "🙏",
            lines: [
              "Alors Yunus ne pleura pas, et ne cria pas. Il fit la plus belle des choses : il appela Allah dans son cœur.",
              "« **La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin.** »",
              "Cela veut dire : « Il n'y a de dieu que Toi. Gloire à Toi ! J'ai eu tort. » Il le répéta encore et encore, dans le noir profond.",
            ],
          },
          {
            emoji: "🌊",
            lines: [
              "Allah entendit Yunus, même dans le ventre d'une baleine, au fond de la mer, dans les ténèbres.",
              "Alors Allah ordonna à la baleine de le rejeter sur le rivage. Yunus fut déposé sur une plage, très faible, presque malade.",
              "Mais Allah fit pousser au-dessus de lui une plante à larges feuilles, pour lui faire de l'ombre et le protéger du soleil brûlant.",
            ],
          },
          {
            emoji: "🏝️",
            lines: [
              "Quand Yunus fut guéri, Allah l'envoya de nouveau à la même ville. Et cette fois-là, tout le monde l'écouta ! Les gens crurent en Allah, et ils furent sauvés.",
              "Plus de cent mille personnes avaient changé leur cœur.",
              "Yunus comprit qu'Allah est Miséricordieux, et qu'il faut être patient, même quand ça paraît long.",
            ],
          },
          {
            emoji: "⭐",
            lines: [
              "Quand tu as peur, ou que tu es triste, ou que tu as fait une bêtise, tu peux dire comme Yunus : « La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin. »",
              "Allah t'entend, à n'importe quelle heure, dans n'importe quel endroit, même au plus profond du noir.",
              "Il ne laisse jamais ceux qui L'appellent seuls. **Alhamdulillah.**",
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
              "Il y avait une fois un petit garçon qui s'appelait Yusuf, que la paix soit sur lui. Il vivait avec son papa, le prophète Yaqub, et ses onze frères.",
              "Un matin, Yusuf courut voir son père, tout excité : « Papa, j'ai fait un rêve ! Onze étoiles, le soleil et la lune se prosternaient devant moi ! »",
            ],
          },
          {
            art: "heart",
            lines: [
              "Yaqub le regarda tendrement. Il comprit que ce rêve était un signe qu'Allah avait choisi son fils pour quelque chose de grand.",
              "« Mon cher enfant, dit-il, ne raconte pas ce rêve à tes frères. Ils pourraient être jaloux et chercher à te faire du mal. »",
            ],
          },
          {
            emoji: "😠",
            lines: [
              "Mais les frères de Yusuf avaient déjà remarqué que leur papa l'aimait beaucoup. Et ils étaient jaloux. Ils se dirent : « Débarrassons-nous de lui ! »",
              "Un jour, ils l'emmenèrent dans le désert, loin de la maison, et le jetèrent au fond d'un puits profond. Yusuf cria, appela, mais personne ne l'entendit.",
              "Yusuf avait peur, mais il fit confiance à Allah.",
            ],
          },
          {
            emoji: "🐪",
            lines: [
              "Au bout de quelque temps, une caravane de voyageurs vint chercher de l'eau. Un homme descendit son seau dans le puits, et il remonta… un petit garçon !",
              "Ils l'emmenèrent en Égypte. Là-bas, un homme important l'acheta et le fit entrer dans sa maison. Yusuf était traité avec respect.",
              "Yusuf grandit. Il était honnête, travailleur, et très beau. Mais on l'accusa à tort, et on l'enferma en prison.",
            ],
          },
          {
            emoji: "🏰",
            lines: [
              "Dans sa prison, Yusuf resta patient, bienveillant avec les autres prisonniers, et il continua de prier Allah.",
              "Allah lui avait donné un don : il savait expliquer les rêves. Un jour, un prisonnier lui raconta le sien, et Yusuf lui en donna l'explication, qui se réalisa.",
              "Plus tard, le roi d'Égypte fit un rêve qui l'inquiétait : sept vaches grasses mangées par sept vaches maigres.",
            ],
          },
          {
            art: "cow",
            lines: [
              "Personne ne savait l'expliquer. Alors on se souvint de Yusuf, le prisonnier. On le fit venir.",
              "Yusuf dit : « Vous aurez sept années d'abondance, puis sept années de sécheresse. Gardez le blé des années heureuses pour les années difficiles ! »",
              "Le roi fut impressionné. Il lui dit : « Tu seras responsable des réserves du pays. » Et Yusuf, honnête et sage, devint un grand ministre.",
            ],
          },
          {
            art: "corn",
            lines: [
              "Pendant les années de sécheresse, des gens de tous les pays vinrent chercher du blé en Égypte. Parmi eux, il y avait les onze frères de Yusuf, qui ne le reconnurent pas.",
              "Mais Yusuf les reconnut tout de suite. Il aurait pu se venger. Mais il ne le fit pas.",
              "Il leur dit : « Je suis Yusuf, votre frère. N'ayez pas peur. Qu'Allah vous pardonne, Il est le plus miséricordieux des miséricordieux ! »",
            ],
          },
          {
            art: "heart",
            lines: [
              "Les frères pleurèrent de honte, et Yusuf les embrassa. Il fit venir son vieux père Yaqub, qui avait pleuré toute sa vie son fils perdu. Ils se retrouvèrent, après de longues années.",
              "Le rêve de l'enfant s'était réalisé, de la meilleure des manières.",
              "Yusuf nous apprend à être patient, honnête, et à pardonner, même quand on nous a fait beaucoup de mal. **Alhamdulillah.**",
            ],
          },
        ],
      },
      {
        id: "prophete-musa",
    scene: "river",
        title: "Musa et le panier sur le fleuve",
        cover: undefined,
        emoji: "🧺",
        retient: "Allah protège ceux qui Lui font confiance, et Il tient toujours ses promesses.",
        pages: [
          {
            emoji: "🏺",
            lines: [
              "Il y a très longtemps, en Égypte, régnait un roi très dur qu'on appelait Pharaon. Il faisait du mal au peuple, surtout à un peuple appelé les enfants d'Israël.",
              "Un jour, il décida de faire du mal aux petits garçons qui naissaient dans ce peuple. Les mamans avaient très peur.",
            ],
          },
          {
            emoji: "👶",
            lines: [
              "À cette époque, une maman donna naissance à un petit garçon. Elle l'aimait de tout son cœur et voulait le protéger.",
              "Allah lui inspira : « Allaite-le. Et quand tu auras peur pour lui, mets-le dans un panier sur le fleuve. N'aie pas peur, ne sois pas triste, car Nous te le rendrons, et Nous ferons de lui un messager. »",
            ],
          },
          {
            emoji: "🧺",
            lines: [
              "La maman fit confiance à Allah. Elle prépara un petit panier, y coucha son bébé avec tendresse, et le posa doucement sur l'eau du grand fleuve, le Nil.",
              "Elle dit à sa fille, la grande sœur du bébé : « Suis-le de loin, et regarde ce qui se passe. »",
              "Le panier flotta, doucement, doucement, bercé par les vagues. Le bébé dormait.",
            ],
          },
          {
            emoji: "🌊",
            lines: [
              "Le fleuve emporta le panier jusqu'à un grand palais. Les gens de la maison de Pharaon le trouvèrent, et le sortirent de l'eau.",
              "La femme de Pharaon, qui était une femme très bonne, dit : « Ce bébé sera un réconfort pour moi et pour toi. Ne le tuez pas ! Peut-être nous sera-t-il utile. »",
              "Et ils décidèrent de le garder. On l'appela Musa.",
            ],
          },
          {
            emoji: "🍼",
            lines: [
              "Mais le bébé pleurait. Il refusait de téter toutes les nourrices qu'on lui présentait. Il avait faim, mais il ne voulait que sa maman.",
              "Alors sa grande sœur, qui l'avait suivi de loin, dit : « Voulez-vous que je vous indique une famille qui pourrait s'occuper de lui ? »",
              "On accepta. Et elle ramena sa propre maman !",
            ],
          },
          {
            emoji: "🤱",
            lines: [
              "La maman prit son bébé dans ses bras. Quelle joie, quelles larmes, quelle reconnaissance ! Allah avait tenu sa promesse : Il lui avait rendu son enfant.",
              "« **Alhamdulillah** », dit-elle, les yeux brillants. Elle comprit qu'on peut avoir confiance en Allah, même quand la situation paraît impossible.",
              "Musa grandit dans le palais, tout en gardant son cœur près de sa maman et de son peuple.",
            ],
          },
          {
            emoji: "⛰️",
            lines: [
              "Quand Musa devint grand, Allah lui parla près d'une montagne, et lui confia une mission : appeler Pharaon à être juste et à libérer le peuple.",
              "Allah lui donna aussi un bâton, avec un pouvoir extraordinaire, pour montrer que Musa disait la vérité.",
              "Au début, Musa eut un peu peur, et il demanda à Allah de l'aider, et d'envoyer son frère Haroun avec lui. Allah accepta.",
            ],
          },
          {
            emoji: "🌊",
            lines: [
              "Plus tard, Allah dit à Musa de partir de nuit avec son peuple. Pharaon les poursuivit. Devant eux, il y avait la mer, derrière eux l'armée.",
              "« Nous allons être rattrapés ! » dirent les gens. Mais Musa dit : « Non, mon Seigneur est avec moi, Il me guidera. »",
              "Allah lui dit de frapper la mer avec son bâton. Et la mer s'ouvrit en deux, avec un chemin sec au milieu. Ils passèrent tous sains et saufs. **Alhamdulillah.**",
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
        retient: "On dit Bismillah en sortant, et on demande à Allah de nous aider.",
        pages: [
          {
            art: "lion",
            lines: [
              "Le grand matin était arrivé : c'était la rentrée des classes ! Alifou se réveilla tôt, le cœur qui battait fort. Aujourd'hui, il allait à l'école pour la première fois.",
              "« Maman, j'ai un peu peur », avoua-t-il en se frottant les yeux.",
              "« C'est normal, mon cœur, dit Maman. Mais tu verras, ce sera une très belle journée. »",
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
              "Avant de partir, Maman lui dit : « Tu sais, il y a une petite phrase qu'on dit en sortant de la maison. »",
              "« Laquelle ? demanda Alifou. »",
              "« **Bismillah, tawakkaltu 'ala Allah, wa la hawla wa la quwwata illa billah.** Cela veut dire : Au nom d'Allah, je m'en remets à Allah, il n'y a de force et de puissance qu'en Allah. »",
            ],
          },
          {
            art: "lion",
            lines: [
              "Alifou la répéta plusieurs fois, jusqu'à bien la retenir. Il sentit comme un manteau de courage descendre sur ses épaules.",
              "« Quand on dit cela, expliqua Maman, c'est comme si Allah nous prenait par la main. Il nous protège et nous guide partout où nous allons. »",
              "« Je n'ai plus peur », dit Alifou. Et il sortit tout droit sur le chemin, sa petite patte dans celle de Maman.",
            ],
          },
          {
            art: "school-bus",
            lines: [
              "Devant la porte de l'école, un grand bus jaune s'arrêta. Des enfants en descendirent, certains qui riaient, d'autres un peu inquiets.",
              "La maîtresse les accueillit avec un grand sourire. C'était une belle girafe très gentille, avec une voix toute douce.",
              "« Bonjour mes petits ! Je suis ravie de vous voir. Entrez, entrez ! »",
            ],
          },
          {
            art: "chalkboard",
            lines: [
              "Dans la classe, il y avait des petites chaises colorées, des dessins sur les murs, et un grand tableau noir. On y avait écrit, en belles lettres : « Bienvenue ».",
              "Alifou trouva sa place, à côté d'une table près de la fenêtre. Il sortit son cahier et ses crayons.",
              "La maîtresse leur apprit une chanson pour dire bonjour. Tout le monde chantait, et Alifou oublia complètement qu'il avait eu peur.",
            ],
          },
          {
            art: "cupcake",
            lines: [
              "À la récréation, Alifou sortit son goûter. Il n'oublia pas de dire « **Bismillah** » avant de manger, à voix basse.",
              "Un petit voisin, à côté de lui, le regarda. « Qu'est-ce que tu dis ? demanda-t-il. »",
              "« Je dis Bismillah, répondit Alifou. C'est pour remercier Allah avant de manger. » Le petit voisin trouva ça très joli, et il l'imita.",
            ],
          },
          {
            art: "star",
            lines: [
              "À la sortie de l'école, Maman attendait Alifou, les bras ouverts. Il courut vers elle, tout joyeux.",
              "« Maman, j'ai appris une chanson, j'ai dessiné un soleil, et je me suis fait un ami ! »",
              "« **Alhamdulillah**, dit Maman en l'embrassant. Tu vois, tout s'est très bien passé. Allah était avec toi. »",
              "Alifou sourit. Il savait que demain, il serait content d'y retourner.",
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
              "C'était le deuxième jour d'école d'Alifou. Il connaissait déjà un peu les lieux, et il trouvait que la maîtresse était gentille.",
              "Ce matin-là, il remarqua un petit oiseau bleu, assis tout seul dans un coin de la classe. Il avait l'air triste et timide.",
            ],
          },
          {
            art: "bird",
            lines: [
              "Les autres enfants jouaient et riaient, mais le petit oiseau ne bougeait pas. Il serrait son cartable contre lui, et regardait par terre.",
              "Alifou se rappela ce que Papa lui avait dit : « Quand tu vois quelqu'un de seul, va lui parler. Un salam, c'est le début d'une amitié. »",
              "Alors Alifou prit son courage à deux pattes, et s'approcha.",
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
              "À la récréation, ils s'assirent ensemble sur un banc. Alifou sortit sa pomme, rouge et brillante, et dit : « **Bismillah**. »",
              "Puis il la coupa en deux. « Tu en veux la moitié ? »",
              "« Oh oui, merci ! dit Piou. Moi, j'ai oublié mon goûter. »",
              "Alifou sourit. Il découvrit que partager rend la pomme encore plus bonne.",
            ],
          },
          {
            art: "ball",
            lines: [
              "Après le goûter, ils jouèrent au ballon. Piou volait pour attraper le ballon quand il montait haut. Alifou courait pour le rattraper quand il roulait loin.",
              "D'autres enfants s'approchèrent. « On peut jouer aussi ? » demanda un petit lapin blanc.",
              "« Bien sûr ! dit Alifou. Plus on est nombreux, plus on s'amuse ! »",
            ],
          },
          {
            art: "rabbit",
            lines: [
              "C'est ainsi que le petit lapin, qui s'appelait Doudou, devint aussi un ami de la bande. Ils formèrent une équipe de trois, qui riait et courait partout dans la cour.",
              "À chaque fois qu'ils croisaient quelqu'un, ils lui disaient « salam » avec un grand sourire. Et peu à peu, toute la cour s'est mise à dire salam.",
            ],
          },
          {
            art: "doll",
            lines: [
              "Un jour, Piou dit à Alifou : « Tu sais, avant toi, personne ne m'avait parlé le premier jour. J'avais très peur de ne pas avoir d'amis. »",
              "« C'est drôle, dit Alifou. Moi aussi, j'avais peur. Mais regarde : maintenant, on est trois ! »",
              "Piou se blottit contre son épaule. « Merci d'être venu me parler. »",
            ],
          },
          {
            art: "star-smile",
            lines: [
              "Le soir, en rentrant, Alifou raconta tout à Papa : le salam, le partage, le ballon, les nouveaux amis.",
              "« Tu vois, mon fils, dit Papa, un simple salam peut changer une journée. Et un sourire aussi. Le Prophète disait que sourire à son frère est une aumône. »",
              "« **Alhamdulillah** pour les amis ! » dit Alifou, et il s'endormit le cœur léger.",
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
        retient: "On demande à Allah de nous donner plus de science, et on partage ce qu'on sait.",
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
              "Les enfants répétèrent en chœur : « **Rabbi zidni ilma !** »",
              "« Cela veut dire : Seigneur, augmente ma science ! On peut la dire quand on commence à apprendre quelque chose. »",
            ],
          },
          {
            art: "lion",
            lines: [
              "Alifou leva la patte. « Mais pourquoi demander à Allah ? On apprend avec la maîtresse, non ? »",
              "« Très bonne question ! dit la maîtresse. Oui, on apprend avec moi, avec les livres, avec les adultes. Mais c'est Allah qui nous donne l'intelligence, la mémoire, et l'envie d'apprendre. »",
              "« C'est Lui qui ouvre notre cœur à la connaissance ! »",
            ],
          },
          {
            art: "bookshelf",
            lines: [
              "Alifou rentra à la maison avec la phrase dans la tête. Il trouva Papa dans son bureau, entouré de livres. Il y en avait partout : sur les étagères, sur la table, même par terre.",
              "« Papa, tu connais Rabbi zidni ilma ? »",
              "« Bien sûr, dit Papa. Je la dis chaque fois que j'ouvre un livre. »",
            ],
          },
          {
            art: "boy-reading",
            lines: [
              "Papa lui montra comment on tient un livre avec respect, comment on tourne les pages doucement, comment on pose son doigt sous les mots pour mieux lire.",
              "« Chaque page nous apprend quelque chose qu'on ne savait pas, dit-il. C'est comme ouvrir une petite fenêtre sur le monde. »",
              "Alifou prit un livre d'images. Il regarda les animaux, les montagnes, les étoiles, les mers. Il y avait tant à découvrir !",
            ],
          },
          {
            art: "bird",
            lines: [
              "Le lendemain, à l'école, Alifou voulut aider son ami Piou, qui avait du mal avec les lettres.",
              "« Regarde, Piou, ça, c'est un alif. Il est tout droit, comme un petit bâton. Et ça, c'est un ba, avec un petit point en dessous. »",
              "Il lui montra patiemment, une fois, deux fois, dix fois. Piou finit par réussir, et il fit un grand saut de joie !",
            ],
          },
          {
            art: "star",
            lines: [
              "La maîtresse vit la scène, et elle fut très émue. « Alifou, tu as appris à Piou ce que tu savais. Voilà une belle façon de remercier Allah pour ta science : la partager. »",
              "Alifou rougit un peu. « Mais je ne savais pas que c'était si bien, dit-il. »",
              "« Oui, expliqua-t-elle. Celui qui apprend quelque chose à quelqu'un gagne une belle récompense auprès d'Allah. »",
            ],
          },
          {
            art: "moon",
            lines: [
              "Le soir, avant de dormir, Alifou dit dans son lit : « **Rabbi zidni ilma.** Mon Seigneur, donne-moi plus de science. »",
              "Maman, qui était juste à côté, lui sourit : « Tu pourras demander cela tous les jours, mon cœur. Et Allah t'entendra. »",
              "Alifou ferma les yeux. Dans sa tête, des lettres et des étoiles dansaient doucement. Bonne nuit, Alifou.",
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
        retient: "On remercie Allah, on se réjouit ensemble et on pense aux autres.",
        pages: [
          {
            art: "lantern",
            lines: [
              "Les trente jours du Ramadan touchaient à leur fin. Dans la maison d'Alifou, tout le monde était à la fois un peu triste que ce beau mois s'en aille, et très impatient de fêter l'Aïd.",
              "« Demain, c'est peut-être l'Aïd, dit Papa, si on voit la nouvelle lune ce soir. »",
            ],
          },
          {
            art: "moon",
            lines: [
              "Le soir, toute la famille sortit sur la terrasse pour chercher le fin croissant de lune dans le ciel. Alifou plissa les yeux, regarda à gauche, à droite…",
              "« Là ! cria-t-il. Je la vois ! Tout petit, tout fin, comme un sourire ! »",
              "« **Allahu akbar !** » dit Papa, très heureux. « Demain, c'est l'Aïd ! »",
            ],
          },
          {
            art: "gift",
            lines: [
              "Avant la prière de l'Aïd, il y avait une chose importante à faire : donner la zakat al-fitr, un petit don pour que les plus pauvres puissent aussi fêter.",
              "Alifou accompagna Papa pour la remettre à une famille qui en avait besoin. Il vit les enfants sourire.",
              "« Comme ça, dit Papa, tout le monde peut se réjouir ce jour-là. »",
            ],
          },
          {
            art: "boy-wave",
            lines: [
              "Le matin de l'Aïd, Alifou se réveilla tôt. Sur son lit, il y avait ses beaux habits propres et neufs. Il prit une bonne douche, se parfuma, et s'habilla avec soin.",
              "Maman lui avait préparé un petit déjeuner sucré. On mange quelque chose avant la prière de l'Aïd, comme le Prophète le faisait, en général une datte.",
              "Alifou était si excité qu'il n'arrivait pas à rester en place.",
            ],
          },
          {
            art: "mosque",
            lines: [
              "Toute la famille partit à pied à la mosquée, en récitant : « **Allahu akbar, Allahu akbar, la ilaha illallah. Allahu akbar, Allahu akbar, wa lillahil hamd.** »",
              "Dans la rue, on voyait d'autres familles en habits de fête, qui chantaient la même phrase. Chacun se disait : « Aïd moubarak ! »",
              "Alifou se sentait fier de faire partie d'une si grande famille, la famille des musulmans.",
            ],
          },
          {
            art: "prayer-mat",
            lines: [
              "À la mosquée, des centaines de personnes se rangèrent côte à côte, rangée après rangée, pour la prière de l'Aïd. Petits et grands, riches et pauvres, tous au même endroit.",
              "L'imam prononça un petit discours, qui rappelait de remercier Allah et d'aider ceux qui sont dans le besoin.",
              "Alifou écoutait, assis sur le tapis, les yeux brillants.",
            ],
          },
          {
            art: "cupcake",
            lines: [
              "Après la prière, tout le monde s'embrassait et se souhaitait une belle fête. « **Taqabbal Allahu minna wa minkum !** Qu'Allah accepte de nous et de vous ! »",
              "Puis la famille rendit visite aux grands-parents, aux oncles, aux tantes, aux voisins. Il y avait des gâteaux, des dattes, des jus de fruits.",
              "Alifou reçut des cadeaux et des petits billets. Il sourit en pensant à tous les gens heureux autour de lui.",
            ],
          },
          {
            art: "moon",
            lines: [
              "Le soir, Alifou s'endormit épuisé mais heureux. Dans ses rêves, il y avait la lune, les lumières, les sourires de tous ceux qu'il avait vus.",
              "« **Alhamdulillah**, murmura-t-il, quelle belle fête ! »",
              "L'Aïd, c'est le jour où l'on remercie Allah pour le Ramadan, où l'on se retrouve en famille, et où personne n'est oublié. Bonne nuit, Alifou.",
            ],
          },
        ],
      },
      {
        id: "aid-adha",
    scene: "mosque-sunset",
        title: "L'Aïd du mouton",
        cover: "sheep",
        emoji: "🐑",
        retient: "Obéir à Allah avec confiance, et partager avec ceux qui en ont besoin.",
        pages: [
          {
            art: "kaaba",
            lines: [
              "Il y a très longtemps, vivait le prophète Ibrahim, que la paix soit sur lui. Il aimait Allah de tout son cœur. Après avoir longtemps attendu, Allah lui avait donné un fils, Ismaïl, qu'il aimait énormément.",
              "Ismaïl grandit, et devint un garçon obéissant et courageux.",
            ],
          },
          {
            art: "star",
            lines: [
              "Un jour, Ibrahim fit un rêve très spécial. Dans ce rêve, Allah lui demandait de sacrifier son fils. Les rêves des prophètes sont des ordres d'Allah.",
              "Ibrahim fut bouleversé. Mais il aimait Allah plus que tout. Il se dit qu'il fallait obéir, avec confiance en Allah.",
              "Il alla trouver son fils pour lui en parler.",
            ],
          },
          {
            art: "heart",
            lines: [
              "« Mon fils, dit Ibrahim, j'ai vu en rêve que je devais te sacrifier. Qu'en penses-tu ? »",
              "Ismaïl, sans hésiter, répondit : « Père, fais ce qui t'est ordonné. Tu me trouveras, si Allah le veut, parmi les patients. »",
              "Quel enfant courageux ! Il faisait entièrement confiance à Allah et à son père.",
            ],
          },
          {
            art: "mosque",
            lines: [
              "Ils se mirent en route. Mais le diable, qui n'aime pas que les gens obéissent à Allah, essaya de les faire douter. Il leur murmura : « Ne faites pas cela ! »",
              "Mais Ibrahim et Ismaïl ne l'écoutèrent pas du tout. Ils ramassèrent des cailloux et les lancèrent au diable, pour lui montrer qu'ils ne se laissaient pas tromper.",
              "Cela se fait encore aujourd'hui, pendant le pèlerinage, quand les pèlerins lancent des petits cailloux.",
            ],
          },
          {
            art: "dua-hands",
            lines: [
              "Quand ils furent arrivés, tous deux étaient prêts à obéir à Allah jusqu'au bout, le cœur plein de confiance.",
              "Alors Allah appela : « Ô Ibrahim ! Tu as confirmé ton rêve ! Nous récompensons ainsi les bienfaisants. »",
              "Allah n'avait pas voulu qu'Ismaïl soit blessé. Il voulait seulement voir si Ibrahim Lui faisait confiance. C'était une épreuve, et Ibrahim l'a réussie.",
            ],
          },
          {
            art: "sheep",
            lines: [
              "Et Allah envoya un grand mouton pour le remplacer. Ismaïl était sain et sauf, et Ibrahim offrit ce mouton à Allah. Quel soulagement ! Quelle joie ! Père et fils pleurèrent, les yeux brillants.",
              "« **Alhamdulillah** ! dit Ibrahim. Allah est vraiment bon et miséricordieux. »",
              "Depuis, chaque année, les musulmans fêtent cet événement lors de l'Aïd al-Adha.",
            ],
          },
          {
            art: "gift",
            lines: [
              "Aujourd'hui, ceux qui le peuvent offrent un mouton pour l'Aïd. On partage la viande en trois : une part pour la famille, une part pour les amis et les voisins, une part pour les pauvres.",
              "Alifou accompagna Papa pour livrer une grande assiette à chacun. Il frappait aux portes : « Aïd moubarak ! C'est pour vous ! »",
              "Les gens souriaient et le remerciaient. Alifou se sentait comme un petit messager de joie.",
            ],
          },
          {
            art: "moon",
            lines: [
              "Le soir, assis avec sa famille, Alifou dit : « Papa, je crois que j'ai compris. L'Aïd, c'est quand on obéit à Allah et qu'on partage ce qu'on a. »",
              "« C'est exactement ça, mon fils, dit Papa. Ibrahim a fait confiance à Allah, et Allah a pris soin de lui et de son fils. »",
              "« **Alhamdulillah**, murmura Alifou. Aïd moubarak à tout le monde ! » Bonne nuit, Alifou.",
            ],
          },
        ],
      },
    ],
  },
];
