import React, { useEffect, useState } from "react";

// Centre une lettre arabe sur sa forme dessinée (points et queues compris),
// pas sur sa boîte de texte, qui la fait paraître décalée.
const cache = new Map();

function measure(ch) {
  if (cache.has(ch)) return cache.get(ch);
  const S = 200;
  const ctx = document.createElement("canvas").getContext("2d");
  ctx.font = `700 ${S}px Amiri`;
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";
  const m = ctx.measureText(ch);
  const fa = m.fontBoundingBoxAscent;
  const fd = m.fontBoundingBoxDescent;
  const baseline = (S - (fa + fd)) / 2 + fa; // ligne de base dans une boîte line-height:1
  const inkCy = baseline + (m.actualBoundingBoxDescent - m.actualBoundingBoxAscent) / 2;
  const inkCx = (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2;
  const res = { dx: (m.width / 2 - inkCx) / S, dy: (S / 2 - inkCy) / S };
  cache.set(ch, res);
  return res;
}

export default function Glyph({ ch, size, color }) {
  const [, setReady] = useState(0);
  useEffect(() => {
    let alive = true;
    document.fonts.load(`700 40px Amiri`, ch).then(() => {
      cache.delete(ch);
      alive && setReady((n) => n + 1);
    });
    return () => {
      alive = false;
    };
  }, [ch]);
  const { dx, dy } = measure(ch);
  return (
    <span
      className="ar"
      style={{
        display: "inline-block",
        fontSize: size,
        lineHeight: 1,
        color,
        transform: `translate(${(dx * size).toFixed(1)}px, ${(dy * size).toFixed(1)}px)`,
      }}
    >
      {ch}
    </span>
  );
}
