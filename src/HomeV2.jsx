import React, { useEffect, useRef, useState } from "react";
import "./homev2.css";
import { LETTERS } from "./data.js";
import { STORIES } from "./stories.js";
import { THEMES } from "./themes.js";
import { SURAHS } from "./surahs.js";
import { STICKERS } from "./stickers.js";
import { starsOf, unlockedOf, useProfiles, useStore } from "./store.js";
import { Avatar } from "./Profiles.jsx";

// Accueil V2 « Le Jardin de Petit Nour » : décor jour / soir, six grosses tuiles sans défilement,
// Piou qui traverse en battant des ailes, lumières qui scintillent le soir. Aucun réseau, aucun son automatique.
const MODE_KEY = "petit-nour-accueil-jour-nuit";
const MOTION_KEY = "petit-nour-accueil-animations";
const read = (k) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const write = (k, v) => {
  try {
    localStorage.setItem(k, v);
  } catch {}
};

const ICONS = [
  <path key="0" d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2m0 13a2 2 0 0 1 2-2h6z" />,
  <path key="1" d="M12 20S3 14.5 3 8a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 6.5-9 12-9 12z" />,
  <path key="2" d="M4 13v-2a8 8 0 0 1 16 0v2M4 13h3v7H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2zm16 0h-3v7h3a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2z" />,
  <g key="3"><rect x="3" y="3" width="7" height="7" rx="1" /><circle cx="17.5" cy="6.5" r="3.5" /><path d="M6.5 13 3 20h7zM14 14h7v7h-7z" /></g>,
  <g key="4"><circle cx="12" cy="12" r="9" /><path d="m15.7 8.3-2 5.4-5.4 2 2-5.4z" /></g>,
  <path key="5" d="m12 2 3 6 6.5 1-4.7 4.6 1.1 6.4-5.9-3-5.9 3 1.1-6.4L2.5 9 9 8z" />,
];
const TILES = [
  { view: "alphabet", label: "Les lettres" },
  { view: "moments", label: "Les petits moments" },
  { view: "sourates", label: "Les sourates" },
  { view: "jeux", label: "Les jeux" },
  { view: "decouvrir", label: "Découvrir" },
  { view: "recompenses", label: "Récompenses" },
];

export default function HomeV2({ go, openParent }) {
  const { s } = useStore();
  const { profiles, current, choose } = useProfiles();
  const stars = starsOf(s);
  const left = 4 - s.alifou.done.length;
  const [night, setNight] = useState(() => read(MODE_KEY) === "nuit");
  const [quiet, setQuiet] = useState(() => read(MOTION_KEY) === "off");
  const [reduced, setReduced] = useState(() => (typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)").matches : false));
  useEffect(() => {
    if (typeof matchMedia !== "function") return;
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    const f = () => setReduced(m.matches);
    m.addEventListener?.("change", f);
    return () => m.removeEventListener?.("change", f);
  }, []);
  const motionOn = !quiet && !reduced;
  // Petits passages : un seul personnage à la fois (Alifou court, Doudou saute, Minou trotte) -> jamais de chevauchement.
  const actors = { alifou: useRef(null), doudou: useRef(null), minou: useRef(null) };
  useEffect(() => {
    if (!motionOn) return;
    const anims = new Set();
    const timers = new Set();
    const play = (name) => {
      const n = actors[name].current;
      if (!n || !n.animate || document.hidden) return 0;
      const frames = {
        alifou: (() => {
          const f = [{ offset: 0, transform: "translate(-34cqw,0) rotate(0deg)", opacity: 0 }];
          for (let i = 1; i <= 12; i++) f.push({ offset: i / 13, transform: `translate(${-34 + (i / 13) * 150}cqw,${i % 2 ? "-9%" : "0"}) rotate(${i % 2 ? -3 : 2}deg)`, opacity: 1 });
          f.push({ offset: 1, transform: "translate(116cqw,0) rotate(0deg)", opacity: 1 });
          return f;
        })(),
        doudou: [0, 0.16, 0.3, 0.46, 0.62, 0.78, 1].map((o, i) => ({ offset: o, transform: `translate(60cqw,${[0, -22, 0, -22, 0, -12, 0][i]}%)`, opacity: o === 0 || o === 1 ? 0.01 : 1 })),
        minou: [0, 0.2, 0.4, 0.6, 0.8, 1].map((o, i) => ({ offset: o, transform: `translate(${112 - o * 95}cqw,${i % 2 ? "-5%" : "0"}) rotate(${i % 2 ? -3 : 3}deg)`, opacity: o === 1 ? 0 : 1 })),
      }[name];
      const ms = { alifou: 3600, doudou: 2200, minou: 4600 }[name];
      const a = n.animate(frames, { duration: ms, easing: "linear", fill: "none" });
      anims.add(a);
      a.onfinish = a.oncancel = () => anims.delete(a);
      return ms;
    };
    const order = ["alifou", "doudou", "minou"];
    let i = 0;
    const next = () => {
      const ms = play(order[i % order.length]);
      i++;
      const id = setTimeout(() => {
        timers.delete(id);
        next();
      }, (ms || 1500) + 4200);
      timers.add(id);
    };
    const first = setTimeout(next, 1400);
    timers.add(first);
    return () => {
      timers.forEach(clearTimeout);
      anims.forEach((a) => a.cancel());
    };
  }, [motionOn]);

  const toggleNight = () => {
    const n = !night;
    setNight(n);
    write(MODE_KEY, n ? "nuit" : "jour");
  };
  const toggleMotion = () => {
    const n = !quiet;
    setQuiet(n);
    write(MOTION_KEY, n ? "off" : "on");
  };

  const everyStory = [...STORIES, ...THEMES.flatMap((t) => t.items)];
  const storiesDone = everyStory.filter((x) => s.stories.includes(x.id)).length;
  const progress = {
    alphabet: `${s.letters.length} sur ${LETTERS.length}`,
    sourates: `${s.surahs.length} sur ${SURAHS.length}`,
    decouvrir: `${storiesDone} sur ${everyStory.length}`,
    recompenses: `${unlockedOf(s)} sur ${STICKERS.length}`,
  };
  const many = profiles.list.length > 1;

  return (
    <div className="hv" data-mode={night ? "soir" : "jour"} data-motion={motionOn ? "on" : "off"}>
      <header className="hv-head">
        <div className="hv-brand">
          <img src="brand/icone.webp" alt="" />
          <span>
            <b>Petit</b> Nour
          </span>
        </div>
        <div className="hv-tools">
          {many && (
            <button className="hv-tool hv-profile" type="button" onClick={() => choose(null)} aria-label={`${current.name}, changer d'enfant`}>
              <Avatar name={current.avatar} size={28} />
            </button>
          )}
          <button className="hv-tool hv-stars" type="button" onClick={() => go("recompenses")} aria-label={`${stars} étoiles, voir mes autocollants`}>
            <span aria-hidden="true">★</span>
            <span>{stars}</span>
          </button>
          <button className="hv-tool" type="button" onClick={toggleMotion} disabled={reduced} aria-pressed={quiet || reduced} aria-label={reduced ? "Animations réduites par les réglages de l’appareil" : quiet ? "Reprendre les animations" : "Mettre les animations en pause"}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{quiet || reduced ? <path d="m7 4 13 8-13 8z" /> : <path d="M7 4h3v16H7zm7 0h3v16h-3z" />}</svg>
          </button>
          <button className="hv-tool" type="button" onClick={toggleNight} aria-pressed={night} aria-label={night ? "Passer en mode jour" : "Passer en mode soir"}>
            {night ? "☀" : "☾"}
          </button>
        </div>
      </header>

      <section className="hv-hero" aria-label="Bienvenue dans Petit Nour">
        <img className="hv-bg" src={night ? "home/jardin-nuit.webp" : "home/jardin-jour.webp"} alt="Les enfants et les mascottes de Petit Nour, vus de dos, regardent le jardin" />
        <span className="hv-hello">Bienvenue dans Petit Nour</span>
        {["minou", "doudou", "alifou"].map((k) => (
          <img key={k} ref={actors[k]} className={`hv-actor ${k}`} src={`home/acteurs/${k}.webp`} alt="" aria-hidden="true" draggable="false" />
        ))}
        <svg className="hv-bird" aria-hidden="true" viewBox="0 0 42 29">
          <g stroke="none">
            <path fill="#40a2d8" d="M25 14c6-1 12-4 14-7-1 6-4 11-11 13l-6-2z" />
            <path fill="#277cb6" d="M8 11c5-3 15-3 20 1 4 5 0 10-6 10-8 0-15-5-14-11z" />
            <g className="hv-wings">
              <path fill="#75d9fb" d="M19 15C13 12 9 3 12 1c3 0 9 4 12 13z" />
              <path fill="#4ab7ed" d="M19 14c6-6 11-9 14-8 2 4-5 11-13 12z" />
            </g>
          </g>
        </svg>
        {["a", "b", "c", "d"].map((k) => (
          <i key={k} className={`hv-spark ${k}`} aria-hidden="true" />
        ))}
      </section>

      <section className="hv-menu">
        <div>
          <div className="hv-eyebrow">Jouer · Écouter · Apprendre</div>
          <h1>Que veux-tu faire ?</h1>
        </div>
        <button className="hv-alifou" type="button" onClick={() => go("alifou")} aria-label="Jouer avec Alifou">
          <span>Alifou</span>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="m7 4 13 8-13 8z" /></svg>
          {left > 0 && <b aria-label={`${left} habitudes à faire`}>{left}</b>}
        </button>

      </section>

      <nav className="hv-tiles" aria-label="Rubriques">
        {TILES.map((t, i) => (
          <button key={t.view} className="hv-tile" data-view={t.view} type="button" onClick={() => go(t.view)} aria-label={progress[t.view] ? `${t.label}, ${progress[t.view]}` : t.label}>
            <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[i]}</svg>
            {t.label}
          </button>
        ))}
      </nav>
      <button className="hv-parent" type="button" onClick={openParent}>
        Espace parents
      </button>
    </div>
  );
}
