import { createContext, useCallback, useContext, useState } from "react";
import { STICKERS, STARS_PER_STICKER } from "./stickers.js";

const KEY = "petitnour-v2";
const OLD_LETTERS_KEY = "petitnour-lettres-v1";
const USAGE_KEY = "petitnour-usage-v1";

export const today = () => new Date().toLocaleDateString("sv");
export const starsOf = (s) => s.letters.length + s.stories.length + s.surahs.length + s.traces.length + s.bonus;
export const unlockedOf = (s) => Math.min(Math.floor(starsOf(s) / STARS_PER_STICKER), STICKERS.length);

export const HABITS = [
  { id: "salam", label: "Dire Salam", emoji: "👋", bg: "#FFE3DA", shadow: "#f3b9a8" },
  { id: "manger", label: "Manger avec Bismillah", emoji: "🍎", bg: "#E9E0FA", shadow: "#c8b6ef" },
  { id: "partager", label: "Partager avec Piou", emoji: "🤝", bg: "#DCEBFF", shadow: "#a9c9f5" },
  { id: "dormir", label: "Bonne nuit", emoji: "🌙", bg: "#FFF0C2", shadow: "#e6cf86" },
];

// Défis de la vie réelle, un par jour, à valider par le parent.
export const CHALLENGES = [
  "dire Bismillah avant de manger.",
  "dire Salam en entrant à la maison.",
  "partager un jouet ou un goûter.",
  "ranger ses jouets tout seul.",
  "dire Alhamdulillah après le repas.",
  "dire merci à quelqu'un.",
  "dire Bismillah avant de dormir.",
];
export const challengeOfDay = () => CHALLENGES[Math.floor(Date.now() / 86400000) % CHALLENGES.length];

const dayBefore = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toLocaleDateString("sv");
};

function freshAlifou() {
  return { day: today(), done: [], streak: 0, rewarded: false, challenge: "" };
}

// Nouvelle journée : la série continue si hier comptait au moins 3 habitudes sur 4.
export function rollAlifou(a) {
  if (!a || a.day === today()) return a || freshAlifou();
  const good = a.done.length >= 3;
  const streak = good && a.day === dayBefore() ? a.streak + 1 : 0;
  return { day: today(), done: [], streak, rewarded: false, challenge: a.challenge };
}

export const streakShown = (a) => a.streak + (a.done.length >= 3 ? 1 : 0);

function fresh() {
  return { letters: [], stories: [], surahs: [], traces: [], bonus: 0, claimed: 0, limitMin: 0, alifou: freshAlifou() };
}

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "null");
    if (raw) {
      const s = { ...fresh(), ...raw };
      s.alifou = rollAlifou(s.alifou);
      return s;
    }
  } catch {}
  let letters = [];
  try {
    letters = JSON.parse(localStorage.getItem(OLD_LETTERS_KEY) || "[]");
  } catch {}
  const s = { ...fresh(), letters };
  s.claimed = unlockedOf(s); // pas de pluie d'autocollants à la migration
  return s;
}

function save(s) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {}
}

export function useStoreState() {
  const [s, setS] = useState(load);
  const update = useCallback((fn) => {
    setS((prev) => {
      const next = fn(prev);
      save(next);
      return next;
    });
  }, []);
  const award = useCallback(
    (kind, id) =>
      update((p) => {
        if (kind === "bonus") return { ...p, bonus: p.bonus + 1 };
        if (p[kind].includes(id)) return p;
        return { ...p, [kind]: [...p[kind], id] };
      }),
    [update]
  );
  const reset = useCallback(() => {
    try {
      localStorage.removeItem(USAGE_KEY);
    } catch {}
    update(() => fresh());
  }, [update]);
  return { s, update, award, reset };
}

export const StoreCtx = createContext(null);
export const useStore = () => useContext(StoreCtx);

export function readUsage() {
  try {
    const u = JSON.parse(localStorage.getItem(USAGE_KEY) || "null");
    if (u && u.day === today()) return u;
  } catch {}
  return { day: today(), sec: 0, extra: 0 };
}
export function writeUsage(u) {
  try {
    localStorage.setItem(USAGE_KEY, JSON.stringify(u));
  } catch {}
}
