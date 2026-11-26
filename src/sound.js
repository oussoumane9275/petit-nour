let current = null;

export function stopSound() {
  if (current) {
    current.onerror = null;
    current.pause();
    current = null;
  }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

function speak(text) {
  if (!text || !("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ar-SA";
  u.rate = 0.7;
  window.speechSynthesis.speak(u);
}

export function playSound({ audio, text }) {
  stopSound();
  if (audio) {
    const a = new Audio(audio);
    current = a;
    let fallen = false;
    const fallback = () => {
      if (fallen || current !== a) return;
      fallen = true;
      speak(text);
    };
    a.onerror = fallback;
    a.play().catch(fallback);
  } else {
    speak(text);
  }
}

export function audioAvailable(url) {
  return fetch(url, { method: "HEAD" })
    .then((r) => r.ok && /audio|ogg|mpeg|octet-stream/.test(r.headers.get("content-type") || ""))
    .catch(() => false);
}
