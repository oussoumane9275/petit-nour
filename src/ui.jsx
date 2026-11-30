import React from "react";
import { stopSound } from "./sound.js";

export function BackButton({ onClick, label = "Retour", icon = "🏠" }) {
  return (
    <button
      onClick={() => {
        stopSound();
        onClick();
      }}
      aria-label={label}
      className="pop flex items-center justify-center rounded-full shrink-0"
      style={{ width: 64, height: 64, background: "#fff", boxShadow: "0 4px 0 #e8d9b8", fontSize: 32 }}
    >
      {icon}
    </button>
  );
}

export function Screen({ children, bg, pad = 16 }) {
  return (
    <div
      className="flex flex-col h-full gap-4"
      style={{ padding: pad, background: bg, paddingTop: `max(${pad}px, env(safe-area-inset-top))` }}
    >
      {children}
    </div>
  );
}

// Anneau de progression (0 à 1).
export function Ring({ value, size = 40, color = "#fff", track = "#ffffff55", children }) {
  const r = (size - 8) / 2;
  const c = 2 * Math.PI * r;
  return (
    <span className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="absolute inset-0" style={{ transform: "rotate(-90deg)" }} aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth="6" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.min(1, Math.max(0, value)))}
          style={{ transition: "stroke-dashoffset .6s ease" }}
        />
      </svg>
      <span className="relative text-[10px] font-black" style={{ color }}>
        {children}
      </span>
    </span>
  );
}

// Page avec grand bandeau coloré : bouton retour, titre, petit badge à droite.
export function Page({ title, color, ink = "#fff", onBack, right, children, bg = "#FFF7E6", scroll = true }) {
  return (
    <div className="flex flex-col h-full" style={{ background: bg }}>
      <div
        className="flex items-center gap-3 px-4 pb-5 shrink-0"
        style={{
          background: color,
          borderRadius: "0 0 36px 36px",
          paddingTop: "max(14px, env(safe-area-inset-top))",
          boxShadow: "0 6px 0 #0002",
        }}
      >
        <BackButton onClick={onBack} />
        <div className={`flex-1 text-center font-black leading-tight ${title.length > 14 ? "text-xl" : "text-2xl"}`} style={{ color: ink }}>
          {title}
        </div>
        <div className="shrink-0 flex justify-end" style={{ minWidth: 64 }}>
          {right}
        </div>
      </div>
      <div className={`flex-1 min-h-0 p-4 ${scroll ? "overflow-y-auto" : "flex flex-col gap-4"}`}>{children}</div>
    </div>
  );
}

export function Badge({ children, bg = "#ffffff33", color = "#fff" }) {
  return (
    <span className="rounded-full px-3 py-1.5 text-base font-black whitespace-nowrap" style={{ background: bg, color }}>
      {children}
    </span>
  );
}

export const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
