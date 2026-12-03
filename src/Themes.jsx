import React, { useState } from "react";
import { THEMES as OTHER } from "./themes.js";
import { STORIES } from "./stories.js";

export const ALL_THEMES = [
  { id: "soir", title: "Les histoires du soir", art: "moon", color: "#2B3170", bg: "#E4E6FA", night: true, items: STORIES, intro: undefined },
  ...OTHER,
];
import { Badge, Page } from "./ui.jsx";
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
        {ALL_THEMES.map((t) => {
          const done = t.items.filter((i) => s.stories.includes(i.id)).length;
          return (
            <button
              key={t.id}
              onClick={() => setOpen(t.id)}
              aria-label={t.title}
              className="pop rounded-[30px] flex items-center gap-4 px-5 py-4 text-left"
              style={{ background: t.bg, boxShadow: `0 6px 0 ${t.color}44`, color: t.color }}
            >
              <Art name={t.art} size={92} />
              <span className="flex-1 flex flex-col gap-1">
                <span className="text-xl font-black leading-tight">{t.title}</span>
                <span className="text-sm font-bold" style={{ color: "#6b5b3c" }}>
                  {t.items.length} {t.night ? "histoires" : "leçons"}
                </span>
              </span>
              <Badge bg={t.color + "22"} color={t.color}>
                {done}/{t.items.length}
              </Badge>
            </button>
          );
        })}
      </div>
    </Page>
  );
}
