import React, { useEffect, useRef, useState } from "react";
import { SURAHS } from "./surahs.js";
import { PALETTE } from "./data.js";
import { BackButton, Badge, Btn, Page, Tile } from "./ui.jsx";
import Icon from "./Icons.jsx";
import { stopSound } from "./sound.js";
import { useStore } from "./store.js";
import Art from "./Art.jsx";

function Reader({ surah, color, onClose }) {
  const { award } = useStore();
  const audio = useRef(null);
  const heard = useRef(new Set());
  const [playing, setPlaying] = useState(null);
  const verses = surah.verses;

  const stop = () => {
    const a = audio.current;
    if (a) {
      a.onended = null;
      a.pause();
    }
    audio.current = null;
    setPlaying(null);
  };
  useEffect(() => stop, []);

  const play = (i, chain) => {
    stop();
    const a = new Audio(`audio/coran/${surah.n}-${verses[i].i}.mp3`);
    audio.current = a;
    setPlaying(i);
    a.onended = () => {
      heard.current.add(i);
      if (heard.current.size === verses.length) award("surahs", surah.id);
      if (chain && i + 1 < verses.length) play(i + 1, true);
      else setPlaying(null);
    };
    a.play().catch(() => setPlaying(null));
  };

  return (
    <div
      className="absolute inset-0 flex flex-col gap-3 p-4"
      style={{ background: color.bg, paddingTop: "max(16px, env(safe-area-inset-top))" }}
    >
      <div className="flex items-center justify-between gap-3">
        <BackButton onClick={onClose} label="Retour aux sourates" icon="✖️" />
        <div className="flex flex-col items-center">
          <span className="ar" style={{ fontSize: 40, color: color.fg, lineHeight: 1.2 }}>
            {surah.ar}
          </span>
          <span className="text-sm font-bold" style={{ color: "#8a7a5c" }}>
            {surah.fr}
          </span>
        </div>
        <Btn
          onClick={() => (playing === null ? play(0, true) : stop())}
          label={playing === null ? "Tout écouter" : "Pause"}
          color={color.fg}
          ink="#fff"
          size={64}
        >
          <Icon name={playing === null ? "play" : "pause"} size={30} color="#fff" />
        </Btn>
      </div>

      <div className="flex flex-col gap-3 overflow-y-auto pb-6">
        {verses.map((v, i) => (
          <button
            key={v.i}
            onClick={() => play(i, false)}
            aria-label={`Écouter le verset ${v.i}`}
            className="pop rounded-[28px] bg-white px-4 py-4 flex flex-col items-center gap-2"
            style={{
              boxShadow: `0 5px 0 ${color.fg}44`,
              outline: playing === i ? `4px solid ${color.fg}` : "none",
            }}
          >
            <span className="ar" style={{ fontSize: 34, lineHeight: 1.8, color: color.fg, textAlign: "center" }}>
              {v.ar}
            </span>
            <span className="text-sm font-bold" style={{ color: "#8a7a5c" }}>
              {v.fr}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Surahs({ goHome }) {
  const { s } = useStore();
  const [open, setOpen] = useState(null);
  const surah = SURAHS.find((x) => x.id === open);
  const color = surah ? PALETTE[SURAHS.indexOf(surah) % PALETTE.length] : null;

  return (
    <div className="relative h-full">
      <Page title="Les sourates" color="#6238B8" onBack={goHome} right={<Badge>{s.surahs.length}/{SURAHS.length}</Badge>}>
        <div className="grid grid-cols-2 gap-4 pb-6">
          {SURAHS.map((x, i) => (
            <Tile
              key={x.id}
              index={i}
              onClick={() => {
                stopSound();
                setOpen(x.id);
              }}
              ariaLabel={x.fr}
              color={["#8D6BEF", "#27B89C", "#FF7A5C", "#3D9BFF", "#FFB82E", "#E0508A"][i % 6]}
              ink={i % 6 === 4 ? "#5A3A00" : "#fff"}
              art={<Art name={x.art} size={84} />}
              done={s.surahs.includes(x.id)}
              label={
                <span className="flex flex-col items-center">
                  <span className="ar" style={{ fontSize: 30, lineHeight: 1.15 }}>
                    {x.ar}
                  </span>
                  <span className="text-xs font-bold opacity-90">
                    {x.fr} · {x.verses.length} versets
                  </span>
                </span>
              }
            />
          ))}
        </div>
      </Page>
      {surah && <Reader key={surah.id} surah={surah} color={color} onClose={() => setOpen(null)} />}
    </div>
  );
}
