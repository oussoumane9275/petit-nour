import React from "react";

// Bandeau « jardin » des rubriques (kit Dot, Le monde d'Alifou) : décor jour / nuit + personnage.
export const WORLDS = {
  lettres: { sky: "#ffd993", h1: "#9ad879", h2: "#65b387", sun: "#ffd481", mascot: "home/lion.png", friend: "home/bird.png", copy: "Touche une lettre !" },
  moments: { sky: "#83e3d4", h1: "#9ce28f", h2: "#43ad8a", sun: "#f7db81", mascot: "home/dates.png", friend: "home/rabbit.png", copy: "Un petit geste avec Alifou." },
  sourates: { sky: "#dbc9ff", h1: "#aab3f3", h2: "#8b8cd4", sun: "#ffd780", mascot: "home/quran.png", friend: "", copy: "Choisis une sourate." },
  jeux: { sky: "#9bdfff", h1: "#8ad979", h2: "#5fb98b", sun: "#ffca72", mascot: "home/ball.png", friend: "home/bird.png", copy: "À toi de jouer !" },
  histoires: { sky: "#c9caff", h1: "#b5a5ed", h2: "#898cd3", sun: "#ffe790", mascot: "home/moon.png", friend: "home/rabbit.png", copy: "Choisis ton histoire." },
  autocollants: { sky: "#ffe08e", h1: "#d4e899", h2: "#efaa72", sun: "#ffcb88", mascot: "home/gift.png", friend: "home/star.png", copy: "Regarde ton album !" },
};

export default function Scene({ world, night }) {
  const w = WORLDS[world] || WORLDS.lettres;
  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <svg viewBox="0 0 520 180" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {!night ? (
          <g>
            <circle cx="358" cy="50" r="36" fill={w.sun} opacity=".77" />
            <path d="M20 49c4-8 10-10 18-8 6-13 25-15 33 0 9-1 16 4 17 10H20zm215-4c3-7 10-8 14-6 5-11 20-12 26 0 8-2 13 3 14 7h-54zm231 20c4-8 10-10 18-8 6-13 25-15 33 0 9-1 16 4 17 10h-68" fill="#fff" opacity=".48" />
            <path d="M0 128Q83 102 172 135T315 132Q383 93 520 135V180H0Z" fill={w.h1} />
            <path d="M0 156q102-32 223 0t159-5q71-23 138 8v22H0Z" fill={w.h2} />
          </g>
        ) : (
          <g>
            <path d="M389 27a28 28 0 1 0 28 37 26 26 0 0 1-28-37" fill="#ffdd86" />
            <path d="M92 45l3 9 9 3-9 3-3 9-3-9-9-3 9-3zm269-14 3 8 8 3-8 3-3 8-3-8-8-3 8-3zm48 66 2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fff3ba" />
            <path d="M0 134Q83 105 170 139t153-12q80-18 197 9v44H0Z" fill="#3c527b" />
            <path d="M0 159q95-34 210-1t167-4q66-20 143 7v19H0Z" fill="#30456b" />
          </g>
        )}
      </svg>
      {w.mascot && <img src={w.mascot} alt="" style={{ position: "absolute", right: "4%", bottom: "3%", width: "35%", height: "83%", objectFit: "contain", filter: "drop-shadow(0 6px 3px #34426648)" }} />}
      {w.friend && <img src={w.friend} alt="" style={{ position: "absolute", right: "33%", bottom: "8%", width: "12%", height: "37%", objectFit: "contain", transform: "rotate(-9deg)" }} />}
    </div>
  );
}
