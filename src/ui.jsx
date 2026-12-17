import "./rubrique.css";
import { WORLDS } from "./Scene.jsx";
import React from "react";
import { stopSound } from "./sound.js";
import Icon, { WithStars } from "./Icons.jsx";

// ---------- couleurs : teinte plus claire / plus foncée d'une couleur de base ----------
export function shade(hex, amt) {
  const n = parseInt(hex.replace("#", "").slice(0, 6), 16);
  let r = (n >> 16) & 255,
    g = (n >> 8) & 255,
    b = n & 255;
  const t = amt < 0 ? 0 : 255;
  const p = Math.abs(amt);
  r = Math.round((t - r) * p + r);
  g = Math.round((t - g) * p + g);
  b = Math.round((t - b) * p + b);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

// Matière « bouton en relief » : dégradé, tranche colorée dessous, reflet dessus. Enfoncé au toucher (classe .press).
export const raised = (color, lip = 6) => ({
  background: `linear-gradient(180deg, ${shade(color, 0.22)} 0%, ${color} 55%, ${shade(color, color.toLowerCase() === "#ffffff" ? -0.025 : -0.06)} 100%)`,
  "--lip": `${lip}px`,
  "--lipc": shade(color, -0.3),
  "--glow": shade(color, -0.55) + "44",
});

// Bouton rond ou pilule avec une icône ou un texte.
export function Btn({ color = "#FFC93C", ink = "#3b2a1a", size = 64, onClick, label, children, className = "", style, pill }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className={`press inline-flex items-center justify-center shrink-0 ${className}`}
      style={{
        ...raised(color, size > 70 ? 7 : 5),
        color: ink,
        width: pill ? undefined : size,
        height: size,
        borderRadius: pill ? size / 2 : "50%",
        padding: pill ? "0 22px" : 0,
        gap: 8,
        fontWeight: 700,
        ...style,
      }}
    >
      {children}
    </button>
  );
}

const ICON_OF = { "🏠": "home", "✖️": "close", "⬅️": "back", "➡️": "next" };

export function BackButton({ onClick, label = "Retour", icon = "🏠" }) {
  const name = ICON_OF[icon];
  return (
    <Btn
      onClick={() => {
        stopSound();
        onClick();
      }}
      label={label}
      color="#ffffff"
      ink="#C2561E"
      size={60}
    >
      {name ? <Icon name={name} size={30} width={3.4} /> : <span style={{ fontSize: 28 }}>{icon}</span>}
    </Btn>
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

// Anneau de progression (0 à 1).
export function Ring({ value, size = 40, color = "#fff", track = "#ffffff55", children }) {
  const r = (size - 8) / 2;
  const c = 2 * Math.PI * r;
  return (
    <span className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="absolute inset-0" style={{ transform: "rotate(-90deg)" }} aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth="6" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.min(1, Math.max(0, value)))}
          style={{ transition: "stroke-dashoffset .6s ease" }}
        />
      </svg>
      <span className="relative text-[10px] font-bold" style={{ color }}>
        {children}
      </span>
    </span>
  );
}

// Page avec grand bandeau coloré : bouton retour, titre, petit badge à droite.
const ACCENT_OF = { "Les lettres": "lettres", "Les petits moments": "moments", "Les petits mots": "moments", "Les sourates": "sourates", "Les jeux": "jeux", "Les histoires": "histoires", "Mes autocollants": "autocollants" };
const nightMode = () => {
  try {
    return localStorage.getItem("petit-nour-accueil-jour-nuit") === "nuit";
  } catch {
    return false;
  }
};

// Gabarit commun des rubriques (kit Dot) : même retour 48 px, même titre, mêmes marges, accent par rubrique.
// Les histoires du soir (bg fourni) gardent leur propre habillage.
export function Page({ title, color, ink = "#fff", onBack, right, children, bg, scroll = true }) {
  if (bg) {
    return (
      <div className="flex flex-col h-full" style={{ background: bg }}>
        <div
          className="relative flex items-center gap-3 px-4 pb-5 shrink-0 overflow-hidden"
          style={{
            background: `linear-gradient(180deg, ${shade(color, 0.14)} 0%, ${color} 70%)`,
            borderRadius: "0 0 40px 40px",
            paddingTop: "max(14px, env(safe-area-inset-top))",
            boxShadow: `0 7px 0 ${shade(color, -0.3)}, 0 14px 20px ${shade(color, -0.5)}33`,
          }}
        >
          <BackButton onClick={onBack} />
          <div className={`relative flex-1 text-center font-bold leading-tight ${title.length > 14 ? "text-xl" : "text-2xl"}`} style={{ color: ink, textShadow: ink === "#fff" ? "0 2px 0 #00000026" : "none" }}>
            {title}
          </div>
          <div className="relative shrink-0 flex justify-end" style={{ minWidth: 60 }}>{right}</div>
        </div>
        <div className={`flex-1 min-h-0 p-4 ${scroll ? "overflow-y-auto" : "flex flex-col gap-4"}`}>{children}</div>
      </div>
    );
  }
  const [night, setNight] = React.useState(nightMode);
  const toggle = () => {
    const n = !night;
    setNight(n);
    try {
      localStorage.setItem("petit-nour-accueil-jour-nuit", n ? "nuit" : "jour");
    } catch {}
  };
  const accent = ACCENT_OF[title] || "lettres";
  const world = { lettres: "lettres", moments: "moments", sourates: "sourates", jeux: "jeux", histoires: "histoires", autocollants: "autocollants" }[accent];
  return (
    <section className="pn-rubrique" data-theme={night ? "nuit" : "jour"} data-accent={accent}>
      <header className="pn-rubrique__bar">
        <button
          className="pn-rubrique__back"
          type="button"
          aria-label="Retour"
          onClick={() => {
            stopSound();
            onBack();
          }}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="m14 5-7 7 7 7M7 12h12" />
          </svg>
        </button>
        <div className="pn-rubrique__heading">
          <span className="pn-brand">Petit Nour</span>
        </div>
        <div className="pn-rubrique__side">
          {right}
          <button className="pn-rubrique__mode" type="button" onClick={toggle} aria-pressed={night} aria-label={night ? "Passer en mode jour" : "Passer en mode nuit"}>
            {night ? "☀" : "☾"}
          </button>
        </div>
      </header>
      <div className={`pn-rubrique__body ${scroll ? "" : "pn-noscroll"}`}>
        <div className="pn-hero pn-hero3d">
          <img className="pn-hero__img" src={night ? "home/jardin-nuit.webp" : "home/jardin-jour.webp"} alt="" />
          <div className="pn-hero__copy">
            <h1 className={title.length > 14 ? "long" : ""}>{title}</h1>
            <p>{WORLDS[world].copy}</p>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

export function Badge({ children, bg = "#ffffff33", color = "#fff" }) {
  return (
    <span className="rounded-full px-3 py-1.5 text-base font-bold whitespace-nowrap" style={{ background: bg, color, boxShadow: "inset 0 1px 0 #ffffff55" }}>
      <WithStars color={color === "#fff" ? "#FFE27A" : "#F2A900"}>{children}</WithStars>
    </span>
  );
}

// Ciel vivant : soleil qui tourne, nuages qui dérivent, collines. Posé en haut d'un conteneur relatif.
export function Sky({ height = 236 }) {
  return (
    <div className="absolute inset-x-0 top-0 pointer-events-none overflow-hidden" style={{ height }} aria-hidden>
      <div className="absolute" style={{ right: -60, top: 86, width: 150, height: 150 }}>
        <div className="spin-slow absolute inset-0" style={{ background: "repeating-conic-gradient(#FFF3A8aa 0deg 9deg, transparent 9deg 22deg)", borderRadius: "50%", maskImage: "radial-gradient(circle, #000 35%, transparent 70%)", WebkitMaskImage: "radial-gradient(circle, #000 35%, transparent 70%)" }} />
        <div className="absolute rounded-full" style={{ inset: 38, background: "radial-gradient(circle at 35% 35%, #FFF7B8, #FFD84A)", boxShadow: "0 0 40px #FFE46A" }} />
      </div>
      <div className="cloud drift" style={{ top: 78, left: 0, width: 74 }} />
      <div className="cloud drift" style={{ top: 128, left: 0, width: 52, opacity: 0.85, animationDelay: "-22s", animationDuration: "64s" }} />
      <svg viewBox="0 0 400 90" preserveAspectRatio="none" className="absolute inset-x-0" style={{ bottom: 0, height: 100 }}>
        <path d="M0 46 Q90 0 200 38 T400 26 V90 H0Z" fill="#A5DE8E" />
        <path d="M0 64 Q120 26 240 58 T400 48 V90 H0Z" fill="#6DBE6B" />
      </svg>
    </div>
  );
}

// Tuile illustrée en relief, identique sur tous les écrans.
export function Tile({ onClick, label, ariaLabel, color, ink = "#fff", art, progress, done, index = 0, className = "", children }) {
  const face = shade(color, 0.62);
  const edge = shade(color, -0.1);
  const text = ink === "#fff" || ink === "#FFE9B8" ? shade(color, -0.55) : ink;
  return (
    <button
      onClick={onClick}
      aria-label={ariaLabel || (typeof label === "string" ? label : undefined)}
      className={`press pop-in relative overflow-hidden flex flex-col items-center justify-end gap-1 px-2 pb-3 ${className}`}
      style={{ background: face, color: text, borderRadius: 23, boxShadow: `0 6px 0 ${edge}, 0 8px 0 #543c4c0c`, minHeight: 0, aspectRatio: "1", animationDelay: `${0.05 + index * 0.06}s` }}
    >
      <span aria-hidden className="absolute pointer-events-none" style={{ inset: "3px 4px", border: "2px solid #ffffff72", borderBottomColor: "transparent", borderRadius: 20 }} />
      <div className="relative flex-1 flex items-center justify-center" style={{ paddingTop: 8 }}>
        <div className="relative">{art}</div>
      </div>
      <span className="relative text-base font-bold leading-tight text-center" style={{ fontWeight: 900 }}>
        {label}
      </span>
      {children}
      {progress !== undefined && (
        <span className="absolute top-2.5 right-2.5">
          <Ring value={progress.v} size={42} color={text} track={text + "26"}>
            {Math.round(progress.v * 100)}%
          </Ring>
        </span>
      )}
      {done && (
        <span className="absolute top-2.5 right-2.5 rounded-full flex items-center justify-center" style={{ width: 30, height: 30, background: "#3DBE6B", boxShadow: "0 3px 0 #1f8a45, inset 0 1px 0 #ffffff77" }} aria-label="Fait">
          <Icon name="check" size={18} color="#fff" width={4} />
        </span>
      )}
    </button>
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
