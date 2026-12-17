import React, { useState } from "react";
import { STORIES } from "./stories.js";
import { THEMES } from "./themes.js";
import { FICHES_THEMES } from "./fiches-themes.js";

// Fiches « À faire ensemble » (espace parent) : la source, l'explication pour l'enfant, puis une activité à faire hors écran.
// La source est séparée de ce que propose Petit Nour. À faire relire par un imam ou un enseignant avant diffusion.
const FICHES = {
  datte: {
    source: "Dire Bismillah avant de manger : Al-Bukhari 5376. Dire Alhamdulillah après avoir mangé : Muslim 2734a. « Ne méprise aucune bonne action, même accueillir ton frère avec un visage souriant », Muslim 2626.",
    child: "On dit « Au nom d'Allah » avant de manger, « Louange à Allah » après, et on peut partager avec quelqu'un qui a faim. Même un petit geste gentil compte.",
    activity: "Avant le repas, dites Bismillah ensemble. Après, dites Alhamdulillah. Demandez : « Qu'est-ce que tu aimerais partager ? »",
  },
  merci: {
    source: "Alhamdulillah signifie « louange à Allah ». Remercier pour les bienfaits : Coran 14:7 (Allah promet d'augmenter ceux qui sont reconnaissants : ne pas en faire une promesse de cadeaux ou de jouets).",
    child: "Alhamdulillah veut dire « louange à Allah » ; pour les petits, on explique : merci Allah. On peut dire merci pour les choses qu'on aime : l'eau, le soleil, la famille.",
    activity: "Le soir, chacun cite trois choses pour lesquelles il dit Alhamdulillah.",
  },
  salam: {
    source: "Le salut et sa réponse, par une salutation meilleure ou équivalente : Coran 4:86. Le sourire comme aumône : At-Tirmidhi 1956 (hasan gharîb).",
    child: "On dit « Assalamu alaykum » pour saluer, et on répond « Wa alaykum assalam ». Un sourire fait aussi plaisir. Personne n'est obligé de répondre : on reste gentil.",
    activity: "Au prochain rendez-vous (voisin, ami, famille), laissez l'enfant choisir : dire salam ou faire un sourire.",
  },
  jouets: {
    source: "Prendre soin de ce qu'on possède et ranger est un bon comportement ; il n'y a pas de texte précis pour les jouets. Petit Nour l'enseigne comme un geste de soin, pas comme une règle religieuse.",
    child: "On range ses jouets pour en prendre soin, et on peut les partager avec un ami.",
    activity: "Rangez ensemble cinq jouets en chantant. Proposez à l'enfant de choisir un jouet à prêter à un ami.",
  },
  minou: {
    source: "Faire du bien à un animal assoiffé : Al-Bukhari 2363 (l'homme qui a donné de l'eau à un chien ; Allah lui a pardonné). Garder la leçon sur la bonté envers les animaux, sans promettre un pardon automatique.",
    child: "Quand quelqu'un a soif, on peut l'aider. Quand on ne peut pas aider seul, on appelle un adulte.",
    activity: "Remplissez ensemble un bol d'eau pour un animal, ou une plante. Dites : « On prend soin de ce qu'Allah a créé. »",
  },
  "bonne-nuit": {
    source: "Invocation du coucher « Bismika Allahumma amutu wa ahya » (« En Ton nom, ô Allah, je meurs et je vis ») : Al-Bukhari 6324, Coran 39:42. Les trois sourates Al-Ikhlas, Al-Falaq et An-Nas, avec les mains soufflées puis passées sur le corps (tête, visage, avant du corps), trois fois : Al-Bukhari 5017. L'explication pour les petits est une aide, pas une traduction littérale.",
    child: "Avant de dormir, on dit une invocation à Allah. Les dents propres et un câlin font partie du rituel.",
    activity: "Faites le rituel dans le même ordre pendant une semaine : dents, invocation, câlin. Sans pression : si l'enfant ne veut pas, on s'arrête.",
  },
  pardon: {
    source: "Reconnaître son erreur et pardonner : Coran 3:134 et 24:22. L'enfant n'est pas obligé de pardonner tout de suite.",
    child: "Quand on fait une bêtise sans le vouloir, on le dit et on essaie de réparer. Celui qui a de la peine peut dire « j'étais triste, on peut recommencer ».",
    activity: "Rejouez l'histoire avec des cubes : l'un fait tomber la tour, l'autre dit ce qu'il ressent, puis on reconstruit ensemble.",
  },
};

export default function Fiches() {
  const [id, setId] = useState(null);
  const all = { ...FICHES, ...FICHES_THEMES };
  const items = [...STORIES, ...THEMES.flatMap((t) => t.items)].filter((s) => all[s.id]);
  const f = id && all[id];
  const block = (label, text, color) => (
    <div className="rounded-2xl p-3" style={{ background: color + "1f" }}>
      <div className="text-xs font-black uppercase tracking-wide" style={{ color }}>{label}</div>
      <div className="text-sm font-semibold" style={{ color: "#3b2a1a" }}>{text}</div>
    </div>
  );
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {items.map((s) => (
          <button key={s.id} onClick={() => setId(id === s.id ? null : s.id)} className="pop rounded-full px-3 py-2 text-sm font-black" style={{ background: id === s.id ? "#7449C9" : "#E9E0FA", color: id === s.id ? "#fff" : "#6238B8" }}>
            {s.title}
          </button>
        ))}
      </div>
      {f ? (
        <div className="flex flex-col gap-2">
          {block("Source", f.source, "#2F7BE0")}
          {block("Pour l'enfant", f.child, "#1E9C87")}
          {block("À faire ensemble (idée Petit Nour)", f.activity, "#E2553A")}
          <div className="text-xs font-bold" style={{ color: "#8a7a5c" }}>
            Un doute ou une erreur ? Demandez à un imam ou à un enseignant avant de transmettre.
          </div>
        </div>
      ) : (
        <div className="text-sm font-bold" style={{ color: "#8a7a5c" }}>Choisissez une histoire pour voir sa fiche.</div>
      )}
    </div>
  );
}
