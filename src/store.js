import { createContext, useCallback, useContext, useState } from "react";
import { STICKERS, STARS_PER_STICKER } from "./stickers.js";

const KEY = "petitnour-v2";
const OLD_LETTERS_KEY = "petitnour-lettres-v1";
const USAGE_KEY = "petitnour-usage-v1";

export const today = () => new Date().toLocaleDateString("sv");
export const starsOf = (s) => s.letters.length + s.stories.length + s.surahs.length + s.traces.length + s.bonus;
export const unlockedOf = (s) => Math.min(Math.floor(starsOf(s) / STARS_PER_STICKER), STICKERS.length);

function fresh() {
  return { letters: [], stories: [], surahs: [], traces: [], bonus: 0, claimed: 0, limitMin: 0 };
}

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "null");
    if (raw) return { ...fresh(), ...raw };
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
