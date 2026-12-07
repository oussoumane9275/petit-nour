import React, { useEffect, useRef, useState } from "react";
import { LETTERS, INVOCATIONS, PALETTE } from "./data.js";
import { playSound, stopSound } from "./sound.js";
import Stories, { NIGHT } from "./Stories.jsx";
import Surahs from "./Surahs.jsx";
import Games from "./Games.jsx";
import Themes from "./Themes.jsx";
import Trace from "./Trace.jsx";
import Alifou from "./Alifou.jsx";
import Moments from "./Moments.jsx";
import Splash from "./Splash.jsx";
import HomeNew from "./HomeNew.jsx";
import LionSprite from "./LionSprite.jsx";
import Rewards from "./Rewards.jsx";
import Parent, { Gate } from "./Parent.jsx";
import Art from "./Art.jsx";
import Glyph from "./Glyph.jsx";
import { Badge, Btn, Page, Ring, Sky, raised, shade } from "./ui.jsx";
import Icon from "./Icons.jsx";
import { sfx } from "./sfx.js";
import { STORIES } from "./stories.js";
import { THEMES } from "./themes.js";
import { SURAHS } from "./surahs.js";
import { STICKERS } from "./stickers.js";
import { StoreCtx, ProfilesCtx, loadProfiles, readUsage, rollAlifou, saveProfiles, setActiveProfile, starsOf, today, unlockedOf, useProfiles, useStore, useStoreState, writeUsage } from "./store.js";
import Picker, { Avatar } from "./Profiles.jsx";

function greeting() {
  const h = new Date().getHours();
  if (h < 5 || h >= 19) return "Bonsoir";
  if (h < 12) return "Bonjour";
  return "Salam";
}

function Card({ onClick, label, color, ink = "#fff", art, progress, index = 0 }) {
  const dark = ink === "#fff";
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="press pop-in relative overflow-hidden rounded-[30px] flex flex-col items-center justify-end gap-1 px-2 pb-3"
      style={{ ...raised(color, 8), color: ink, minHeight: 0, animationDelay: `${0.12 + index * 0.07}s` }}
    >
      {/* décor : grosses bulles translucides et petits éclats */}
      <span aria-hidden className="absolute rounded-full" style={{ width: 130, height: 130, left: -42, top: -48, background: "#ffffff26" }} />
      <span aria-hidden className="absolute rounded-full" style={{ width: 96, height: 96, right: -30, bottom: 30, background: shade(color, -0.12) + "66" }} />

      <div className="relative flex-1 flex items-center justify-center" style={{ paddingTop: 8 }}>
        {/* halo clair derrière le dessin pour qu'il ressorte */}
        <span aria-hidden className="absolute rounded-full" style={{ width: 122, height: 122, background: "radial-gradient(circle, #ffffff66 0%, #ffffff00 68%)" }} />
        <div className="relative">{art}</div>
      </div>
      <span className="relative text-lg font-bold leading-tight text-center" style={{ textShadow: dark ? "0 2px 0 #00000026" : "0 1px 0 #ffffff66" }}>
        {label}
      </span>
      {progress !== undefined && (
        <span className="absolute top-2.5 right-2.5">
          <Ring value={progress.v} size={42} color={dark ? "#fff" : "#5A3A00"} track={dark ? "#ffffff40" : "#5A3A0026"}>
            {Math.round(progress.v * 100)}%
          </Ring>
        </span>
      )}
    </button>
  );
}

function Home({ go, openParent }) {
  const { s } = useStore();
  const { profiles, current, choose } = useProfiles();
  const who = current.name && current.name !== "Mon enfant" ? " " + current.name : "";
  const stars = starsOf(s);
  const [hi, setHi] = useState(0);
  const [laugh, setLaugh] = useState(false);
  const unlocked = unlockedOf(s);

  const left = 4 - s.alifou.done.length;
  const everyStory = [...STORIES, ...THEMES.flatMap((t) => t.items)];
  const storiesTotal = everyStory.length;
  const storiesDone = everyStory.filter((x) => s.stories.includes(x.id)).length;
  const sayHi = () => {
    setHi((n) => n + 1);
    setLaugh(true);
    playSound({ text: "السَّلَامُ عَلَيْكُم" });
    setTimeout(() => go("alifou"), 450);
  };

  return (
    <div className="flex flex-col h-full relative" style={{ background: "linear-gradient(#6FCBF5 0%, #BDEBFF 40%, #8CCF6E 40%)" }}>
      <Sky />

      {/* barre du haut */}
      <div className="relative flex items-center justify-between px-4 gap-2" style={{ paddingTop: "max(14px, env(safe-area-inset-top))" }}>
        {profiles.list.length > 1 ? (
          <button
            onClick={() => choose(null)}
            aria-label={`${current.name}, changer d'enfant`}
            className="press flex items-center gap-2 rounded-full pr-4 min-w-0"
            style={{ ...raised("#ffffff", 5), color: "#3b2a1a", height: 52 }}
          >
            <Avatar name={current.avatar} size={46} />
            <span className="font-bold truncate" style={{ maxWidth: 104 }}>
              {current.name}
            </span>
            <span aria-hidden style={{ fontSize: 11, color: "#8a7a5c" }}>
              ▼
            </span>
          </button>
        ) : (
          <div className="text-[26px] font-bold whitespace-nowrap" style={{ color: "#fff", textShadow: "0 3px 0 #0003" }}>
            Petit Nour
          </div>
        )}
        <div className="flex items-center gap-2.5 shrink-0">
          <Btn pill size={48} color="#FFD45C" ink="#7A5200" onClick={() => go("recompenses")} label={`${stars} étoiles, voir mes autocollants`}>
            <Icon name="star" size={24} color="#F59E00" />
            <span className="text-xl font-bold">{stars}</span>
          </Btn>
          <Btn size={48} color="#ffffff" ink="#9a8a6a" onClick={openParent} label="Espace parent">
            <Icon name="lock" size={22} />
          </Btn>
        </div>
      </div>

      {/* mascotte + bulle */}
      <div className="relative flex items-end gap-2 px-4 shrink-0" style={{ height: 160 }}>
        <button onClick={sayHi} aria-label="Dire salam à Alifou" className={`relative shrink-0 ${hi ? "wiggle" : ""}`} key={`lion${hi}`} style={{ zIndex: 2 }}>
          <span aria-hidden className="absolute rounded-full" style={{ left: 18, right: 14, bottom: 0, height: 16, background: "radial-gradient(ellipse, #00000040, transparent 70%)" }} />
          <LionSprite size={142} fidgets pose={laugh ? "laugh" : "idle"} />
          {left > 0 && (
            <span
              className="absolute -top-1 right-0 rounded-full flex items-center justify-center text-sm font-bold breathe"
              style={{ width: 30, height: 30, background: "#FF5A3C", color: "#fff", boxShadow: "0 3px 0 #b3361b, inset 0 1px 0 #ffffff66" }}
              aria-label={`${left} habitudes à faire avec Alifou`}
            >
              {left}
            </span>
          )}
        </button>
        <div className="relative rounded-3xl px-4 py-3 mb-12 font-bold" style={{ background: "#fff", color: "#3b2a1a", boxShadow: "0 5px 0 #0002, 0 10px 18px #0001", fontSize: 18, lineHeight: 1.25 }}>
          <span className="block truncate" style={{ maxWidth: 190 }}>
            {greeting()}
            {who} !
          </span>
          <span className="block" style={{ color: "#FF5A3C", fontSize: 16 }}>
            {left > 0 ? "Viens jouer avec moi !" : "À demain, inch'Allah !"}
          </span>
          <span aria-hidden style={{ position: "absolute", left: -9, bottom: 14, width: 0, height: 0, borderTop: "9px solid transparent", borderBottom: "9px solid transparent", borderRight: "11px solid #fff" }} />
        </div>
      </div>

      {/* feuille de cartes */}
      <div
        className="relative flex-1 min-h-0 overflow-y-auto grid grid-cols-2 gap-x-4 gap-y-5 px-4 pb-6 pt-7"
        style={{ background: "#FFF6E3", borderRadius: "40px 40px 0 0", boxShadow: "0 -6px 0 #0000000d, 0 -14px 24px #00000014", gridAutoRows: "minmax(170px, 1fr)" }}
      >
        <Card
          index={0}
          onClick={() => go("alphabet")}
          label="Les lettres"
          color="#FF7A5C"
          art={
            <div className="flex gap-1.5" dir="rtl" aria-hidden>
              {["أ", "ب", "ت"].map((l, i) => (
                <span key={l} className="rounded-2xl bg-white flex items-center justify-center" style={{ width: 42, height: 54, boxShadow: "0 4px 0 #c9482c, 0 8px 10px #0002", transform: `rotate(${(i - 1) * 8}deg) translateY(${i === 1 ? -4 : 0}px)` }}>
                  <Glyph ch={l} size={36} color="#E0502F" />
                </span>
              ))}
            </div>
          }
          progress={{ v: s.letters.length / LETTERS.length }}
        />
        <Card index={1} onClick={() => go("moments")} label="Les petits moments" color="#27B89C" art={<Art name="boy-reading" size={104} />} />
        <Card index={2} onClick={() => go("sourates")} label="Les sourates" color="#8D6BEF" art={<Art name="quran" size={104} />} progress={{ v: s.surahs.length / SURAHS.length }} />
        <Card index={3} onClick={() => go("jeux")} label="Les jeux" color="#3D9BFF" art={<Art name="ball" size={104} />} />
        <Card index={4} onClick={() => go("decouvrir")} label="Les histoires" color="#4B52C9" art={<Art name="moon" size={104} />} progress={{ v: storiesDone / storiesTotal }} />
        <Card index={5} onClick={() => go("recompenses")} label="Mes autocollants" color="#FFB82E" ink="#5A3A00" art={<Art name="gift" size={104} />} progress={{ v: unlocked / STICKERS.length }} />
      </div>
    </div>
  );
}

const LFACE = [
  { face: "#ffcf79", edge: "#d68b51", ink: "#582c2e" },
  { face: "#a9ebad", edge: "#57a77c", ink: "#184639" },
  { face: "#b5d8ff", edge: "#6f9ad1", ink: "#213b6d" },
  { face: "#dac1ff", edge: "#a280d3", ink: "#523280" },
];

function LetterCard({ item, index, seen, onOpen }) {
  const c = LFACE[index % 4];
  const found = seen.has(item.id);
  return (
    <button
      onClick={() => onOpen(index)}
      aria-label={item.name}
      className="press relative flex items-center justify-center"
      style={{ background: c.face, color: c.ink, height: "clamp(70px,19vw,108px)", borderRadius: 22, boxShadow: `0 6px 0 ${c.edge}, 0 8px 0 #543c4c0c` }}
    >
      <span aria-hidden className="absolute pointer-events-none" style={{ inset: "3px 4px", border: "2px solid #ffffff72", borderBottomColor: "transparent", borderRadius: 19 }} />
      {found && (
        <span className="absolute top-1 left-1.5 text-xs" aria-label="Déjà découverte">
          ⭐
        </span>
      )}
      <Glyph ch={item.letter} size={52} color={c.ink} />
    </button>
  );
}

function LetterDetail({ index, setIndex, onClose }) {
  const item = LETTERS[index];
  const c = LFACE[index % 4];
  const [tick, setTick] = useState(0);
  const [tracing, setTracing] = useState(false);

  useEffect(() => {
    playSound({ audio: `audio/lettres/${item.id}.mp3`, text: item.name });
  }, [item.id]);

  const prev = () => setIndex((index - 1 + LETTERS.length) % LETTERS.length);
  const next = () => setIndex((index + 1) % LETTERS.length);
  const hear = () => playSound({ audio: `audio/lettres/${item.id}.mp3`, text: item.name });
  const night = (() => {
    try {
      return localStorage.getItem("petit-nour-accueil-jour-nuit") === "nuit";
    } catch {
      return false;
    }
  })();

  return (
    <div className="absolute inset-0 flex flex-col gap-3 p-4 overflow-y-auto" style={{ background: night ? "#1a1e45" : "#fff5da", paddingTop: "max(14px, env(safe-area-inset-top))", zIndex: 20 }}>
      <div className="w-full flex justify-between items-center">
        <Btn
          color="#fffdf6"
          ink="#252d4d"
          size={52}
          onClick={() => {
            stopSound();
            onClose();
          }}
          label="Retour aux lettres"
        >
          <Icon name="back" size={26} width={3.4} />
        </Btn>
        <span className="text-lg font-bold" style={{ color: night ? "#fffaec" : "#252d4d" }}>
          {index + 1} / {LETTERS.length}
        </span>
        <span style={{ width: 52 }} />
      </div>
      {tracing && <Trace item={item} index={index} onClose={() => setTracing(false)} />}

      {/* la lettre-jouet, sur un petit ciel */}
      <div className="relative overflow-hidden shrink-0" style={{ borderRadius: 32, border: "4px solid #fff9", boxShadow: "0 6px 0 #e4d7b4", background: night ? "#393e76" : "#ffd993", minHeight: "clamp(165px,43vw,230px)" }}>
        <button key={item.id} onClick={hear} aria-label={`Écouter la lettre ${item.name}`} className="bounce-in w-full flex items-center justify-center" style={{ minHeight: "clamp(165px,43vw,230px)" }}>
          <span className="grid place-items-center" style={{ width: "clamp(110px,34vw,170px)", height: "clamp(110px,34vw,170px)", background: "#ffca76", border: "4px solid #fff3c3", borderRadius: "24%", boxShadow: "0 9px 0 #bb7257, 0 13px 15px #8c4f4c38", transform: "rotate(-7deg)" }}>
            <Glyph ch={item.letter} size={120} color="#563351" />
          </span>
        </button>
        <span aria-hidden className="absolute" style={{ top: "14%", left: "17%", color: "#fff", fontSize: 28, textShadow: "0 2px #c79a72" }}>✦</span>
        <span aria-hidden className="absolute" style={{ bottom: "18%", right: "14%", color: "#fff", fontSize: 22, textShadow: "0 2px #c79a72" }}>✦</span>
      </div>

      <div className="grid grid-cols-2 gap-3 shrink-0">
        <Btn pill size={60} color="#254fb7" ink="#fff" onClick={hear} label={`Écouter la lettre ${item.name}`}>
          <Icon name="sound" size={26} />
          <span className="text-lg">Écouter</span>
        </Btn>
        <Btn
          pill
          size={60}
          color="#fffdf6"
          ink="#252d4d"
          onClick={() => {
            stopSound();
            setTracing(true);
          }}
          label="Écrire la lettre avec le doigt"
        >
          <Icon name="pencil" size={24} width={3} />
          <span className="text-lg">Tracer</span>
        </Btn>
      </div>

      {/* le mot de la lettre */}
      <button
        onClick={() => {
          playSound({ audio: `audio/mots/${item.id}.mp3`, text: item.word });
          setTick((t) => t + 1);
        }}
        aria-label={`Écouter le mot ${item.fr}`}
        className={`press relative flex items-center gap-3 px-4 py-3 shrink-0 ${tick ? "wiggle" : ""}`}
        key={`w${item.id}${tick}`}
        style={{ background: night ? "#272e5a" : "#fffdf6", borderRadius: 24, boxShadow: `0 5px 0 ${night ? "#090f36" : "#e4d7b4"}`, color: night ? "#fffaec" : "#252d4d" }}
      >
        <Art name={item.art} emoji={item.emoji} size={84} />
        <span className="flex-1 flex flex-col items-center">
          <span className="ar" style={{ fontSize: 38, color: night ? "#ffd86f" : c.ink }}>{item.word}</span>
          <span className="text-sm font-semibold" style={{ opacity: 0.8 }}>{item.fr}</span>
        </span>
        <Icon name="sound" size={26} />
      </button>

      <div className="w-full flex justify-between mt-auto pb-2">
        <Btn size={68} color={c.face} ink={c.ink} onClick={next} label="Lettre suivante">
          <Icon name="back" size={34} width={3.6} />
        </Btn>
        <Btn size={68} color={c.face} ink={c.ink} onClick={prev} label="Lettre précédente">
          <Icon name="next" size={34} width={3.6} />
        </Btn>
      </div>
    </div>
  );
}

function Alphabet({ goHome }) {
  const { s, award } = useStore();
  const seen = new Set(s.letters);
  const [open, setOpen] = useState(null);

  const openLetter = (i) => {
    award("letters", LETTERS[i].id);
    setOpen(i);
  };

  return (
    <div className="relative h-full">
      <Page title="Les lettres" color="#D6452B" onBack={goHome} right={<Badge>⭐ {seen.size}/{LETTERS.length}</Badge>}>
        <div dir="rtl" className="grid grid-cols-4 gap-3 pb-6">
          {LETTERS.map((item, i) => (
            <LetterCard key={item.id} item={item} index={i} seen={seen} onOpen={openLetter} />
          ))}
        </div>
      </Page>
      {open !== null && <LetterDetail index={open} setIndex={openLetter} onClose={() => setOpen(null)} />}
    </div>
  );
}

function Invocations({ goHome }) {
  const [active, setActive] = useState(null);
  return (
    <Page title="Les petits mots" color="#16806E" onBack={goHome}>
      <div className="flex flex-col gap-4 pb-6">
        {INVOCATIONS.map((item, i) => {
          const c = PALETTE[(i + 1) % PALETTE.length];
          return (
            <button
              key={item.id}
              onClick={() => {
                setActive(item.id);
                playSound({ audio: item.audio, text: item.say });
              }}
              aria-label={item.fr}
              className={`pop rounded-[32px] flex items-center gap-4 px-5 py-4 ${active === item.id ? "wiggle" : ""}`}
              style={{ background: c.bg, boxShadow: `0 6px 0 ${c.fg}55` }}
            >
              <Art name={item.art} emoji={item.emoji} size={72} />
              <span className="flex-1 flex flex-col items-end">
                <span className="ar" style={{ fontSize: 40, color: c.fg }}>
                  {item.ar}
                </span>
                <span className="text-sm font-bold" style={{ color: "#8a7a5c" }}>
                  {item.fr}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </Page>
  );
}

function Celebration({ sticker, onClose }) {
  return (
    <button
      onClick={onClose}
      className="absolute inset-0 z-40 flex flex-col items-center justify-center gap-4 text-center"
      style={{ background: "#1B1F45ee", color: "#FFE9B8" }}
      aria-label="Nouvel autocollant, toucher pour continuer"
    >
      <div className="text-3xl font-black bounce-in" style={{ color: "#FFC93C" }}>
        Nouvel autocollant !
      </div>
      <div className="bounce-in">
        <Art name={sticker.art} size={230} />
      </div>
      <div className="text-2xl font-black">{sticker.label}</div>
      <div className="text-sm font-bold opacity-70">Touche pour continuer</div>
    </button>
  );
}

function Rest({ openParent }) {
  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-5 p-8 text-center" style={{ background: NIGHT.bg, color: NIGHT.text }}>
      <Art name="moon" size={170} />
      <div className="text-3xl font-black">C'est l'heure de se reposer</div>
      <div className="text-lg font-bold opacity-80">À demain, inch'Allah !</div>
      <button onClick={openParent} className="pop rounded-full px-6 py-3 font-black" style={{ background: "#ffffff22", color: NIGHT.text }}>
        <span className="inline-flex items-center gap-2"><Icon name="lock" size={20} /> Parent</span>
      </button>
    </div>
  );
}

function Shell() {
  const store = useStore();
  const { s, update } = store;
  const [screen, setScreen] = useState("home");
  const [gate, setGate] = useState(false);
  const [locked, setLocked] = useState(false);
  const [celebrate, setCelebrate] = useState(null);

  // ----- autocollants gagnés -----
  const unlocked = unlockedOf(s);
  useEffect(() => {
    if (unlocked > s.claimed) {
      setCelebrate(STICKERS[unlocked - 1]);
      sfx.star();
      update((p) => ({ ...p, claimed: unlocked }));
    }
  }, [unlocked, s.claimed]);

  // ----- minuteur de jeu -----
  const usage = useRef(readUsage());
  const limitRef = useRef(s.limitMin);
  const pausedRef = useRef(false);
  limitRef.current = s.limitMin;
  pausedRef.current = screen === "parent" || locked;

  const capReached = () => limitRef.current > 0 && usage.current.sec >= limitRef.current * 60 + usage.current.extra;
  useEffect(() => {
    if (capReached()) setLocked(true);
    else setLocked(false);
  }, [s.limitMin]);
  useEffect(() => {
    const id = setInterval(() => {
      if (document.visibilityState !== "visible" || pausedRef.current) return;
      if (usage.current.day !== readUsage().day) usage.current = { day: readUsage().day, sec: 0, extra: 0 };
      usage.current.sec += 1;
      if (usage.current.sec % 10 === 0) writeUsage(usage.current);
      if (capReached()) {
        writeUsage(usage.current);
        stopSound();
        setLocked(true);
      }
    }, 1000);
    return () => {
      clearInterval(id);
      writeUsage(usage.current);
    };
  }, []);

  const addTime = (min) => {
    usage.current.extra += min * 60;
    writeUsage(usage.current);
    setLocked(false);
  };

  useEffect(() => {
    const roll = () => update((p) => (p.alifou.day === today() ? p : { ...p, alifou: rollAlifou(p.alifou) }));
    roll();
    document.addEventListener("visibilitychange", roll);
    return () => document.removeEventListener("visibilitychange", roll);
  }, []);

  const goHome = () => setScreen("home");
  const openParent = () => {
    stopSound();
    setGate(true);
  };

  return (
    <div className="relative h-full w-full mx-auto overflow-hidden" style={{ maxWidth: 560 }}>
      <div key={screen} className="screen-in h-full w-full">
      {screen === "home" && <HomeNew go={setScreen} openParent={openParent} />}
      {screen === "alphabet" && <Alphabet goHome={goHome} />}
      {screen === "invocations" && <Invocations goHome={goHome} />}
      {screen === "moments" && <Moments goHome={goHome} go={setScreen} />}
      {screen === "histoires" && <Stories goHome={goHome} />}
      {screen === "sourates" && <Surahs goHome={goHome} />}
      {screen === "jeux" && <Games goHome={goHome} />}
      {screen === "decouvrir" && <Themes goHome={goHome} />}
      {screen === "alifou" && <Alifou goHome={goHome} />}
      {screen === "recompenses" && <Rewards goHome={goHome} />}
      {screen === "parent" && <Parent onClose={goHome} usage={() => usage.current} addTime={addTime} locked={locked} />}
      </div>
      {locked && screen !== "parent" && <Rest openParent={openParent} />}
      {celebrate && !locked && <Celebration sticker={celebrate} onClose={() => setCelebrate(null)} />}
      {gate && (
        <Gate
          onPass={() => {
            setGate(false);
            setScreen("parent");
          }}
          onCancel={() => setGate(false)}
        />
      )}
    </div>
  );
}

function Inner() {
  const store = useStoreState();
  return (
    <StoreCtx.Provider value={store}>
      <Shell />
    </StoreCtx.Provider>
  );
}

export default function App() {
  const [splash, setSplash] = useState(!window.__petitNourSplash);
  const [profiles, setProfiles] = useState(loadProfiles);
  const [pid, setPid] = useState(() => (profiles.list.length === 1 ? profiles.list[0].id : null));

  const persist = (next) => {
    setProfiles(next);
    saveProfiles(next);
  };
  const choose = (id) => {
    stopSound();
    setPid(id);
  };
  const current = profiles.list.find((p) => p.id === pid) || profiles.list[0];
  const value = { profiles, setProfiles: persist, pid, current, choose };

  const endSplash = () => { window.__petitNourSplash = true; setSplash(false); };
  if (pid === null) {
    return (
      <ProfilesCtx.Provider value={value}>
        <div className="relative h-full w-full mx-auto overflow-hidden" style={{ maxWidth: 560 }}>
          <Picker />
          {splash && <Splash onDone={endSplash} />}
        </div>
      </ProfilesCtx.Provider>
    );
  }
  setActiveProfile(pid);
  return (
    <ProfilesCtx.Provider value={value}>
      <div className="relative h-full w-full mx-auto" style={{ maxWidth: 560 }}>
        <Inner key={pid} />
        {splash && <Splash onDone={endSplash} />}
      </div>
    </ProfilesCtx.Provider>
  );
}
