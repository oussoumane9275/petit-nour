import React, { useEffect, useRef, useState } from "react";
import { LETTERS, INVOCATIONS, PALETTE } from "./data.js";
import { playSound, stopSound } from "./sound.js";
import Stories, { NIGHT } from "./Stories.jsx";
import Surahs from "./Surahs.jsx";
import Games from "./Games.jsx";
import Themes from "./Themes.jsx";
import Trace from "./Trace.jsx";
import Alifou from "./Alifou.jsx";
import Rewards from "./Rewards.jsx";
import Parent, { Gate } from "./Parent.jsx";
import Art from "./Art.jsx";
import Glyph from "./Glyph.jsx";
import { Badge, Page, Ring } from "./ui.jsx";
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

function Card({ onClick, label, bg, shadow, color, art, progress, badge, wide }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className={`pop relative rounded-[30px] flex flex-col items-center justify-end gap-1 px-2 pb-3 ${wide ? "w-full" : ""}`}
      style={{ background: bg, boxShadow: `0 7px 0 ${shadow}`, color, minHeight: 0 }}
    >
      <div className="flex-1 flex items-center justify-center" style={{ marginTop: -4, paddingTop: 6 }}>
        {art}
      </div>
      <span className="text-base font-black leading-tight text-center">{label}</span>
      {progress !== undefined && (
        <span className="absolute top-2 right-2">
          <Ring value={progress.v} size={42} color={color} track={color + "33"}>
            {Math.round(progress.v * 100)}%
          </Ring>
        </span>
      )}
      {badge}
    </button>
  );
}

function Home({ go, openParent }) {
  const { s } = useStore();
  const { profiles, current, choose } = useProfiles();
  const who = current.name && current.name !== "Mon enfant" ? " " + current.name : "";
  const stars = starsOf(s);
  const [hi, setHi] = useState(0);
  const unlocked = unlockedOf(s);

  const left = 4 - s.alifou.done.length;
  const everyStory = [...STORIES, ...THEMES.flatMap((t) => t.items)];
  const storiesTotal = everyStory.length;
  const storiesDone = everyStory.filter((x) => s.stories.includes(x.id)).length;
  const sayHi = () => {
    setHi((n) => n + 1);
    playSound({ text: "السَّلَامُ عَلَيْكُم" });
    setTimeout(() => go("alifou"), 450);
  };

  return (
    <div className="flex flex-col h-full relative" style={{ background: "linear-gradient(#9ADBFF 0%, #D6F1FF 38%, #BFE8A5 38%)" }}>
      {/* ciel */}
      <div className="absolute inset-x-0 top-0 pointer-events-none" style={{ height: 232 }} aria-hidden>
        <div className="cloud" style={{ top: 70, left: "58%", width: 70 }} />
        <div className="cloud" style={{ top: 120, left: "8%", width: 50, opacity: 0.8 }} />
        <svg viewBox="0 0 400 90" preserveAspectRatio="none" className="absolute inset-x-0" style={{ bottom: 0, height: 96 }}>
          <path d="M0 50 Q90 0 200 40 T400 30 V90 H0Z" fill="#9BDB8A" />
          <path d="M0 68 Q120 30 240 62 T400 52 V90 H0Z" fill="#6DBE6B" />
        </svg>
      </div>

      {/* barre du haut */}
      <div className="relative flex items-center justify-between px-4 gap-2" style={{ paddingTop: "max(14px, env(safe-area-inset-top))" }}>
        {profiles.list.length > 1 ? (
          <button
            onClick={() => choose(null)}
            aria-label={`${current.name}, changer d'enfant`}
            className="pop flex items-center gap-2 rounded-full pr-4 min-w-0"
            style={{ background: "#ffffffcc", boxShadow: "0 4px 0 #0002" }}
          >
            <Avatar name={current.avatar} size={44} />
            <span className="font-black truncate" style={{ color: "#3b2a1a", maxWidth: 110 }}>
              {current.name}
            </span>
            <span aria-hidden style={{ fontSize: 12 }}>
              ▼
            </span>
          </button>
        ) : (
          <div className="text-2xl font-black whitespace-nowrap" style={{ color: "#fff", textShadow: "0 2px 0 #0003" }}>
            Petit Nour
          </div>
        )}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => go("recompenses")}
            className="pop flex items-center gap-1 rounded-full px-3 py-2 text-xl font-black whitespace-nowrap"
            style={{ background: "#FFF0C2", color: "#B07F00", boxShadow: "0 4px 0 #0002" }}
            aria-label={`${stars} étoiles, voir mes autocollants`}
          >
            ⭐ {stars}
          </button>
          <button
            onClick={openParent}
            aria-label="Espace parent"
            className="pop rounded-full flex items-center justify-center"
            style={{ width: 44, height: 44, background: "#ffffffcc", fontSize: 20, boxShadow: "0 4px 0 #0002" }}
          >
            🔒
          </button>
        </div>
      </div>

      {/* mascotte + bulle */}
      <div className="relative flex items-end gap-1 px-4 shrink-0" style={{ height: 156 }}>
        <button onClick={sayHi} aria-label="Dire salam à Alifou" className={`pop relative shrink-0 ${hi ? "wiggle" : ""}`} key={`lion${hi}`} style={{ zIndex: 2 }}>
          <Art name="lion" size={140} />
          {left > 0 && (
            <span
              className="absolute -top-1 right-0 rounded-full flex items-center justify-center text-sm font-black pulse"
              style={{ width: 28, height: 28, background: "#E2553A", color: "#fff", boxShadow: "0 3px 0 #0003" }}
              aria-label={`${left} habitudes à faire avec Alifou`}
            >
              {left}
            </span>
          )}
        </button>
        <div
          className="relative rounded-3xl px-4 py-3 mb-12 font-black"
          style={{ background: "#fff", color: "#3b2a1a", boxShadow: "0 5px 0 #0002", fontSize: 18, lineHeight: 1.25 }}
        >
          <span className="block truncate" style={{ maxWidth: 190 }}>
            {greeting()}
            {who} !
          </span>
          <span className="block" style={{ color: "#E2553A", fontSize: 16 }}>
            {left > 0 ? "Viens jouer avec moi !" : "À demain, inch'Allah !"}
          </span>
          <span
            aria-hidden
            style={{ position: "absolute", left: -9, bottom: 14, width: 0, height: 0, borderTop: "9px solid transparent", borderBottom: "9px solid transparent", borderRight: "11px solid #fff" }}
          />
        </div>
      </div>

      {/* feuille de cartes */}
      <div
        className="relative flex-1 min-h-0 overflow-y-auto grid grid-cols-2 gap-x-4 gap-y-5 px-4 pb-6 pt-8"
        style={{ gridAutoRows: "minmax(170px, 1fr)" }}
        style={{ background: "#FFF7E6", borderRadius: "36px 36px 0 0", boxShadow: "0 -5px 0 #0001", gridAutoRows: "minmax(170px, 1fr)" }}
      >
        <Card
          onClick={() => go("alphabet")}
          label="Les lettres"
          bg="#FFE3DA"
          shadow="#f3b9a8"
          color="#D6452B"
          art={
            <div className="flex gap-1.5" dir="rtl" aria-hidden>
              {["أ", "ب", "ت"].map((l, i) => (
                <span
                  key={l}
                  className="rounded-2xl bg-white flex items-center justify-center"
                  style={{ width: 44, height: 56, boxShadow: "0 3px 0 #f3b9a8", transform: `rotate(${(i - 1) * 7}deg)` }}
                >
                  <Glyph ch={l} size={38} color="#D6452B" />
                </span>
              ))}
            </div>
          }
          progress={{ v: s.letters.length / LETTERS.length, t: s.letters.length }}
        />
        <Card onClick={() => go("invocations")} label="Les petits mots" bg="#D6F3EE" shadow="#9ad9ce" color="#16806E" art={<Art name="boy-reading" size={100} />} />
        <Card
          onClick={() => go("sourates")}
          label="Les sourates"
          bg="#E9E0FA"
          shadow="#c8b6ef"
          color="#6238B8"
          art={<Art name="quran" size={100} />}
          progress={{ v: s.surahs.length / SURAHS.length, t: s.surahs.length }}
        />
        <Card onClick={() => go("jeux")} label="Les jeux" bg="#DCEBFF" shadow="#a9c9f5" color="#1F63C4" art={<Art name="ball" size={100} />} />
        <Card
          onClick={() => go("decouvrir")}
          label="Les histoires"
          bg={NIGHT.cards[0]}
          shadow="#1B1F45"
          color={NIGHT.text}
          art={<Art name="moon" size={100} />}
          progress={{ v: storiesDone / storiesTotal, t: storiesDone }}
        />
        <Card
          onClick={() => go("recompenses")}
          label="Mes autocollants"
          bg="#FFF0C2"
          shadow="#e6cf86"
          color="#8F6600"
          art={<Art name="gift" size={100} />}
          progress={{ v: unlocked / STICKERS.length, t: unlocked }}
        />
      </div>
    </div>
  );
}

function LetterCard({ item, index, seen, onOpen }) {
  const c = PALETTE[index % PALETTE.length];
  const found = seen.has(item.id);
  return (
    <button
      onClick={() => onOpen(index)}
      aria-label={item.name}
      className="pop relative aspect-square rounded-3xl flex items-center justify-center"
      style={{ background: c.bg, boxShadow: `0 5px 0 ${c.fg}44` }}
    >
      {found && (
        <span className="absolute top-1 left-1.5 text-xs" aria-label="Déjà découverte">
          ⭐
        </span>
      )}
      <Glyph ch={item.letter} size={52} color={c.fg} />
    </button>
  );
}

function LetterDetail({ index, setIndex, onClose }) {
  const item = LETTERS[index];
  const c = PALETTE[index % PALETTE.length];
  const [tick, setTick] = useState(0);
  const [tracing, setTracing] = useState(false);

  useEffect(() => {
    playSound({ audio: `audio/lettres/${item.id}.mp3`, text: item.name });
  }, [item.id]);

  const prev = () => setIndex((index - 1 + LETTERS.length) % LETTERS.length);
  const next = () => setIndex((index + 1) % LETTERS.length);

  return (
    <div
      className="absolute inset-0 flex flex-col items-center p-5 gap-4"
      style={{ background: c.bg, paddingTop: "max(20px, env(safe-area-inset-top))" }}
    >
      <div className="w-full flex justify-between items-center">
        <button
          onClick={() => {
            stopSound();
            onClose();
          }}
          aria-label="Retour aux lettres"
          className="pop rounded-full flex items-center justify-center"
          style={{ width: 64, height: 64, background: "#fff", boxShadow: "0 4px 0 #0002", fontSize: 28 }}
        >
          ✖️
        </button>
        <button
          onClick={() => {
            stopSound();
            setTracing(true);
          }}
          aria-label="Écrire la lettre avec le doigt"
          className="pop rounded-full flex items-center gap-2 px-5 font-black text-lg"
          style={{ height: 64, background: c.fg, color: "#fff", boxShadow: "0 4px 0 #0003" }}
        >
          ✏️ Écrire
        </button>
        <span className="text-xl font-black" style={{ color: c.fg }}>
          {index + 1} / {LETTERS.length}
        </span>
      </div>
      {tracing && <Trace item={item} index={index} onClose={() => setTracing(false)} />}

      <button
        key={item.id}
        onClick={() => playSound({ audio: `audio/lettres/${item.id}.mp3`, text: item.name })}
        aria-label={`Écouter la lettre ${item.name}`}
        className="pop bounce-in flex-1 w-full rounded-[40px] bg-white flex items-center justify-center"
        style={{ boxShadow: `0 8px 0 ${c.fg}55`, maxHeight: "38%" }}
      >
        <Glyph ch={item.letter} size={170} color={c.fg} />
      </button>

      <button
        onClick={() => {
          playSound({ audio: `audio/mots/${item.id}.mp3`, text: item.word });
          setTick((t) => t + 1);
        }}
        aria-label={`Écouter le mot ${item.fr}`}
        className={`pop flex-1 w-full rounded-[40px] bg-white flex flex-col items-center justify-center gap-1 ${tick ? "wiggle" : ""}`}
        key={`w${item.id}${tick}`}
        style={{ boxShadow: `0 8px 0 ${c.fg}55`, maxHeight: "34%" }}
      >
        <Art name={item.art} emoji={item.emoji} size={150} />
        <span className="ar" style={{ fontSize: 40, color: c.fg }}>
          {item.word}
        </span>
        <span className="text-sm font-bold" style={{ color: "#8a7a5c" }}>
          {item.fr}
        </span>
      </button>

      <div className="w-full flex justify-between">
        <button
          onClick={next}
          aria-label="Lettre suivante"
          className="pop rounded-full flex items-center justify-center"
          style={{ width: 84, height: 84, background: c.fg, color: "#fff", fontSize: 44, boxShadow: "0 5px 0 #0003" }}
        >
          ⬅️
        </button>
        <button
          onClick={prev}
          aria-label="Lettre précédente"
          className="pop rounded-full flex items-center justify-center"
          style={{ width: 84, height: 84, background: c.fg, color: "#fff", fontSize: 44, boxShadow: "0 5px 0 #0003" }}
        >
          ➡️
        </button>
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
        🔒 Parent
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
      {screen === "home" && <Home go={setScreen} openParent={openParent} />}
      {screen === "alphabet" && <Alphabet goHome={goHome} />}
      {screen === "invocations" && <Invocations goHome={goHome} />}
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

  if (pid === null) {
    return (
      <ProfilesCtx.Provider value={value}>
        <div className="h-full w-full mx-auto overflow-hidden" style={{ maxWidth: 560 }}>
          <Picker />
        </div>
      </ProfilesCtx.Provider>
    );
  }
  setActiveProfile(pid);
  return (
    <ProfilesCtx.Provider value={value}>
      <Inner key={pid} />
    </ProfilesCtx.Provider>
  );
}
