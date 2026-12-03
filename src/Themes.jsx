import React, { useState } from "react";
import { THEMES as OTHER } from "./themes.js";
import { STORIES } from "./stories.js";

export const ALL_THEMES = [
  { id: "soir", title: "Les histoires du soir", art: "moon", color: "#2B3170", bg: "#E4E6FA", night: true, items: STORIES, intro: undefined },
  ...OTHER,
];
import { Page, raised } from "./ui.jsx";
import Icon from "./Icons.jsx";
import { useStore } from "./store.js";
import Stories from "./Stories.jsx";
import Art from "./Art.jsx";

export default function Themes({ goHome }) {
  const { s } = useStore();
  const [open, setOpen] = useState(null);
  const theme = ALL_THEMES.find((t) => t.id === open);

  if (theme) {
    return (
      <Stories
        key={theme.id}
        goHome={() => setOpen(null)}
        items={theme.items}
        title={theme.title}
        color={theme.color}
        night={!!theme.night}
        intro={theme.intro}
      />
    );
  }

  return (
    <Page title="Les histoires" color="#2B3170" onBack={goHome}>
      <div className="flex flex-col gap-4 pb-6">
        {ALL_THEMES.map((t, i) => {
          const done = t.items.filter((x) => s.stories.includes(x.id)).length;
          const full = done === t.items.length;
          return (
            <button
              key={t.id}
              onClick={() => setOpen(t.id)}
              aria-label={t.title}
              className="press pop-in relative overflow-hidden rounded-[30px] flex items-center gap-4 px-4 py-3 text-left"
              style={{ ...raised(t.night ? "#4B52C9" : t.color, 8), color: "#fff", animationDelay: `${0.05 + i * 0.07}s` }}
            >
              <span aria-hidden className="absolute rounded-full" style={{ width: 150, height: 150, left: -50, top: -60, background: "#ffffff22" }} />
              <span className="relative shrink-0 flex items-center justify-center" style={{ width: 100, height: 100 }}>
                <span aria-hidden className="absolute rounded-full" style={{ inset: 0, background: "radial-gradient(circle, #ffffff66 0%, #ffffff00 70%)" }} />
                <Art name={t.art} size={88} />
              </span>
              <span className="relative flex-1 flex flex-col gap-1">
                <span className="text-xl font-bold leading-tight" style={{ textShadow: "0 2px 0 #00000026" }}>
                  {t.title}
                </span>
                <span className="text-sm font-semibold opacity-90">
                  {t.items.length} {t.night ? "histoires" : "leçons"}
                </span>
              </span>
              {full ? (
                <span className="relative rounded-full flex items-center justify-center" style={{ width: 34, height: 34, background: "#3DBE6B", boxShadow: "0 3px 0 #1f8a45" }} aria-label="Terminé">
                  <Icon name="check" size={20} color="#fff" width={4} />
                </span>
              ) : (
                <span className="relative rounded-full px-3 py-1.5 text-base font-bold" style={{ background: "#00000022" }}>
                  {done}/{t.items.length}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </Page>
  );
}
