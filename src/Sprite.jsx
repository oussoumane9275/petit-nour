import React, { useEffect, useRef, useState } from "react";

// Personnages animés image par image : de vraies poses dessinées (art/<qui>/<pose>.png), toutes alignées sur le même repère.
export const CAST = {
  lion: { hd: true, poses: ["idle", "blink", "laugh", "jump", "wave", "eat", "sad", "sleep", "surprised", "clap", "think", "run"], fidgets: ["wave", "think", "clap"] },
  piou: { hd: true, poses: ["idle", "blink", "happy", "sleep"], fidgets: ["happy"] },
  minou: { hd: true, poses: ["idle", "blink", "drink", "sleep"], fidgets: ["drink"] },
  doudou: { hd: true, poses: ["idle", "blink", "jump", "sad"], fidgets: ["jump"] },
};

// Les personnages "hd" ont leurs poses en WebP haute définition dans art/<qui>-hd/.
export const poseSrc = (who, pose) => (CAST[who].hd ? `art/${who}-hd/${pose}.webp` : `art/${who}/${pose}.png`);

const preloaded = new Set();
function preload(who) {
  if (preloaded.has(who) || typeof Image === "undefined") return;
  preloaded.add(who);
  CAST[who].poses.forEach((p) => {
    const i = new Image();
    i.src = poseSrc(who, p);
  });
}

// pose : pose de base. fidgets : de temps en temps il salue, réfléchit ou applaudit tout seul.
export default function Sprite({ who = "lion", pose = "idle", size = 220, fidgets = false }) {
  const [shown, setShown] = useState(pose);
  const [fid, setFid] = useState(null);
  const ref = useRef(null);
  const base = fid || pose;

  useEffect(() => preload(who), [who]);

  // clignement des yeux quand il est au repos
  useEffect(() => {
    if (base !== "idle") {
      setShown(base);
      return undefined;
    }
    setShown("idle");
    let t1;
    let t2;
    const loop = () => {
      t1 = setTimeout(() => {
        setShown("blink");
        t2 = setTimeout(() => {
          setShown("idle");
          loop();
        }, 140);
      }, 2200 + Math.random() * 3200);
    };
    loop();
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [base]);

  // petites vies spontanées
  useEffect(() => {
    if (!fidgets || pose !== "idle") return undefined;
    let t1;
    let t2;
    const loop = () => {
      t1 = setTimeout(() => {
        const list = CAST[who].fidgets;
        setFid(list[Math.floor(Math.random() * list.length)]);
        t2 = setTimeout(() => {
          setFid(null);
          loop();
        }, 1700);
      }, 7000 + Math.random() * 6000);
    };
    loop();
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      setFid(null);
    };
  }, [fidgets, pose, who]);

  // petit rebond à chaque changement de pose
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    ref.current?.animate?.(
      [{ transform: "scale(1,1)" }, { transform: "scale(1.06,0.94)" }, { transform: "scale(0.98,1.03)" }, { transform: "scale(1,1)" }],
      { duration: 260, easing: "ease-out" }
    );
  }, [base]);

  const resting = base === "idle" || base === "blink";
  return (
    <span className="relative inline-block" style={{ width: size, height: size }} aria-hidden>
      <span ref={ref} className={`art-body ${resting ? "idle-breathe" : ""}`} style={{ position: "absolute", inset: 0 }}>
        <img
          src={poseSrc(who, shown)}
          alt=""
          draggable={false}
          style={{ position: "absolute", left: "50%", bottom: 0, width: size * 1.12, height: size * 1.12, transform: "translateX(-50%)", maxWidth: "none" }}
        />
      </span>
    </span>
  );
}
