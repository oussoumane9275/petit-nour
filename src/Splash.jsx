import React, { useEffect, useState } from "react";

// Écran de lancement : logo et icône 3D des trois enfants de dos sur le croissant (~2 s).
// On peut le passer d'un toucher. Aucun personnage avec visage, aucune vidéo.
export default function Splash({ onDone }) {
  const [out, setOut] = useState(false);
  const reduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  useEffect(() => {
    const ts = [setTimeout(() => setOut(true), reduced ? 900 : 1900), setTimeout(onDone, reduced ? 1100 : 2400)];
    return () => ts.forEach(clearTimeout);
  }, []);
  return (
    <button
      onClick={() => {
        setOut(true);
        setTimeout(onDone, 250);
      }}
      aria-label="Passer l'écran de lancement"
      className="absolute inset-0 z-50 overflow-hidden flex flex-col items-center justify-center gap-6"
      style={{ background: "#000467", opacity: out ? 0 : 1, transition: "opacity .45s ease" }}
    >
      <img src="brand/icone.webp" alt="" style={{ width: "min(46vw,230px)", borderRadius: "22%", boxShadow: "0 12px 40px #0008", animation: reduced ? "none" : "fadeUp .8s ease both" }} />
      <div className="text-5xl font-bold" style={{ color: "#fff2cf", letterSpacing: "-1px", animation: reduced ? "none" : "fadeUp .8s .25s ease both" }}>
        <span style={{ color: "#ffcb83" }}>Petit</span> Nour
      </div>
    </button>
  );
}
