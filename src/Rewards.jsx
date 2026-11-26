import React, { useState } from "react";
import { STICKERS, STARS_PER_STICKER } from "./stickers.js";
import { BackButton, Screen } from "./ui.jsx";
import { starsOf, unlockedOf, useStore } from "./store.js";
import Art from "./Art.jsx";

export default function Rewards({ goHome }) {
  const { s } = useStore();
  const stars = starsOf(s);
  const unlocked = unlockedOf(s);
  const [tap, setTap] = useState(null);
  const missing = STARS_PER_STICKER - (stars % STARS_PER_STICKER);

  return (
    <Screen bg="#FFF7E6">
      <div className="flex items-center justify-between">
        <BackButton onClick={goHome} />
        <div className="rounded-full px-4 py-2 text-2xl font-black" style={{ background: "#FFF0C2", color: "#C99100" }}>
          ⭐ {stars}
        </div>
      </div>
      <div className="text-center font-black" style={{ color: "#7449C9" }}>
        {unlocked >= STICKERS.length
          ? "Bravo ! Tu as tous les autocollants !"
          : `Encore ${missing} ⭐ pour un nouvel autocollant`}
      </div>
      <div className="grid grid-cols-3 gap-3 overflow-y-auto pb-6">
        {STICKERS.map((st, i) => {
          const got = i < unlocked;
          return (
            <button
              key={st.art}
              onClick={() => got && setTap((t) => (t === i ? null : i))}
              aria-label={got ? st.label : "Autocollant à débloquer"}
              className={`pop rounded-3xl flex flex-col items-center justify-center p-2 ${tap === i ? "wiggle" : ""}`}
              style={{
                background: got ? "#fff" : "#f1e6cd",
                boxShadow: `0 5px 0 ${got ? "#e8d9b8" : "#e0d2b2"}`,
                aspectRatio: "1",
              }}
            >
              <div style={{ filter: got ? "none" : "brightness(0) opacity(.15)" }}>
                <Art name={st.art} size={78} />
              </div>
              {got && (
                <span className="text-xs font-black text-center leading-tight" style={{ color: "#8a7a5c" }}>
                  {st.label}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </Screen>
  );
}
