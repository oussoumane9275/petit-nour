import React, { useEffect, useRef, useState } from "react";
import { STORIES } from "./stories.js";
import { audioAvailable, stopSound } from "./sound.js";
import Art from "./Art.jsx";
import { useStore } from "./store.js";
import { getVoice } from "./voices.js";
import { Badge, Btn, Page, Tile } from "./ui.jsx";
import Icon from "./Icons.jsx";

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

const typo = (t) => t.replace(/« /g, "«\u00A0").replace(/ »/g, "\u00A0»").replace(/ ([!?:;])/g, "\u00A0$1");

function Rich({ text, accent }) {
  return typo(text).split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") ? (
      <b key={i} style={{ color: accent }}>
        {part.slice(2, -2)}
      </b>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

const ROUND_ICON = { "✖️": "close", "⬅️": "back", "➡️": "next", "🌙": "moon", "⏸️": "pause", "🔊": "sound" };

function RoundButton({ onClick, label, children, size = 64, btn = NIGHT.btn }) {
  const name = ROUND_ICON[children];
  return (
    <Btn onClick={onClick} label={label} color={btn} ink="#5A3A00" size={size}>
      {name ? <Icon name={name} size={size * 0.46} width={3.6} /> : children}
    </Btn>
  );
}

const VOICE_KEY = "petitnour-voix";
const VOICE_LABEL = { parent: "Ma voix", femme: "Voix femme", papa: "Voix papa" };

// Écoute : la voix enregistrée par le parent d'abord, puis la voix femme ou papa du pack audio. Le choix est mémorisé.
function Listen({ id, btn, onAvailable }) {
  const [opts, setOpts] = useState([]); // [{k, url}]
  const [pick, setPick] = useState(null);
  const [playing, setPlaying] = useState(false);
  const audio = useRef(null);

  useEffect(() => {
    let alive = true;
    let obj = null;
    setOpts([]);
    setPick(null);
    (async () => {
      const list = [];
      const v = await getVoice(id).catch(() => null);
      if (v && v.blob) {
        obj = URL.createObjectURL(v.blob);
        list.push({ k: "parent", url: obj });
      }
      for (const k of ["femme", "papa"]) {
        const url = `audio/histoires/${id}-${k}.mp3`;
        if (await audioAvailable(url)) list.push({ k, url });
      }
      if (!list.length) {
        const old = `audio/histoires/${id}.mp3`;
        if (await audioAvailable(old)) list.push({ k: "femme", url: old });
      }
      if (!alive) return;
      let saved = null;
      try {
        saved = localStorage.getItem(VOICE_KEY);
      } catch {}
      const first = list.find((o) => o.k === "parent") || list.find((o) => o.k === saved) || list[0];
      setOpts(list);
      setPick(first ? first.k : null);
    })();
    return () => {
      alive = false;
      audio.current?.pause();
      audio.current = null;
      if (obj) URL.revokeObjectURL(obj);
    };
  }, [id]);

  const cur = opts.find((o) => o.k === pick);
  const url = cur ? cur.url : null;

  useEffect(() => {
    onAvailable?.(!!url);
  }, [url]);

  const choose = (k) => {
    audio.current?.pause();
    audio.current = null;
    setPlaying(false);
    setPick(k);
    if (k !== "parent") {
      try {
        localStorage.setItem(VOICE_KEY, k);
      } catch {}
    }
  };

  if (!url) return null;

  const toggle = () => {
    if (!audio.current) {
      audio.current = new Audio(url);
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
    <div className="flex flex-col items-center gap-2">
      <Btn pill size={68} color={btn} ink="#5A3A00" onClick={toggle} label={playing ? "Pause" : "Écouter l'histoire"}>
        <Icon name={playing ? "pause" : "sound"} size={30} width={3.4} />
        <span className="text-xl font-bold">{playing ? "Pause" : "Écouter"}</span>
      </Btn>
      {opts.length > 1 && (
        <div className="flex gap-2" role="group" aria-label="Choisir la voix">
          {opts.map((o) => (
            <button key={o.k} onClick={() => choose(o.k)} aria-pressed={o.k === pick} className="rounded-full px-3 text-sm font-bold" style={{ minHeight: 44, background: o.k === pick ? btn : "#ffffff22", color: o.k === pick ? "#5A3A00" : "inherit", border: "2px solid " + btn }}>
              {VOICE_LABEL[o.k]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Reader({ story, onClose, theme }) {
  const [page, setPage] = useState(0);
  const last = story.pages.length - 1;
  const p = story.pages[page];
  const wordsOnPage = p.lines.join(" ").split(" ").filter(Boolean).length;
  const { award } = useStore();
  const [showText, setShowText] = useState(true);
  const onAvailable = (ok) => setShowText(!ok);
  useEffect(() => {
    if (page === last) award("stories", story.id);
  }, [page]);

  return (
    <div
      className="absolute inset-0 flex flex-col p-5 gap-4"
      style={{ background: theme.bg, color: theme.text, paddingTop: "max(20px, env(safe-area-inset-top))" }}
    >
      {story.scene && (
        <>
          <div aria-hidden className="absolute inset-0" style={{ backgroundImage: `url(art/scenes/${story.scene}.jpg)`, backgroundSize: "cover", backgroundPosition: "center bottom" }} />
          <div aria-hidden className="absolute inset-0" style={{ background: `linear-gradient(${theme.bg}00 0%, ${theme.bg}66 28%, ${theme.bg}ee 52%, ${theme.bg} 100%)` }} />
        </>
      )}
      {theme === NIGHT && (
        <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
          {[[12, 14, 6], [78, 10, 8], [90, 34, 5], [8, 46, 5], [66, 22, 4], [30, 6, 4], [52, 60, 3], [92, 72, 5], [6, 80, 4]].map(([x, y, sz], i) => (
            <span key={i} className="absolute twinkle" style={{ left: x + "%", top: y + "%", width: sz, height: sz, borderRadius: "50%", background: "#FFE9B8", animationDelay: i * 0.37 + "s" }} />
          ))}
        </div>
      )}
      <div className="relative flex items-center justify-between">
        <RoundButton onClick={onClose} label="Retour aux histoires" btn={theme.btn}>
          ✖️
        </RoundButton>
        <div className="flex gap-2 rounded-full px-3 py-2" style={{ background: story.scene ? "#0000004d" : "transparent" }} aria-label={`Page ${page + 1} sur ${story.pages.length}`}>
          {story.pages.map((_, i) => (
            <span
              key={i}
              className="rounded-full"
              style={{ width: 12, height: 12, background: i === page ? theme.accent : theme.soft }}
            />
          ))}
        </div>
        <span style={{ width: 64 }} />
      </div>

      <div key={`${story.id}-${page}`} className="bounce-in relative flex-1 flex flex-col items-center text-center overflow-y-auto"><div className="m-auto flex flex-col items-center gap-5 py-2">
        <div className="relative flex items-center justify-center" style={{ width: wordsOnPage > 55 ? 150 : 230, height: wordsOnPage > 55 ? 150 : 230 }}>
          <span aria-hidden className="absolute rounded-full" style={{ inset: 0, background: `radial-gradient(circle, ${theme.accent}40 0%, ${theme.accent}00 68%)` }} />
          <div className="relative">
            <Art name={p.art} emoji={p.emoji} pose={p.pose} size={wordsOnPage > 55 ? 130 : 200} />
          </div>
        </div>
        <Listen id={story.id} btn={theme.btn} onAvailable={onAvailable} />
        <details open={showText} onToggle={(e) => setShowText(e.currentTarget.open)} className="w-full">
          <summary className="cursor-pointer font-bold py-2" style={{ minHeight: 48, color: theme.accent, listStyle: "revert" }}>Lire avec un adulte</summary>
        <div className="flex flex-col gap-3 px-1" style={{ fontSize: wordsOnPage > 80 ? 19 : wordsOnPage > 55 ? 21 : 24, lineHeight: 1.4, fontWeight: 600, textWrap: "pretty" }}>
          {p.lines.map((line, i) => (
            <p key={i} style={{ margin: 0 }}>
              <Rich text={line} accent={theme.accent} />
            </p>
          ))}
        </div>
        </details>
        {page === last && (
          <div className="rounded-2xl px-4 py-3 text-base font-bold" style={{ background: theme.soft }}>
            🌟 {story.retient}
          </div>
        )}
        </div>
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
            <Tile
              key={s.id}
              index={i}
              onClick={() => setOpen(s.id)}
              ariaLabel={s.title}
              label={s.title}
              color={night ? NIGHT.cards[i % NIGHT.cards.length] : ["#FF7A5C", "#27B89C", "#FFB82E", "#3D9BFF", "#8D6BEF"][i % 5]}
              ink={night ? NIGHT.text : i % 5 === 2 ? "#5A3A00" : "#fff"}
              art={<Art name={s.cover} emoji={s.emoji} size={96} />}
              done={store.s.stories.includes(s.id)}
            />
          ))}
        </div>
      </Page>
      {story && <Reader story={story} onClose={() => setOpen(null)} theme={theme} />}
    </div>
  );
}
