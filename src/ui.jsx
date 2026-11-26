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

export const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
