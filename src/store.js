import { createContext, useCallback, useContext, useState } from "react";
import { STICKERS, STARS_PER_STICKER } from "./stickers.js";

const KEY = "petitnour-v2";
const PKEY = "petitnour-profiles";

// Le premier enfant garde les clés historiques (sa progression d'avant est conservée).
let activePid = "p1";
export const setActiveProfile = (id) => {
  activePid = id;
};
const keyFor = (base, id = activePid) => (id === "p1" ? base : `${base}:${id}`);

export const AVATARS = ["lion", "girl-wave", "boy-wave", "girl-reading", "rabbit", "cat", "panda", "bear", "penguin", "elephant", "duck", "horse"];

export function loadProfiles() {
  try {
    const p = JSON.parse(localStorage.getItem(PKEY) || "null");
    if (p && Array.isArray(p.list) && p.list.length) return p;
  } catch {}
  return { list: [{ id: "p1", name: "Mon enfant", avatar: "lion" }] };
}
export function saveProfiles(p) {
  try {
    localStorage.setItem(PKEY, JSON.stringify(p));
  } catch {}
}
export function deleteProfileData(id) {
  try {
    localStorage.removeItem(keyFor(KEY, id));
    localStorage.removeItem(keyFor("petitnour-usage-v1", id));
  } catch {}
}
export const ProfilesCtx = createContext(null);
export const useProfiles = () => useContext(ProfilesCtx);
const OLD_LETTERS_KEY = "petitnour-lettres-v1";
const USAGE_KEY = "petitnour-usage-v1";

export const today = () => new Date().toLocaleDateString("sv");
export const starsOf = (s) => s.letters.length + s.stories.length + s.surahs.length + s.traces.length + s.bonus;
export const unlockedOf = (s) => Math.min(Math.floor(starsOf(s) / STARS_PER_STICKER), STICKERS.length);

export const HABITS = [
  { id: "salam", label: "Dire Salam", emoji: "👋", art: "boy-wave", bg: "#FFE3DA", shadow: "#f3b9a8" },
  { id: "manger", label: "Manger avec Bismillah", emoji: "🍎", art: "apple", bg: "#E9E0FA", shadow: "#c8b6ef" },
  { id: "partager", label: "Partager avec Piou", emoji: "🤝", art: "bird", bg: "#DCEBFF", shadow: "#a9c9f5" },
  { id: "dormir", label: "Bonne nuit", emoji: "🌙", art: "moon", bg: "#FFF0C2", shadow: "#e6cf86" },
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
    const raw = JSON.parse(localStorage.getItem(keyFor(KEY)) || "null");
    if (raw) {
      const s = { ...fresh(), ...raw };
      s.alifou = rollAlifou(s.alifou);
      return s;
    }
  } catch {}
  let letters = [];
  try {
    if (activePid === "p1") letters = JSON.parse(localStorage.getItem(OLD_LETTERS_KEY) || "[]");
  } catch {}
  const s = { ...fresh(), letters };
  s.claimed = unlockedOf(s); // pas de pluie d'autocollants à la migration
  return s;
}

function save(s) {
  try {
    localStorage.setItem(keyFor(KEY), JSON.stringify(s));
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
      localStorage.removeItem(keyFor(USAGE_KEY));
    } catch {}
    update(() => fresh());
  }, [update]);
  return { s, update, award, reset };
}

export const StoreCtx = createContext(null);
export const useStore = () => useContext(StoreCtx);

export function readUsage() {
  try {
    const u = JSON.parse(localStorage.getItem(keyFor(USAGE_KEY)) || "null");
    if (u && u.day === today()) return u;
  } catch {}
  return { day: today(), sec: 0, extra: 0 };
}
export function writeUsage(u) {
  try {
    localStorage.setItem(keyFor(USAGE_KEY), JSON.stringify(u));
  } catch {}
}
