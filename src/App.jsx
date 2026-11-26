import React, { useEffect, useState } from "react";
import { LETTERS, INVOCATIONS, PALETTE } from "./data.js";
import { playSound, stopSound } from "./sound.js";
import Stories, { NIGHT } from "./Stories.jsx";

const SEEN_KEY = "petitnour-lettres-v1";

function loadSeen() {
  try {
    return new Set(JSON.parse(localStorage.getItem(SEEN_KEY) || "[]"));
  } catch {
    return new Set();
  }
}

function BackButton({ onClick }) {
  return (
    <button
      onClick={() => {
        stopSound();
        onClick();
      }}
      aria-label="Retour"
      className="pop flex items-center justify-center rounded-full"
      style={{ width: 64, height: 64, background: "#fff", boxShadow: "0 4px 0 #e8d9b8", fontSize: 32 }}
    >
      🏠
    </button>
  );
}

function Home({ seen, go }) {
  return (
    <div className="flex flex-col h-full p-5 gap-5" style={{ paddingTop: "max(20px, env(safe-area-inset-top))" }}>
      <div className="flex items-center justify-between">
        <div className="text-4xl font-black" style={{ color: "#E2553A" }}>
          Petit Nour <span aria-hidden>✨</span>
        </div>
        <div
          className="flex items-center gap-1 rounded-full px-4 py-2 text-2xl font-black"
          style={{ background: "#FFF0C2", color: "#C99100" }}
          aria-label={`${seen.size} lettres découvertes sur ${LETTERS.length}`}
        >
          ⭐ {seen.size}
        </div>
      </div>

      <button
        onClick={() => go("alphabet")}
        className="pop flex-1 rounded-[36px] flex flex-col items-center justify-center gap-2"
        style={{ background: "#FFE3DA", boxShadow: "0 8px 0 #f3b9a8" }}
      >
        <span className="ar" style={{ fontSize: 96, lineHeight: 1, color: "#E2553A" }}>
          أ ب ت
        </span>
        <span className="text-2xl font-black" style={{ color: "#E2553A" }}>
          Les lettres
        </span>
      </button>

      <button
        onClick={() => go("invocations")}
        className="pop flex-1 rounded-[36px] flex flex-col items-center justify-center gap-2"
        style={{ background: "#D6F3EE", boxShadow: "0 8px 0 #9ad9ce" }}
      >
        <span style={{ fontSize: 88, lineHeight: 1 }} aria-hidden>
          🤲
        </span>
        <span className="text-2xl font-black" style={{ color: "#1E9C87" }}>
          Les petits mots
        </span>
      </button>

      <button
        onClick={() => go("histoires")}
        className="pop flex-1 rounded-[36px] flex flex-col items-center justify-center gap-2"
        style={{ background: NIGHT.cards[0], boxShadow: "0 8px 0 #1B1F45" }}
      >
        <span style={{ fontSize: 88, lineHeight: 1 }} aria-hidden>
          🌙
        </span>
        <span className="text-2xl font-black" style={{ color: NIGHT.text }}>
          Les histoires du soir
        </span>
      </button>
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
      <span className="ar" style={{ fontSize: 52, lineHeight: 1, color: found ? c.fg : "#b9a98a" }}>
        {item.letter}
      </span>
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
        <span className="ar" style={{ fontSize: 170, lineHeight: 1, color: c.fg }}>
          {item.letter}
        </span>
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
        <span style={{ fontSize: 96, lineHeight: 1 }} aria-hidden>
          {item.emoji}
        </span>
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

function Alphabet({ seen, markSeen, goHome }) {
  const [open, setOpen] = useState(null);

  const openLetter = (i) => {
    markSeen(LETTERS[i].id);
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
      {open !== null && (
        <LetterDetail
          index={open}
          setIndex={(i) => {
            markSeen(LETTERS[i].id);
            setOpen(i);
          }}
          onClose={() => setOpen(null)}
        />
      )}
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
              <span style={{ fontSize: 64, lineHeight: 1 }} aria-hidden>
                {item.emoji}
              </span>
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

export default function App() {
  const [screen, setScreen] = useState("home");
  const [seen, setSeen] = useState(loadSeen);

  const markSeen = (id) =>
    setSeen((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      try {
        localStorage.setItem(SEEN_KEY, JSON.stringify([...next]));
      } catch {}
      return next;
    });

  return (
    <div className="h-full w-full mx-auto overflow-hidden" style={{ maxWidth: 560 }}>
      {screen === "home" && <Home seen={seen} go={setScreen} />}
      {screen === "alphabet" && <Alphabet seen={seen} markSeen={markSeen} goHome={() => setScreen("home")} />}
      {screen === "invocations" && <Invocations goHome={() => setScreen("home")} />}
      {screen === "histoires" && <Stories goHome={() => setScreen("home")} />}
    </div>
  );
}
