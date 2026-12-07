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
    <div className="h-full flex flex-col items-center justify-center gap-6 p-6" style={{ background: "#fff5da", backgroundImage: "radial-gradient(circle,#e6a84824 1.3px,transparent 1.4px)", backgroundSize: "25px 25px" }}>
      <div className="text-4xl font-black text-center" style={{ color: "#252d4d" }}>
        Qui joue ?
      </div>
      <div className="grid grid-cols-2 gap-4 w-full" style={{ maxWidth: 420 }}>
        {profiles.list.map((p, i) => {
          const c = [{ bg: "#ffcf79", fg: "#582c2e", e: "#d68b51" }, { bg: "#a9ebad", fg: "#184639", e: "#57a77c" }, { bg: "#b5d8ff", fg: "#213b6d", e: "#6f9ad1" }, { bg: "#dac1ff", fg: "#523280", e: "#a280d3" }][i % 4];
          return (
            <button
              key={p.id}
              onClick={() => choose(p.id)}
              aria-label={p.name}
              className="pop rounded-[23px] flex flex-col items-center justify-center gap-2 py-5"
              style={{ background: c.bg, boxShadow: `0 6px 0 ${c.e}` }}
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
