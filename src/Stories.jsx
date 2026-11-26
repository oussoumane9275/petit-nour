import React, { useEffect, useRef, useState } from "react";
import { STORIES } from "./stories.js";
import { audioAvailable, stopSound } from "./sound.js";
import Art from "./Art.jsx";
import { useStore } from "./store.js";

export const NIGHT = {
  bg: "#1B1F45",
  cards: ["#2B3170", "#37408A", "#3F3278", "#2C5075", "#4A3A7A", "#2F4A8F", "#3A3F6E"],
  text: "#FFE9B8",
  accent: "#FFC93C",
};

function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") ? (
      <b key={i} style={{ color: NIGHT.accent }}>
        {part.slice(2, -2)}
      </b>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

function RoundButton({ onClick, label, children, size = 64 }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="pop rounded-full flex items-center justify-center"
      style={{ width: size, height: size, background: NIGHT.accent, boxShadow: "0 4px 0 #0005", fontSize: size * 0.46 }}
    >
      {children}
    </button>
  );
}

function Listen({ src }) {
  const [ok, setOk] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef(null);

  useEffect(() => {
    let alive = true;
    audioAvailable(src).then((v) => alive && setOk(v));
    return () => {
      alive = false;
      audio.current?.pause();
    };
  }, [src]);

  if (!ok) return <div style={{ width: 64 }} />;

  const toggle = () => {
    if (!audio.current) {
      audio.current = new Audio(src);
      audio.current.onended = () => setPlaying(false);
    }
    if (playing) {
      audio.current.pause();
      setPlaying(false);
    } else {
      audio.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  return (
    <RoundButton onClick={toggle} label={playing ? "Pause" : "Écouter l'histoire"}>
      {playing ? "⏸️" : "🔊"}
    </RoundButton>
  );
}

function Reader({ story, onClose }) {
  const [page, setPage] = useState(0);
  const last = story.pages.length - 1;
  const p = story.pages[page];
  const { award } = useStore();
  useEffect(() => {
    if (page === last) award("stories", story.id);
  }, [page]);

  return (
    <div
      className="absolute inset-0 flex flex-col p-5 gap-4"
      style={{ background: NIGHT.bg, color: NIGHT.text, paddingTop: "max(20px, env(safe-area-inset-top))" }}
    >
      <div className="flex items-center justify-between">
        <RoundButton onClick={onClose} label="Retour aux histoires">
          ✖️
        </RoundButton>
        <div className="flex gap-2" aria-label={`Page ${page + 1} sur ${story.pages.length}`}>
          {story.pages.map((_, i) => (
            <span
              key={i}
              className="rounded-full"
              style={{ width: 12, height: 12, background: i === page ? NIGHT.accent : "#ffffff33" }}
            />
          ))}
        </div>
        <Listen src={`audio/histoires/${story.id}.mp3`} />
      </div>

      <div key={`${story.id}-${page}`} className="bounce-in flex-1 flex flex-col items-center justify-center gap-5 text-center overflow-y-auto">
        <Art name={p.art} emoji={p.emoji} size={200} />
        <div className="flex flex-col gap-3 px-1" style={{ fontSize: 24, lineHeight: 1.4, fontWeight: 700 }}>
          {p.lines.map((line, i) => (
            <p key={i} style={{ margin: 0 }}>
              <Rich text={line} />
            </p>
          ))}
        </div>
        {page === last && (
          <div className="rounded-2xl px-4 py-3 text-base font-bold" style={{ background: "#ffffff1a" }}>
            🌟 {story.retient}
          </div>
        )}
      </div>

      <div className="flex justify-between items-center">
        {page > 0 ? (
          <RoundButton onClick={() => setPage(page - 1)} label="Page précédente" size={80}>
            ⬅️
          </RoundButton>
        ) : (
          <div style={{ width: 80 }} />
        )}
        {page < last ? (
          <RoundButton onClick={() => setPage(page + 1)} label="Page suivante" size={80}>
            ➡️
          </RoundButton>
        ) : (
          <RoundButton onClick={onClose} label="Fin, retour aux histoires" size={80}>
            🌙
          </RoundButton>
        )}
      </div>
    </div>
  );
}

export default function Stories({ goHome }) {
  const [open, setOpen] = useState(null);
  const story = STORIES.find((s) => s.id === open);

  return (
    <div className="relative h-full" style={{ background: NIGHT.bg }}>
      <div className="flex flex-col h-full p-4 gap-4" style={{ paddingTop: "max(16px, env(safe-area-inset-top))" }}>
        <div className="flex items-center">
          <RoundButton
            onClick={() => {
              stopSound();
              goHome();
            }}
            label="Retour à l'accueil"
          >
            🏠
          </RoundButton>
        </div>
        <div className="grid grid-cols-2 gap-4 overflow-y-auto pb-6">
          {STORIES.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setOpen(s.id)}
              aria-label={s.title}
              className="pop rounded-[32px] flex flex-col items-center justify-center gap-2 p-3"
              style={{
                background: NIGHT.cards[i % NIGHT.cards.length],
                boxShadow: "0 6px 0 #0005",
                aspectRatio: "1",
                color: NIGHT.text,
              }}
            >
              <Art name={s.cover} emoji={s.emoji} size={110} />
              <span className="text-sm font-black text-center leading-tight">{s.title}</span>
            </button>
          ))}
        </div>
      </div>
      {story && <Reader story={story} onClose={() => setOpen(null)} />}
    </div>
  );
}
