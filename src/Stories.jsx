import React, { useEffect, useRef, useState } from "react";
import { STORIES } from "./stories.js";
import { audioAvailable, stopSound } from "./sound.js";
import Art from "./Art.jsx";
import { useStore } from "./store.js";
import { Badge, Page } from "./ui.jsx";

const PASTELS = [
  ["#FFE3DA", "#f3b9a8"],
  ["#D6F3EE", "#9ad9ce"],
  ["#FFF0C2", "#e6cf86"],
  ["#DCEBFF", "#a9c9f5"],
  ["#E9E0FA", "#c8b6ef"],
];

export const DAY = {
  bg: "#FFF7E6",
  text: "#3b2a1a",
  accent: "#E2553A",
  btn: "#FFC93C",
  soft: "#00000010",
};

export const NIGHT = {
  bg: "#1B1F45",
  cards: ["#2B3170", "#37408A", "#3F3278", "#2C5075", "#4A3A7A", "#2F4A8F", "#3A3F6E"],
  text: "#FFE9B8",
  accent: "#FFC93C",
  btn: "#FFC93C",
  soft: "#ffffff1a",
};

function Rich({ text, accent }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") ? (
      <b key={i} style={{ color: accent }}>
        {part.slice(2, -2)}
      </b>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

function RoundButton({ onClick, label, children, size = 64, btn = NIGHT.btn }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="pop rounded-full flex items-center justify-center"
      style={{ width: size, height: size, background: btn, boxShadow: "0 4px 0 #0003", fontSize: size * 0.46 }}
    >
      {children}
    </button>
  );
}

function Listen({ src, btn }) {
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
    <RoundButton onClick={toggle} label={playing ? "Pause" : "Écouter l'histoire"} btn={btn}>
      {playing ? "⏸️" : "🔊"}
    </RoundButton>
  );
}

function Reader({ story, onClose, theme }) {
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
      style={{ background: theme.bg, color: theme.text, paddingTop: "max(20px, env(safe-area-inset-top))" }}
    >
      <div className="flex items-center justify-between">
        <RoundButton onClick={onClose} label="Retour aux histoires" btn={theme.btn}>
          ✖️
        </RoundButton>
        <div className="flex gap-2" aria-label={`Page ${page + 1} sur ${story.pages.length}`}>
          {story.pages.map((_, i) => (
            <span
              key={i}
              className="rounded-full"
              style={{ width: 12, height: 12, background: i === page ? theme.accent : theme.soft }}
            />
          ))}
        </div>
        <Listen src={`audio/histoires/${story.id}.mp3`} btn={theme.btn} />
      </div>

      <div key={`${story.id}-${page}`} className="bounce-in flex-1 flex flex-col items-center justify-center gap-5 text-center overflow-y-auto">
        <Art name={p.art} emoji={p.emoji} size={200} />
        <div className="flex flex-col gap-3 px-1" style={{ fontSize: 24, lineHeight: 1.4, fontWeight: 700 }}>
          {p.lines.map((line, i) => (
            <p key={i} style={{ margin: 0 }}>
              <Rich text={line} accent={theme.accent} />
            </p>
          ))}
        </div>
        {page === last && (
          <div className="rounded-2xl px-4 py-3 text-base font-bold" style={{ background: theme.soft }}>
            🌟 {story.retient}
          </div>
        )}
      </div>

      <div className="flex justify-between items-center">
        {page > 0 ? (
          <RoundButton onClick={() => setPage(page - 1)} label="Page précédente" size={80} btn={theme.btn}>
            ⬅️
          </RoundButton>
        ) : (
          <div style={{ width: 80 }} />
        )}
        {page < last ? (
          <RoundButton onClick={() => setPage(page + 1)} label="Page suivante" size={80} btn={theme.btn}>
            ➡️
          </RoundButton>
        ) : (
          <RoundButton onClick={onClose} label="Fin, retour aux histoires" size={80} btn={theme.btn}>
            🌙
          </RoundButton>
        )}
      </div>
    </div>
  );
}

export default function Stories({ goHome, items = STORIES, title = "Les histoires du soir", color = "#2B3170", night = true, intro }) {
  const store = useStore();
  const [open, setOpen] = useState(null);
  const story = items.find((s) => s.id === open);
  const theme = night ? NIGHT : DAY;
  const done = items.filter((s) => store.s.stories.includes(s.id)).length;

  return (
    <div className="relative h-full" style={{ background: theme.bg }}>
      <Page
        title={title}
        color={color}
        bg={theme.bg}
        onBack={goHome}
        right={<Badge>{done}/{items.length}</Badge>}
      >
        {intro && (
          <div className="rounded-2xl px-4 py-3 mb-4 text-sm font-bold text-center" style={{ background: theme.soft, color: theme.text }}>
            {intro}
          </div>
        )}
        <div className="grid grid-cols-2 gap-4 pb-6">
          {items.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setOpen(s.id)}
              aria-label={s.title}
              className="pop relative rounded-[32px] flex flex-col items-center justify-center gap-2 p-3"
              style={{
                background: night ? NIGHT.cards[i % NIGHT.cards.length] : PASTELS[i % PASTELS.length][0],
                boxShadow: night ? "0 6px 0 #0005" : `0 6px 0 ${PASTELS[i % PASTELS.length][1]}`,
                aspectRatio: "1",
                color: theme.text,
              }}
            >
              {store.s.stories.includes(s.id) && (
                <span className="absolute top-3 right-3 text-xl" aria-label="Déjà lue">
                  ⭐
                </span>
              )}
              <Art name={s.cover} emoji={s.emoji} size={110} />
              <span className="text-sm font-black text-center leading-tight">{s.title}</span>
            </button>
          ))}
        </div>
      </Page>
      {story && <Reader story={story} onClose={() => setOpen(null)} theme={theme} />}
    </div>
  );
}
