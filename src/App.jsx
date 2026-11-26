import React, { useEffect, useRef, useState } from "react";
import { LETTERS, INVOCATIONS, PALETTE } from "./data.js";
import { playSound, stopSound } from "./sound.js";
import Stories, { NIGHT } from "./Stories.jsx";
import Surahs from "./Surahs.jsx";
import Games from "./Games.jsx";
import Rewards from "./Rewards.jsx";
import Parent, { Gate } from "./Parent.jsx";
import Art from "./Art.jsx";
import Glyph from "./Glyph.jsx";
import { BackButton } from "./ui.jsx";
import { STICKERS } from "./stickers.js";
import { StoreCtx, readUsage, starsOf, unlockedOf, useStore, useStoreState, writeUsage } from "./store.js";

function Tile({ onClick, label, bg, shadow, color, children }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="pop rounded-[32px] flex flex-col items-center justify-center gap-1 p-2"
      style={{ background: bg, boxShadow: `0 7px 0 ${shadow}`, color }}
    >
      {children}
      <span className="text-lg font-black leading-tight text-center">{label}</span>
    </button>
  );
}

function Home({ go, openParent }) {
  const { s } = useStore();
  const stars = starsOf(s);
  return (
    <div className="flex flex-col h-full p-4 gap-4" style={{ paddingTop: "max(16px, env(safe-area-inset-top))" }}>
      <div className="flex items-center justify-between gap-2">
        <div className="text-2xl font-black whitespace-nowrap" style={{ color: "#E2553A" }}>
          Petit Nour <span aria-hidden>✨</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => go("recompenses")}
            className="pop flex items-center gap-1 rounded-full px-3 py-2 text-xl font-black whitespace-nowrap"
            style={{ background: "#FFF0C2", color: "#C99100" }}
            aria-label={`${stars} étoiles, voir mes autocollants`}
          >
            ⭐ {stars}
          </button>
          <button
            onClick={openParent}
            aria-label="Espace parent"
            className="pop rounded-full flex items-center justify-center"
            style={{ width: 44, height: 44, background: "#f1e6cd", fontSize: 20 }}
          >
            🔒
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 grid-rows-3 gap-4 flex-1 min-h-0">
        <Tile onClick={() => go("alphabet")} label="Les lettres" bg="#FFE3DA" shadow="#f3b9a8" color="#E2553A">
          <span className="ar" style={{ fontSize: 56, lineHeight: 1.1 }}>
            أ ب
          </span>
        </Tile>
        <Tile onClick={() => go("invocations")} label="Les petits mots" bg="#D6F3EE" shadow="#9ad9ce" color="#1E9C87">
          <Art name="boy-reading" size={84} />
        </Tile>
        <Tile onClick={() => go("sourates")} label="Les sourates" bg="#E9E0FA" shadow="#c8b6ef" color="#7449C9">
          <Art name="quran" size={84} />
        </Tile>
        <Tile onClick={() => go("jeux")} label="Les jeux" bg="#DCEBFF" shadow="#a9c9f5" color="#2F7BE0">
          <Art name="ball" size={84} />
        </Tile>
        <Tile onClick={() => go("histoires")} label="Les histoires du soir" bg={NIGHT.cards[0]} shadow="#1B1F45" color={NIGHT.text}>
          <Art name="moon" size={84} />
        </Tile>
        <Tile onClick={() => go("recompenses")} label="Mes autocollants" bg="#FFF0C2" shadow="#e6cf86" color="#C99100">
          <Art name="gift" size={84} />
        </Tile>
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
      className="pop aspect-square rounded-3xl flex items-center justify-center"
      style={{
        background: found ? c.bg : "#fff",
        boxShadow: `0 5px 0 ${found ? c.fg + "55" : "#e8d9b8"}`,
        border: found ? "none" : "3px dashed #e8d9b8",
      }}
    >
      <Glyph ch={item.letter} size={52} color={found ? c.fg : "#b9a98a"} />
    </button>
  );
}

function LetterDetail({ index, setIndex, onClose }) {
  const item = LETTERS[index];
  const c = PALETTE[index % PALETTE.length];
  const [tick, setTick] = useState(0);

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
        <span className="text-xl font-black" style={{ color: c.fg }}>
          {index + 1} / {LETTERS.length}
        </span>
      </div>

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
      <div className="flex flex-col h-full p-4 gap-4" style={{ paddingTop: "max(16px, env(safe-area-inset-top))" }}>
        <div className="flex items-center justify-between">
          <BackButton onClick={goHome} />
          <div className="text-xl font-black" style={{ color: "#C99100" }}>
            ⭐ {seen.size} / {LETTERS.length}
          </div>
        </div>
        <div dir="rtl" className="grid grid-cols-4 gap-3 overflow-y-auto pb-6">
          {LETTERS.map((item, i) => (
            <LetterCard key={item.id} item={item} index={i} seen={seen} onOpen={openLetter} />
          ))}
        </div>
      </div>
      {open !== null && <LetterDetail index={open} setIndex={openLetter} onClose={() => setOpen(null)} />}
    </div>
  );
}

function Invocations({ goHome }) {
  const [active, setActive] = useState(null);
  return (
    <div className="flex flex-col h-full p-4 gap-4" style={{ paddingTop: "max(16px, env(safe-area-inset-top))" }}>
      <div className="flex items-center">
        <BackButton onClick={goHome} />
      </div>
      <div className="flex flex-col gap-4 overflow-y-auto pb-6">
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
    </div>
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

  const goHome = () => setScreen("home");
  const openParent = () => {
    stopSound();
    setGate(true);
  };

  return (
    <div className="relative h-full w-full mx-auto overflow-hidden" style={{ maxWidth: 560 }}>
      {screen === "home" && <Home go={setScreen} openParent={openParent} />}
      {screen === "alphabet" && <Alphabet goHome={goHome} />}
      {screen === "invocations" && <Invocations goHome={goHome} />}
      {screen === "histoires" && <Stories goHome={goHome} />}
      {screen === "sourates" && <Surahs goHome={goHome} />}
      {screen === "jeux" && <Games goHome={goHome} />}
      {screen === "recompenses" && <Rewards goHome={goHome} />}
      {screen === "parent" && <Parent onClose={goHome} usage={() => usage.current} addTime={addTime} locked={locked} />}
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

export default function App() {
  const store = useStoreState();
  return (
    <StoreCtx.Provider value={store}>
      <Shell />
    </StoreCtx.Provider>
  );
}
