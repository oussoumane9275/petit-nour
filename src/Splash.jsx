import React, { useEffect, useState } from "react";
import Sprite from "./Sprite.jsx";
import { Sky } from "./ui.jsx";
import { sfx } from "./sfx.js";

// Animation de lancement (~4,5 s) : Alifou arrive en courant, le titre apparaît lettre par lettre,
// puis Piou, Minou et Doudou surgissent. On peut la passer d'un toucher.
// Vidéo d'intro (public/intro.mp4). Si elle ne se lit pas, on retombe sur l'animation dessinée ci-dessous.
export default function Splash({ onDone }) {
  const [video, setVideo] = useState(!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  if (video) {
    return (
      <button onClick={onDone} aria-label="Passer l'animation" className="absolute inset-0 z-50 overflow-hidden" style={{ background: "#9ED9F5" }}>
        <video src="intro.mp4" autoPlay muted playsInline preload="auto" onEnded={onDone} onError={() => setVideo(false)} className="w-full h-full" style={{ objectFit: "cover" }} />
      </button>
    );
  }
  return <DrawnSplash onDone={onDone} />;
}

function DrawnSplash({ onDone }) {
  const [phase, setPhase] = useState(0); // 0 course, 1 saut + titre, 2 amis, 3 sortie
  useEffect(() => {
    const ts = [setTimeout(() => setPhase(1), 1300), setTimeout(() => { setPhase(2); sfx.star?.(); }, 2500), setTimeout(() => setPhase(3), 4300), setTimeout(onDone, 4800)];
    return () => ts.forEach(clearTimeout);
  }, []);
  const title = "Petit Nour".split("");
  return (
    <button
      onClick={() => { setPhase(3); setTimeout(onDone, 300); }}
      aria-label="Passer l'animation"
      className="splash absolute inset-0 z-50 overflow-hidden text-center"
      style={{ background: "linear-gradient(#6FCBF5 0px, #BDEBFF 250px, #6DBE6B 250px)", animation: phase === 3 ? "splashOut .5s ease forwards" : "none" }}
    >
      <Sky height={300} />
      <div className="absolute inset-x-0 flex justify-center gap-0.5 px-3" style={{ top: "12%" }} aria-hidden>
        {title.map((ch, i) => (
          <span key={i} className="font-bold" style={{ fontSize: 58, lineHeight: 1, color: ["#FF7A5C", "#FFB82E", "#3D9BFF", "#8D6BEF", "#27B89C"][i % 5], textShadow: "0 4px 0 #0003", minWidth: ch === " " ? 18 : undefined, opacity: 0, animation: phase >= 1 ? `letterPop .55s ${i * 0.07}s cubic-bezier(.3,1.4,.5,1) forwards` : "none" }}>
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </div>
      <div className="absolute inset-x-0 text-lg font-bold" style={{ top: "26%", color: "#fff", textShadow: "0 2px 0 #0003", opacity: 0, animation: phase >= 2 ? "fadeUp .6s ease forwards" : "none" }} aria-hidden>
        Apprends en t'amusant avec Alifou
      </div>

      {/* amis qui surgissent */}
      <div className="absolute flex justify-between px-2" style={{ left: 0, right: 0, bottom: "8%", pointerEvents: "none" }} aria-hidden>
        {[["piou", "happy"], ["minou", "idle"], ["doudou", "jump"]].map(([who, pose], i) => (
          <div key={who} style={{ width: 96, transform: "translateY(120%)", animation: phase >= 2 ? `peekUp .5s ${i * 0.18}s cubic-bezier(.3,1.4,.5,1) forwards` : "none" }}>
            <Sprite who={who} pose={pose} size={96} />
          </div>
        ))}
      </div>

      {/* Alifou */}
      <div className="absolute inset-x-0 flex justify-center" style={{ bottom: "20%", pointerEvents: "none" }} aria-hidden>
        <div style={{ animation: "splashRun 1.2s cubic-bezier(.2,.8,.3,1) both" }}>
          <div style={{ animation: phase >= 1 ? "splashHop .7s ease 2" : "none" }}>
            <Sprite who="lion" pose={phase === 0 ? "run" : phase === 1 ? "jump" : "wave"} size={230} />
          </div>
        </div>
      </div>
    </button>
  );
}
