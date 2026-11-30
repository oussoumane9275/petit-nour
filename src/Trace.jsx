import React, { useEffect, useRef, useState } from "react";
import { PALETTE } from "./data.js";
import { playSound, sayFr } from "./sound.js";
import { sfx } from "./sfx.js";
import { useStore } from "./store.js";
import Art from "./Art.jsx";

const SIZE = 300; // côté du cadre de dessin (px CSS)
const BRUSH = 18;
const NEEDED = 0.5; // part de la lettre à recouvrir pour réussir

// Dessine la lettre (centrée sur sa forme réelle) dans un contexte 2D.
function drawLetter(ctx, ch, color, grow = 0) {
  ctx.save();
  ctx.font = "700 200px Amiri";
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";
  const m = ctx.measureText(ch);
  const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
  const h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
  const k = (SIZE * 0.66) / Math.max(w, h);
  ctx.font = `700 ${200 * k}px Amiri`;
  const m2 = ctx.measureText(ch);
  const x = SIZE / 2 - (m2.actualBoundingBoxRight - m2.actualBoundingBoxLeft) / 2;
  const y = SIZE / 2 + (m2.actualBoundingBoxAscent - m2.actualBoundingBoxDescent) / 2;
  ctx.fillStyle = color;
  if (grow) {
    ctx.strokeStyle = color;
    ctx.lineJoin = "round";
    ctx.lineWidth = grow;
    ctx.strokeText(ch, x, y);
  }
  ctx.fillText(ch, x, y);
  ctx.restore();
}

export default function Trace({ item, index, onClose }) {
  const { award } = useStore();
  const c = PALETTE[index % PALETTE.length];
  const guide = useRef(null);
  const ink = useRef(null);
  const drawing = useRef(false);
  const last = useRef(null);
  const [won, setWon] = useState(false);
  const [msg, setMsg] = useState("");
  const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1;

  const setup = (cv) => {
    cv.width = SIZE * dpr;
    cv.height = SIZE * dpr;
    cv.style.width = SIZE + "px";
    cv.style.height = SIZE + "px";
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  };

  const paintGuide = () => {
    const ctx = setup(guide.current);
    ctx.clearRect(0, 0, SIZE, SIZE);
    drawLetter(ctx, item.letter, c.fg + "30");
  };

  const reset = () => {
    setup(ink.current);
    setWon(false);
    setMsg("");
  };

  useEffect(() => {
    let alive = true;
    document.fonts.load("700 40px Amiri", item.letter).then(() => alive && paintGuide());
    setup(ink.current);
    sayFr("Écris la lettre avec ton doigt", () => playSound({ audio: `audio/lettres/${item.id}.mp3`, text: item.name }));
    return () => {
      alive = false;
    };
  }, [item.id]);

  const pos = (e) => {
    const r = ink.current.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * SIZE, y: ((e.clientY - r.top) / r.height) * SIZE };
  };

  const stroke = (a, b) => {
    const ctx = ink.current.getContext("2d");
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = BRUSH;
    ctx.strokeStyle = c.fg;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  };

  const down = (e) => {
    if (won) return;
    ink.current.setPointerCapture?.(e.pointerId);
    drawing.current = true;
    last.current = pos(e);
    stroke(last.current, { x: last.current.x + 0.01, y: last.current.y });
  };
  const move = (e) => {
    if (!drawing.current) return;
    const p = pos(e);
    stroke(last.current, p);
    last.current = p;
  };

  // Part de la lettre recouverte par le trait, et trait hors de la lettre.
  const check = () => {
    const w = SIZE * dpr;
    const mask = document.createElement("canvas");
    mask.width = w;
    mask.height = w;
    const mctx = mask.getContext("2d");
    mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawLetter(mctx, item.letter, "#000");
    const m = mctx.getImageData(0, 0, w, w).data;
    // zone de tolérance : la lettre élargie de la largeur du pinceau
    const tol = document.createElement("canvas");
    tol.width = w;
    tol.height = w;
    const tctx = tol.getContext("2d");
    tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawLetter(tctx, item.letter, "#000", BRUSH * 1.6);
    const near = tctx.getImageData(0, 0, w, w).data;
    const d = ink.current.getContext("2d").getImageData(0, 0, w, w).data;
    let letterPx = 0;
    let covered = 0;
    let inkPx = 0;
    let outside = 0;
    for (let i = 3; i < m.length; i += 16) {
      const inLetter = m[i] > 100;
      const inked = d[i] > 100;
      if (inLetter) {
        letterPx++;
        if (inked) covered++;
      }
      if (inked) {
        inkPx++;
        if (near[i] <= 100) outside++;
      }
    }
    return { cover: letterPx ? covered / letterPx : 0, mess: inkPx ? outside / inkPx : 0 };
  };

  const up = () => {
    if (!drawing.current) return;
    drawing.current = false;
    const { cover, mess } = check();
    if (cover >= NEEDED && mess < 0.25) {
      setWon(true);
      sfx.win();
      award("traces", item.id);
    } else if (cover > 0.15) {
      setMsg("Continue !");
    }
  };

  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center gap-4 p-4" style={{ background: c.bg, paddingTop: "max(16px, env(safe-area-inset-top))" }}>
      <div className="w-full flex items-center justify-between">
        <button
          onClick={onClose}
          aria-label="Fermer"
          className="pop rounded-full flex items-center justify-center"
          style={{ width: 64, height: 64, background: "#fff", boxShadow: "0 4px 0 #0002", fontSize: 28 }}
        >
          ✖️
        </button>
        <span className="text-xl font-black" style={{ color: c.fg }}>
          Écris avec ton doigt
        </span>
        <button
          onClick={() => {
            reset();
          }}
          aria-label="Effacer et recommencer"
          className="pop rounded-full flex items-center justify-center"
          style={{ width: 64, height: 64, background: "#fff", boxShadow: "0 4px 0 #0002", fontSize: 28 }}
        >
          🧽
        </button>
      </div>

      <div className="relative rounded-[40px] bg-white" style={{ width: SIZE, height: SIZE, boxShadow: `0 8px 0 ${c.fg}55`, touchAction: "none" }}>
        <canvas ref={guide} className="absolute inset-0" aria-hidden />
        <canvas
          ref={ink}
          className="absolute inset-0"
          style={{ touchAction: "none" }}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          aria-label={`Zone pour écrire la lettre ${item.name}`}
        />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center">
        {won ? (
          <div className="bounce-in flex flex-col items-center gap-2">
            <Art name="lion" size={130} />
            <div className="text-3xl font-black" style={{ color: c.fg }}>
              Bravo !
            </div>
          </div>
        ) : (
          <div className="text-xl font-black" style={{ color: c.fg }}>
            {msg || "Repasse sur la lettre"}
          </div>
        )}
      </div>
    </div>
  );
}
