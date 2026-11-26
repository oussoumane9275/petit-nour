import React from "react";

// Dessins dans public/art/<nom>.png. Si pas de dessin, on retombe sur l'emoji.
export default function Art({ name, emoji, size = 170 }) {
  if (!name) {
    return (
      <span style={{ fontSize: size * 0.62, lineHeight: 1 }} aria-hidden>
        {emoji}
      </span>
    );
  }
  return (
    <img
      src={`art/${name}.png`}
      alt=""
      aria-hidden
      draggable={false}
      style={{ width: size, height: size, objectFit: "contain", filter: "drop-shadow(0 6px 6px #0004)" }}
    />
  );
}
