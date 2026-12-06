import React, { useEffect, useMemo, useRef, useState } from "react";
import { EYES } from "./eyes.js";
import { sfx } from "./sfx.js";
import Sprite from "./Sprite.jsx";

// Ces dessins existent en vraies poses animées : on les affiche vivants (cligne des yeux, petites vies) dès que la taille le permet.
const WHO = { lion: "lion", bird: "piou", cat: "minou", rabbit: "doudou" };

// Un seul langage de mouvement pour toute la troupe : chaque dessin reçoit une « attitude » selon sa nature.
const GROUPS = {
  breathe: "lion bear cow sheep elephant panda tiger giraffe cat horse donkey zebra camel dino penguin turtle goose duck hen doll boy-reading girl-reading boy-wave girl-wave boy-wudu dolphin".split(" "),
  hop: "rabbit bird chick frog rooster parrot".split(" "),
  sway: "flower flower-pink tree whale corn carrot broccoli grapes pineapple banana strawberry tomato orange watermelon apple".split(" "),
  bob: "bee butterfly plane rocket rainbow lantern ladybug train car school-bus".split(" "),
  pulse: "star star-smile heart moon gift kaaba mosque mosque-green quran".split(" "),
};
const ATTITUDE = {};
for (const [k, list] of Object.entries(GROUPS)) for (const n of list) ATTITUDE[n] = k;

const SPARKS = [
  [-52, -40], [48, -46], [-60, -4], [58, -8], [-24, -62], [26, -66],
];

export default function Art({ name, emoji, size = 170, still, eyes = "auto", cheer = 0, mood, pose }) {
  const [burst, setBurst] = useState(0);
  const bodyRef = useRef(null);
  const timer = useRef(null);
  const rnd = useMemo(() => ({ delay: -(Math.random() * 5).toFixed(2), speed: 0.85 + Math.random() * 0.4 }), []);
  const eyeData = EYES[name];
  const alive = !still && size >= 84;

  // Saut avec écrasement. Animé par l'API Web Animations : on ne recrée jamais l'élément,
  // sinon un bouton qui contient le dessin perdrait son clic.
  const boingNow = () => {
    const el = bodyRef.current;
    if (el && el.animate) {
      el.animate(
        [
          { transform: "scale(1,1) translateY(0)", offset: 0 },
          { transform: "scale(1.14,0.84) translateY(0)", offset: 0.18 },
          { transform: "scale(0.93,1.12) translateY(-16%)", offset: 0.45 },
          { transform: "scale(1.07,0.93) translateY(0)", offset: 0.72 },
          { transform: "scale(0.98,1.03) translateY(-2%)", offset: 0.88 },
          { transform: "scale(1,1) translateY(0)", offset: 1 },
        ],
        { duration: 700, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );
    }
  };
  const react = () => {
    boingNow();
    setBurst((n) => n + 1);
    sfx.pop && sfx.pop();
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setBurst(0), 850);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  // réaction déclenchée de l'extérieur (ex. Alifou content)
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (cheer) boingNow();
  }, [cheer]);

  if (!name) {
    return (
      <span style={{ fontSize: size * 0.62, lineHeight: 1 }} aria-hidden>
        {emoji}
      </span>
    );
  }

  const who = WHO[name];
  const useSprite = !!who && alive;
  const att = ATTITUDE[name] || "bob";
  const closed = eyes === "closed";
  const dur = (base) => `${(base / rnd.speed).toFixed(2)}s`;

  return (
    <span className="art relative inline-block" style={{ width: size, height: size }} onPointerDown={alive ? react : undefined}>
      <span
        ref={bodyRef}
        className={`art-body ${alive && !useSprite ? `idle-${att}` : ""} ${mood ? `mood-${mood}` : ""}`}
        style={{ animationDelay: `${rnd.delay}s`, "--k": rnd.speed, width: size, height: size }}
      >
        {useSprite ? (
          <Sprite who={who} size={size} pose={pose || "idle"} fidgets={size >= 120 && !pose} />
        ) : (
          <img src={`art/${name}.png`} alt="" aria-hidden draggable={false} style={{ width: size, height: size, objectFit: "contain", filter: "drop-shadow(0 6px 6px #0004)" }} />
        )}
        {eyeData && !useSprite && (alive || closed) && (
          <svg className="absolute inset-0" viewBox={`0 0 ${eyeData.w} ${eyeData.h}`} width={size} height={size} preserveAspectRatio="xMidYMid meet" aria-hidden style={{ pointerEvents: "none" }}>
            <g className={closed ? "" : "art-blink"} style={closed ? undefined : { animationDelay: `${rnd.delay}s`, animationDuration: dur(4.6) }}>
              {eyeData.eyes.map((e, i) => {
                const rx = e.rx * eyeData.w;
                const ry = e.ry * eyeData.h;
                const cx = e.x * eyeData.w;
                const cy = e.y * eyeData.h;
                return (
                  <g key={i}>
                    <ellipse cx={cx} cy={cy} rx={rx * 1.45} ry={ry * 1.4} fill={eyeData.skin} />
                    <path d={`M${cx - rx * 1.1} ${cy} Q${cx} ${cy + ry * 1.1} ${cx + rx * 1.1} ${cy}`} fill="none" stroke="#3a2418" strokeWidth={Math.max(2, rx * 0.38)} strokeLinecap="round" />
                  </g>
                );
              })}
            </g>
          </svg>
        )}
      </span>
      {burst > 0 &&
        SPARKS.map(([dx, dy], i) => (
          <svg key={`${burst}-${i}`} className="art-spark" viewBox="0 0 24 24" width={size * 0.14 + 8} height={size * 0.14 + 8} style={{ "--dx": `${dx * (size / 120)}px`, "--dy": `${dy * (size / 120)}px`, animationDelay: `${i * 30}ms` }} aria-hidden>
            <path d="M12 2.6l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17l-5.7 3.1 1.2-6.4L2.8 9.3l6.4-.8z" fill={["#FFD84A", "#FF7A5C", "#6FCBF5", "#8D6BEF", "#3DBE6B", "#FF8FB1"][i]} stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
          </svg>
        ))}
    </span>
  );
}
