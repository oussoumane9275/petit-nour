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

// Consigne parlée en français ; enchaîne ensuite (même si la voix n'est pas disponible).
export function sayFr(text, then) {
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    then && then();
  };
  if (!text || !("speechSynthesis" in window)) return finish();
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "fr-FR";
    u.rate = 0.9;
    u.onend = finish;
    u.onerror = finish;
    window.speechSynthesis.speak(u);
    setTimeout(finish, 3500);
  } catch {
    finish();
  }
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
