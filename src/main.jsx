import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/amiri/arabic-400.css";
import "@fontsource/amiri/arabic-700.css";
import "@fontsource/fredoka/latin-500.css";
import "@fontsource/fredoka/latin-600.css";
import "@fontsource/fredoka/latin-700.css";
import "./index.css";
import App from "./App.jsx";

import { sfx } from "./sfx.js";
import "./mobile.css";

document.addEventListener(
  "click",
  (e) => {
    if (e.target.closest && e.target.closest("button")) sfx.tap();
  },
  true
);

createRoot(document.getElementById("root")).render(<App />);

// Appli web installable (iPhone, ordinateur) : mode hors ligne. Pas dans l'appli Android/iOS native.
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol) && !(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform())) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
