// Voix des parents : enregistrées dans l'appareil (IndexedDB), jamais envoyées nulle part.
const DB = "petitnour-voices";
const STORE = "voices";

function open() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) return reject(new Error("pas de stockage"));
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

const run = (mode, fn) =>
  open().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, mode);
        const req = fn(tx.objectStore(STORE));
        tx.oncomplete = () => resolve(req && req.result);
        tx.onerror = () => reject(tx.error);
      })
  );

export const saveVoice = (id, blob) => run("readwrite", (s) => s.put({ blob, ts: Date.now() }, id));
export const getVoice = (id) => run("readonly", (s) => s.get(id)).catch(() => undefined);
export const deleteVoice = (id) => run("readwrite", (s) => s.delete(id));
export const listVoices = () => run("readonly", (s) => s.getAllKeys()).then((k) => k || []).catch(() => []);

// Enregistreur : renvoie { stop() -> Promise<Blob> }
export async function startRecording() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const types = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", ""];
  const type = types.find((t) => !t || (window.MediaRecorder && MediaRecorder.isTypeSupported(t)));
  const rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
  const chunks = [];
  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  rec.start(250);
  return {
    stop: () =>
      new Promise((resolve) => {
        rec.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          resolve(new Blob(chunks, { type: rec.mimeType || "audio/webm" }));
        };
        rec.stop();
      }),
  };
}
