// Effets sonores synthétisés : un retour sonore net aide les moins de 6 ans, qui ratent les signaux discrets.
const KEY = "petitnour-sfx";
let ctx = null;

export const sfxEnabled = () => {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
};
export const setSfxEnabled = (on) => {
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {}
};

function audio() {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function note(freq, at, dur, { type = "sine", gain = 0.16 } = {}) {
  const a = audio();
  if (!a) return;
  const t0 = a.currentTime + at;
  const osc = a.createOscillator();
  const g = a.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(a.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

const play = (fn) => sfxEnabled() && fn();

export const sfx = {
  tap: () => play(() => note(660, 0, 0.07, { type: "triangle", gain: 0.07 })),
  good: () =>
    play(() => {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => note(f, i * 0.09, 0.28, { type: "triangle", gain: 0.17 }));
    }),
  bad: () =>
    play(() => {
      note(300, 0, 0.18, { type: "sine", gain: 0.12 });
      note(240, 0.14, 0.26, { type: "sine", gain: 0.12 });
    }),
  star: () =>
    play(() => {
      [880, 1318.5, 1760].forEach((f, i) => note(f, i * 0.07, 0.35, { type: "sine", gain: 0.14 }));
    }),
  win: () =>
    play(() => {
      [523.25, 659.25, 783.99, 659.25, 783.99, 1046.5].forEach((f, i) => note(f, i * 0.11, 0.3, { type: "triangle", gain: 0.17 }));
    }),
};

// petit « boing » quand on touche un personnage
sfx.pop = () =>
  sfxEnabled() &&
  (() => {
    note(420, 0, 0.09, { type: "sine", gain: 0.12 });
    note(640, 0.05, 0.12, { type: "triangle", gain: 0.1 });
  })();
