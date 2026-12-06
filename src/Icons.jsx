import React from "react";

// Jeu d'icônes maison : mêmes angles arrondis et même épaisseur partout, pour remplacer les emojis du système
// (qui changent d'un téléphone à l'autre et font amateur).
const STROKE = {
  home: "M3.5 11.2 12 4l8.5 7.2M6 9.8V19a1 1 0 0 0 1 1h3.6v-5.2h2.8V20H17a1 1 0 0 0 1-1V9.8",
  back: "M19 12H6M11.5 6 5.5 12l6 6",
  next: "M5 12h13M12.5 6l6 6-6 6",
  close: "M6.5 6.5l11 11M17.5 6.5l-11 11",
  check: "M5.5 12.5l4.2 4.2L18.5 7.8",
  plus: "M12 5.5v13M5.5 12h13",
  pencil: "M4.5 19.5l.9-3.9L16 5a2.1 2.1 0 0 1 3 3L8.4 18.6z",
  eraser: "M8 19.5h11M5.2 15.3 13.6 6.9a2 2 0 0 1 2.8 0l2.2 2.2a2 2 0 0 1 0 2.8L11.5 19H8.6a2 2 0 0 1-1.4-.6l-2-2a1 1 0 0 1 0-1.1z",
  sound: "M16.2 9a4.2 4.2 0 0 1 0 6M18.8 6.4a8 8 0 0 1 0 11.2",
  trash: "M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12M10.5 11v5M13.5 11v5",
  repeat: "M4.5 11a7 7 0 0 1 12-4.2L19 9M19.5 13a7 7 0 0 1-12 4.2L5 15M19 4.5V9h-4.5M5 19.5V15h4.5",
};

const FILL = {
  star: "M12 2.6l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17l-5.7 3.1 1.2-6.4L2.8 9.3l6.4-.8z",
  heart: "M12 20.6S3.5 15.2 3.5 9.4A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.4c0 5.8-8.5 11.2-8.5 11.2z",
  moon: "M20.5 14.6A8.6 8.6 0 1 1 9.4 3.5a7 7 0 0 0 11.1 11.1z",
  play: "M8 5.2v13.6a.6.6 0 0 0 .9.5l10.6-6.8a.6.6 0 0 0 0-1L8.9 4.7a.6.6 0 0 0-.9.5z",
  pause: "M7 5h3.4v14H7zM13.6 5H17v14h-3.4z",
  speaker: "M4 9.6v4.8h3.6L12.4 18.6V5.4L7.6 9.6z",
  lock: "M7 10.5V8a5 5 0 0 1 10 0v2.5h.5A1.5 1.5 0 0 1 19 12v7a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19v-7a1.5 1.5 0 0 1 1.5-1.5zM9.2 10.5h5.6V8a2.8 2.8 0 0 0-5.6 0z",
  stop: "M7 7h10v10H7z",
  mic: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6.5 11.5a5.5 5.5 0 0 0 11 0h-1.6a3.9 3.9 0 0 1-7.8 0zM11.2 17h1.6v3h-1.6z",
  fire: "M12.5 2.5c.6 3-1.6 4.4-2.8 6.2-1.3 1.9-.9 3.6.2 4.6-.1-1.3.6-2.2 1.5-2.8.6 2.2 3 3 3 5.4A3.9 3.9 0 0 1 12.5 20 5.5 5.5 0 0 1 7 14.5c0-3 2-4.3 3.3-6.3 1-1.6 1.9-3.4 2.2-5.7z",
};

export default function Icon({ name, size = 28, color = "currentColor", width = 3 }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true, focusable: "false", style: { display: "block", flexShrink: 0 } };
  if (name === "sound") {
    return (
      <svg {...common}>
        <path d={FILL.speaker} fill={color} />
        <path d={STROKE.sound} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (FILL[name]) {
    return (
      <svg {...common}>
        <path d={FILL[name]} fill={color} stroke={color} strokeWidth="1.2" strokeLinejoin="round" fillRule="evenodd" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d={STROKE[name] || ""} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Remplace les ⭐ d'un texte par la vraie icône étoile.
export function WithStars({ children, size = 18, color = "#F2A900" }) {
  const parts = React.Children.toArray(children).flatMap((c, i) =>
    typeof c === "string"
      ? c.split("⭐").flatMap((t, k, arr) => (k < arr.length - 1 ? [t, <Icon key={`s${i}-${k}`} name="star" size={size} color={color} />] : [t]))
      : [c]
  );
  return (
    <span className="inline-flex items-center gap-1">
      {parts.map((p, i) => (typeof p === "string" ? <span key={i}>{p}</span> : p))}
    </span>
  );
}
