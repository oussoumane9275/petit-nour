import React from "react";
import { PALETTE } from "./data.js";
import { useProfiles } from "./store.js";
import Art from "./Art.jsx";

export function Avatar({ name, size = 56 }) {
  return (
    <span className="rounded-full bg-white flex items-center justify-center overflow-hidden shrink-0" style={{ width: size, height: size, boxShadow: "0 3px 0 #0002" }}>
      <Art name={name} size={size * 0.86} />
    </span>
  );
}

// Écran de choix de l'enfant, affiché quand il y a plusieurs profils.
export default function Picker() {
  const { profiles, choose } = useProfiles();
  return (
    <div className="h-full flex flex-col items-center justify-center gap-6 p-6" style={{ background: "linear-gradient(#9ADBFF 0%, #D6F1FF 45%, #BFE8A5 45%)" }}>
      <div className="text-4xl font-black text-center" style={{ color: "#fff", textShadow: "0 3px 0 #0003" }}>
        Qui joue ?
      </div>
      <div className="grid grid-cols-2 gap-4 w-full" style={{ maxWidth: 420 }}>
        {profiles.list.map((p, i) => {
          const c = PALETTE[i % PALETTE.length];
          return (
            <button
              key={p.id}
              onClick={() => choose(p.id)}
              aria-label={p.name}
              className="pop rounded-[32px] flex flex-col items-center justify-center gap-2 py-5"
              style={{ background: c.bg, boxShadow: `0 7px 0 ${c.fg}55` }}
            >
              <Avatar name={p.avatar} size={104} />
              <span className="text-xl font-black" style={{ color: c.fg }}>
                {p.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
