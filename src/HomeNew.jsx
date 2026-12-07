import React, { useEffect, useRef, useState } from "react";
import "./home.css";
import { LETTERS } from "./data.js";
import { playSound } from "./sound.js";
import { STORIES } from "./stories.js";
import { THEMES } from "./themes.js";
import { SURAHS } from "./surahs.js";
import { STICKERS } from "./stickers.js";
import { starsOf, unlockedOf, useProfiles, useStore } from "./store.js";
import { Avatar } from "./Profiles.jsx";

// Nouvel accueil (kit de Dot) : jardin de jour / nuit des lanternes, poses animées des vrais personnages.
// Aucun son automatique, bouton pause, respect de « réduire les animations », aucun réseau.
const MODE_KEY = "petit-nour-accueil-jour-nuit";
const MOTION_KEY = "petit-nour-accueil-animations";
const pose = (who, name) => `art/${who}-hd/${name}.webp`;
const POSES = {
  lion: ["idle", "run", "jump", "wave", "blink"],
  piou: ["idle", "happy"],
  minou: ["idle", "blink"],
  doudou: ["idle", "jump"],
};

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

const TILES = [
  { view: "alphabet", label: "Les lettres", c: "#fac9b8" },
  { view: "moments", label: "Les petits moments", c: "#bbe6d7", img: "dates.png" },
  { view: "sourates", label: "Les sourates", c: "#dfd2f6", img: "quran.png" },
  { view: "jeux", label: "Les jeux", c: "#bfddff", img: "ball.png" },
  { view: "decouvrir", label: "Les histoires", c: "#d7d9ff", img: "moon.png" },
  { view: "recompenses", label: "Mes autocollants", c: "#ffe4a0", img: "gift.png" },
];

export default function HomeNew({ go, openParent }) {
  const { s } = useStore();
  const { profiles, current, choose } = useProfiles();
  const stars = starsOf(s);
  const left = 4 - s.alifou.done.length;
  const [night, setNight] = useState(() => read(MODE_KEY) === "nuit");
  const [quiet, setQuiet] = useState(() => read(MOTION_KEY) === "off");
  const [portrait, setPortrait] = useState(() => (typeof matchMedia === "function" ? matchMedia("(max-width:680px) and (orientation:portrait)").matches : false));
  const [reduced, setReduced] = useState(() => (typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)").matches : false));
  const [live, setLive] = useState("");
  const el = { lion: useRef(null), lionBtn: useRef(null), piou: useRef(null), minou: useRef(null), doudou: useRef(null) };

  useEffect(() => {
    if (typeof matchMedia !== "function") return;
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    const p = matchMedia("(max-width:680px) and (orientation:portrait)");
    const f = () => setReduced(m.matches);
    const g = () => setPortrait(p.matches);
    m.addEventListener?.("change", f);
    p.addEventListener?.("change", g);
    return () => { m.removeEventListener?.("change", f); p.removeEventListener?.("change", g); };
  }, []);

  const motionOn = !quiet && !reduced;

  // Boucle d'animation : poses réelles + petits mouvements décalés ; tout s'arrête avec la pause.
  const busy = useRef(0);
  const rootRef = useRef(null);
  const replayRef = useRef(null);
  useEffect(() => {
    Object.entries(POSES).forEach(([who, list]) => list.forEach((p) => { const i = new Image(); i.src = pose(who, p); }));
  }, []);
  const setPose = (who, name) => {
    const n = who === "lion" ? el.lion.current : el[who].current;
    if (n) n.src = pose(who, name);
  };
  useEffect(() => {
    const timers = new Set();
    const anims = new Set();
    const idle = () => { setPose("lion", "idle"); setPose("piou", "happy"); setPose("minou", "idle"); setPose("doudou", "idle"); };
    idle();
    busy.current = 0;
    if (!motionOn) return () => {};
    const after = (fn, ms) => {
      const id = setTimeout(() => { timers.delete(id); if (!document.hidden) fn(); }, ms);
      timers.add(id);
    };
    const animate = (node, frames, ms) => {
      if (!node || !node.animate) return;
      const a = node.animate(frames, { duration: ms, easing: "cubic-bezier(.27,.65,.36,1)" });
      anims.add(a);
      a.onfinish = a.oncancel = () => anims.delete(a);
    };
    const repeat = (fn, ms, first) => { const tick = () => { fn(); after(tick, ms); }; after(tick, first); };
    const blink = (who) => {
      if (who === "lion" && performance.now() < busy.current) return;
      setPose(who, "blink");
      after(() => { if (who !== "lion" || performance.now() >= busy.current) setPose(who, "idle"); }, 150);
    };
    const runAlifou = (replay = false) => {
      if (performance.now() < busy.current) return;
      const isNight = rootRef.current?.dataset.theme === "nuit";
      const short = window.innerWidth < 620;
      const travel = replay ? (short ? 78 : 150) : short ? 128 : 269;
      const runMs = replay ? 970 : 1390;
      busy.current = performance.now() + runMs + 850;
      setPose("lion", "run");
      const frames = [{ offset: 0, transform: `translateX(${-travel}px) scale(.93)`, opacity: 0 }];
      for (let i = 1; i <= 8; i++) {
        const left = -travel * (1 - i / 9);
        const lift = i % 2 ? -6 : short ? -2 : 1;
        frames.push({ offset: i / 11, transform: `translate(${left}px,${lift}px) ${i % 2 ? "scale(1.015,1.015)" : "scale(1.026,.978)"}`, opacity: 1 });
      }
      frames.push({ offset: 0.86, transform: `translate(-8px,${isNight ? -21 : -30}px) scale(1.015)` }, { offset: 0.96, transform: "translate(0,0) scale(1.04,.95)" }, { offset: 1, transform: "none" });
      const n = el.lion.current;
      if (n?.animate) { const an = n.animate(frames, { duration: runMs, easing: "linear" }); anims.add(an); an.onfinish = an.oncancel = () => anims.delete(an); }
      after(() => setPose("lion", "jump"), Math.round(runMs * 0.72));
      after(() => setPose("lion", "wave"), runMs - 30);
      after(() => setPose("lion", "idle"), runMs + 730);
    };
    const flyPiou = () => {
      const p = el.piou.current;
      const heroEl = rootRef.current?.querySelector(".hero");
      if (!p || !p.animate || !heroEl || document.hidden) return;
      const hero = heroEl.getBoundingClientRect();
      const bird = p.getBoundingClientRect();
      const from = Math.round(hero.right - bird.left + 12);
      const to = Math.round(hero.left - bird.right - 12);
      const x = (t) => Math.round(from + (to - from) * t);
      const height = window.innerWidth < 620 ? 15 : 31;
      const duration = rootRef.current?.dataset.theme === "nuit" ? 4100 : 3550;
      setPose("piou", "happy");
      const pts = [
        { offset: 0, transform: `translate(${x(0)}px,5px) rotate(-5deg)` },
        { offset: 0.24, transform: `translate(${x(0.24)}px,${-height}px) rotate(-8deg)` },
        { offset: 0.52, transform: `translate(${x(0.52)}px,-3px) rotate(3deg)` },
        { offset: 0.74, transform: `translate(${x(0.74)}px,${-height * 0.7}px) rotate(-4deg)` },
        { offset: 1, transform: `translate(${x(1)}px,2px) rotate(-2deg)` },
      ];
      const an = p.animate(pts, { duration, easing: "linear" });
      anims.add(an);
      an.oncancel = () => anims.delete(an);
      an.onfinish = () => { anims.delete(an); setPose("piou", "idle"); animate(p, [{ opacity: 0, transform: "translateY(-8px)" }, { opacity: 1, transform: "none" }], 340); };
    };
    runAlifou();
    after(flyPiou, 560);
    after(() => {
      setPose("doudou", "jump");
      animate(el.doudou.current, [{ transform: "translateY(0)" }, { transform: "translateY(-18px)" }, { transform: "none" }], 650);
      after(() => setPose("doudou", "idle"), 620);
    }, 710);
    repeat(() => blink("lion"), 5550, 3300);
    repeat(() => blink("minou"), 6750, 2170);
    repeat(flyPiou, 14300, 10600);
    repeat(() => runAlifou(true), 22000, 18500);
    repeat(() => { setPose("doudou", "jump"); after(() => setPose("doudou", "idle"), 470); }, 8700, 5900);
    replayRef.current = () => runAlifou(true);
    const vis = () => { if (document.hidden) { timers.forEach(clearTimeout); timers.clear(); } };
    document.addEventListener("visibilitychange", vis);
    return () => {
      document.removeEventListener("visibilitychange", vis);
      timers.forEach(clearTimeout);
      anims.forEach((a) => a.cancel());
    };
  }, [motionOn]);

  const toggleNight = () => {
    const next = !night;
    setNight(next);
    write(MODE_KEY, next ? "nuit" : "jour");
  };
  const toggleMotion = () => {
    const next = !quiet;
    setQuiet(next);
    write(MOTION_KEY, next ? "off" : "on");
  };
  const tapLion = () => {
    setLive("Salam, Alifou !");
    playSound({ text: "السَّلَامُ عَلَيْكُم" });
    if (motionOn) replayRef.current?.();
  };

  const many = profiles.list.length > 1;
  const everyStory = [...STORIES, ...THEMES.flatMap((t) => t.items)];
  const storiesDone = everyStory.filter((x) => s.stories.includes(x.id)).length;
  const progress = {
    alphabet: `${s.letters.length} sur ${LETTERS.length}`,
    sourates: `${s.surahs.length} sur ${SURAHS.length}`,
    decouvrir: `${storiesDone} sur ${everyStory.length}`,
    recompenses: `${unlockedOf(s)} sur ${STICKERS.length}`,
  };

  return (
    <div ref={rootRef} className="hn" data-theme={night ? "nuit" : "jour"} data-motion={motionOn ? "on" : "off"} style={{ height: "100%", overflowY: "auto" }}>
      <section className="hero" aria-label="Bienvenue dans Petit Nour">
        <img className="scene" src={night ? (portrait ? "home/nuit-mobile-portrait.svg" : "home/nuit.svg") : "home/garden.svg"} alt="" />
        <div className="ambience" aria-hidden="true">
          <svg className="fx-cloud fx-day" viewBox="0 0 96 41"><path d="M1 27c0-11 13-16 25-14C28 4 40 0 49 1c15 1 19 9 23 14 12-1 22 4 23 12 1 9-11 13-23 13H25C10 40 1 36 1 27Z" fill="currentColor" /></svg>
          <svg className="fx-cloud fx-day b" viewBox="0 0 96 41"><path d="M1 27c0-11 13-16 25-14C28 4 40 0 49 1c15 1 19 9 23 14 12-1 22 4 23 12 1 9-11 13-23 13H25C10 40 1 36 1 27Z" fill="currentColor" /></svg>
          {["a", "b", "c"].map((k) => (
            <svg key={k} className={`fx-star fx-night ${k}`} viewBox="0 0 24 24"><path d="m12 0 4 8 8 4-8 4-4 8-4-8-8-4 8-4z" fill="currentColor" /></svg>
          ))}
          <i className="fx-night fx-lamp" />
          <i className="fx-night fx-lamp b" />
          <i className="fx-night fx-meteor a" />
          <i className="fx-night fx-meteor b" />
        </div>

        <div className="top wrap">
          {many ? (
            <button className="pill profile" type="button" onClick={() => choose(null)} aria-label={`${current.name}, changer d'enfant`}>
              <Avatar name={current.avatar} size={31} />
              <span style={{ maxWidth: 96, overflow: "hidden", textOverflow: "ellipsis" }}>{current.name}</span>
            </button>
          ) : (
            <span className="pill profile">
              <Avatar name={current.avatar} size={31} />
              Mon profil
            </span>
          )}
          <div className="tools">
            <button className="pill day-night" type="button" onClick={toggleNight} aria-pressed={night} aria-label={night ? "Passer en mode jour" : "Passer en mode nuit"}>
              <svg className="mode-moon" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M20.7 15.2A9.1 9.1 0 0 1 8.8 3.3 9.3 9.3 0 1 0 20.7 15.2Z" /></svg>
              <svg className="mode-sun" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2" /></svg>
              <span>{night ? "Jour" : "Nuit"}</span>
            </button>
            <button className="pill star" type="button" onClick={() => go("recompenses")} aria-label={`${stars} étoiles, voir mes autocollants`}>
              <img src="home/star.png" alt="" />
              <span>{stars}</span>
            </button>
            <button className="pill" type="button" onClick={openParent} aria-label="Espace parent">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><rect x="5" y="10" width="14" height="11" rx="3" /><path d="M8 10V7a4 4 0 118 0v3" /></svg>
              Parents
            </button>
          </div>
        </div>

        <div className="hero-inner">
          <svg className="pattern" aria-hidden="true" viewBox="0 0 60 60" fill="none" stroke="#54805e" strokeWidth="1.5"><rect x="11" y="11" width="38" height="38" rx="2" /><rect x="11" y="11" width="38" height="38" rx="2" transform="rotate(45 30 30)" /><circle cx="30" cy="30" r="13" /></svg>
          <svg className="pattern right" aria-hidden="true" viewBox="0 0 60 60" fill="none" stroke="#fff9da" strokeWidth="1.6"><rect x="11" y="11" width="38" height="38" rx="2" /><rect x="11" y="11" width="38" height="38" rx="2" transform="rotate(45 30 30)" /><circle cx="30" cy="30" r="13" /></svg>
          <svg className="mosque" aria-hidden="true" viewBox="0 0 150 115"><path d="M37 68q0-20 37-41 37 21 37 41M42 67h64v42H42zM13 44h14v66H13zM10 44l10-17 10 17m90 15h13v51h-13zM117 59l9-15 10 15" fill="#448d79" stroke="#367c71" strokeWidth="2.5" strokeLinejoin="round" /><path d="M69 30V20m-49 10V23m106 23v-7" fill="none" stroke="#367c71" strokeWidth="2.3" strokeLinecap="round" /><path d="M68 14a7 7 0 007-9 7 7 0 11-7 9z" fill="#edb75c" /><path d="M66 110V86q8-11 16 0v24m-31-16v-9q4-6 8 0v9m31 0v-9q4-6 8 0v9" fill="#add99a" /></svg>
          <div className="fellowship">
            <img className="canopy" src="home/canopy.svg" alt="" />
            <img ref={el.piou} className="friend bird" src={pose("piou", "happy")} alt="" />
            <img ref={el.doudou} className="friend rabbit" src={pose("doudou", "idle")} alt="" />
            <img ref={el.minou} className="friend cat" src={pose("minou", "idle")} alt="" />
            <button ref={el.lionBtn} className="friend lion" type="button" aria-label="Dire salam à Alifou" onClick={tapLion}>
              <img ref={el.lion} src={pose("lion", "idle")} alt="" />
            </button>
          </div>
          <div className="welcome">
            <p className="salam">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m12 0 4 8 8 4-8 4-4 8-4-8-8-4 8-4z" /></svg>
              <span lang="ar" dir="rtl">السَّلَامُ عَلَيْكُمْ</span>
            </p>
            <h1>Petit Nour</h1>
            <p className="sub">Mes premiers pas dans l’islam</p>
            <p className="intro-note">Grandis avec Alifou, Piou, Minou et Doudou.</p>
            <div className="hero-actions">
              <button className="primary" type="button" onClick={() => go("alifou")}>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M8 4.7a1 1 0 0 0-1.6.8v13a1 1 0 0 0 1.6.8l10.2-6.5a1 1 0 0 0 0-1.7z" /></svg>
                Jouer avec Alifou
                {left > 0 && <span aria-label={`${left} habitudes à faire`} style={{ background: "#FF5A3C", color: "#fff", borderRadius: 99, minWidth: 24, height: 24, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>{left}</span>}
              </button>
            </div>
          </div>
        </div>

        <button className="pill fx-motion" type="button" onClick={toggleMotion} disabled={reduced} aria-pressed={quiet || reduced} aria-label={reduced ? "Animations réduites par les réglages de l’appareil" : quiet ? "Reprendre les animations" : "Mettre les animations en pause"}>
          <svg className="fx-pause" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24"><path d="M7 4h3v16H7zm7 0h3v16h-3z" /></svg>
          <svg className="fx-play" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24"><path d="m7 4 13 8-13 8z" /></svg>
        </button>
        <span aria-live="polite" style={{ position: "absolute", clipPath: "inset(50%)", whiteSpace: "nowrap", pointerEvents: "none" }}>{live}</span>
      </section>

      <section className="activities" aria-labelledby="titre-activites">
        <div className="wrap activities-inner">
          <h2 id="titre-activites">Que veux-tu découvrir ?</h2>
          <div className="tiles">
            {TILES.map((t) => (
              <button key={t.view} className="tile" data-view={t.view} type="button" onClick={() => go(t.view)} aria-label={progress[t.view] ? `${t.label}, ${progress[t.view]}` : t.label}>
                <span className="thumb" style={{ "--c": t.c }}>
                  {t.img ? (
                    <img src={`home/${t.img}`} alt="" />
                  ) : (
                    <span className="letters" lang="ar" aria-hidden="true"><b>أ</b><b>ب</b><b>ت</b></span>
                  )}
                </span>
                <strong>{t.label}</strong>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
