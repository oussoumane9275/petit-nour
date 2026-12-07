import React, { useRef } from "react";
import "./scene3d.css";

// « Petit théâtre » des rubriques (kit Dot, décor 3D) : arbre, croissant, mosquée, Alifou, Minou, Doudou et Piou.
// Les personnages animés répondent au toucher ; aucune boucle décorative ; réduction des mouvements respectée en CSS.
export const WORLDS = {
  lettres: { sky: "#ffd993", h1: "#abd785", h2: "#65b387", sun: "#ffd481", copy: "Touche une lettre !" },
  moments: { sky: "#83e3d4", h1: "#9ce28f", h2: "#43ad8a", sun: "#f7db81", copy: "Un petit geste avec Alifou." },
  sourates: { sky: "#dbc9ff", h1: "#aab3f3", h2: "#8b8cd4", sun: "#ffd780", copy: "Choisis une sourate." },
  jeux: { sky: "#9bdfff", h1: "#8ad979", h2: "#5fb98b", sun: "#ffca72", copy: "À toi de jouer !" },
  histoires: { sky: "#c9caff", h1: "#b5a5ed", h2: "#898cd3", sun: "#ffe790", copy: "Choisis ton histoire." },
  autocollants: { sky: "#ffe08e", h1: "#d4e899", h2: "#efaa72", sun: "#ffcb88", copy: "Regarde ton album !" },
};
const DURATION = { minou: 1360, doudou: 1050, piou: 3200 };

export default function Scene({ world }) {
  const w = WORLDS[world] || WORLDS.lettres;
  const reduced = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const play = (who) => (e) => {
    const b = e.currentTarget;
    if (reduced() || b.classList.contains("acting")) return;
    b.classList.add("acting");
    setTimeout(() => b.classList.remove("acting"), DURATION[who] + 40);
  };
  return (
    <div className="scene-3d">
      <svg className="sky-paint" aria-hidden="true" viewBox="0 0 520 180" preserveAspectRatio="none">
        <defs>
          <linearGradient id="pn-night" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#181c4c" /><stop offset="1" stopColor="#795b91" /></linearGradient>
          <linearGradient id="pn-lawn" x2="0" y2="1"><stop stopColor="#39596c" /><stop offset="1" stopColor="#172e4d" /></linearGradient>
        </defs>
        <g className="day">
          <rect width="520" height="180" fill={w.sky} />
          <circle cx="169" cy="59" r="32" fill={w.sun} />
          <path d="M32 40c8-11 20-12 30-7 11-14 37-14 45 4 9 0 16 7 17 10H25q0-5 7-7zM365 61q8-10 22-5c8-17 32-19 41 2 10-1 16 4 18 10h-84z" fill="#ffffdd88" />
          <path d="M0 112q66-14 149 9 51 20 106 0 110-35 265 8v51H0z" fill={w.h1} />
          <path d="M0 154q87-26 201 0t165-8q64-23 154 14v20H0z" fill={w.h2} />
        </g>
        <g className="night">
          <rect width="520" height="180" fill="url(#pn-night)" />
          <g fill="#f3e8b3"><path d="M75 26l2 5 5 2-5 2-2 5-2-5-5-2 5-2zm173 22 2 5 5 2-5 2-2 5-2-5-5-2 5-2zm127-23 2 5 5 2-5 2-2 5-2-5-5-2 5-2z" /><circle cx="131" cy="17" r="1.7" /><circle cx="164" cy="43" r="1.5" /><circle cx="305" cy="11" r="1.6" /><circle cx="438" cy="31" r="1.3" /><circle cx="485" cy="12" r="1.8" /></g>
          <path d="M0 111q76-32 160 4t145 0q68-42 215 11v54H0z" fill="#4a587c" />
          <path d="M0 145q88-23 195 7t141-9q79-41 184 9v28H0z" fill="url(#pn-lawn)" />
          <path d="M182 180c49-24 67-28 107-52-12 30-42 39-41 52z" fill="#b5a48739" />
        </g>
      </svg>
      <div className="landmark tree-spot"><img src="home/arbre-3d.webp" alt="" draggable="false" /></div>
      <div className="landmark moon-spot night"><img src="home/croissant-3d.webp" alt="" draggable="false" /></div>
      <div className="landmark mosque-spot night"><img src="home/mosquee-3d.webp" alt="" draggable="false" /></div>
      <div className="animal-spot lion-spot" aria-hidden="true"><img src="art/lion-hd/idle.webp" alt="" draggable="false" /></div>
      <div className="animal-spot minou-spot">
        <button className="scene-action minou" type="button" aria-label="Faire bouger Minou" onClick={play("minou")}>
          <img className="idle" src="art/minou-hd/idle.webp" alt="" draggable="false" />
          <img className="pose" src="art/minou-hd/blink.webp" alt="" draggable="false" />
        </button>
      </div>
      <div className="animal-spot doudou-spot">
        <button className="scene-action doudou" type="button" aria-label="Faire sauter Doudou" onClick={play("doudou")}>
          <img className="idle" src="art/doudou-hd/idle.webp" alt="" draggable="false" />
          <img className="pose" src="art/doudou-hd/jump.webp" alt="" draggable="false" />
        </button>
      </div>
      <div className="flight-zone">
        <button className="scene-action piou" type="button" aria-label="Faire voler Piou" onClick={play("piou")}>
          <img className="wing wing-l" src="home/piou-aile-gauche.webp" alt="" draggable="false" />
          <img className="wing wing-r" src="home/piou-aile-droite.webp" alt="" draggable="false" />
          <img className="bird-core" src="home/piou-corps.webp" alt="" draggable="false" />
        </button>
      </div>
    </div>
  );
}
