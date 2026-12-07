import React, { useMemo, useState } from "react";
import { LETTERS } from "./data.js";
import { STICKERS } from "./stickers.js";
import { STORIES } from "./stories.js";
import { THEMES } from "./themes.js";
import { SURAHS } from "./surahs.js";
import { AVATARS, challengeOfDay, deleteProfileData, starsOf, today, unlockedOf, useProfiles, useStore } from "./store.js";
import { Avatar } from "./Profiles.jsx";
import { deleteVoice, getVoice, listVoices, saveVoice, startRecording } from "./voices.js";
import Icon from "./Icons.jsx";
import Art from "./Art.jsx";
import { BackButton, Screen, shuffle } from "./ui.jsx";
import Fiches from "./Fiches.jsx";
import Guide from "./Guide.jsx";
import { MOMENTS, momentVoiceId } from "./Moments.jsx";
import { sfxEnabled, setSfxEnabled } from "./sfx.js";

const LIMITS = [0, 10, 15, 20, 30, 45, 60];

// Petite question de calcul : un enfant de 3 à 5 ans ne sait pas y répondre.
export function Gate({ onPass, onCancel }) {
  const [tries, setTries] = useState(0);
  const q = useMemo(() => {
    const a = 6 + Math.floor(Math.random() * 4);
    const b = 6 + Math.floor(Math.random() * 4);
    const good = a * b;
    const bad = new Set();
    while (bad.size < 3) {
      const d = good + (Math.floor(Math.random() * 11) - 5) * (Math.random() < 0.5 ? 1 : 2);
      if (d !== good && d > 0) bad.add(d);
    }
    return { a, b, good, options: shuffle([good, ...bad]) };
  }, [tries]);

  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-6 p-6 text-center" style={{ background: "#FFF7E6" }}>
      <div className="text-3xl" aria-hidden>
        🔒
      </div>
      <div className="text-xl font-black" style={{ color: "#3b2a1a" }}>
        Espace réservé aux parents
      </div>
      <div className="text-2xl font-black" style={{ color: "#7449C9" }}>
        {q.a} × {q.b} = ?
      </div>
      <div className="grid grid-cols-2 gap-3 w-full" style={{ maxWidth: 320 }}>
        {q.options.map((o) => (
          <button
            key={o}
            onClick={() => (o === q.good ? onPass() : setTries((t) => t + 1))}
            className="pop rounded-2xl bg-white py-4 text-3xl font-black"
            style={{ boxShadow: "0 5px 0 #e8d9b8", color: "#3b2a1a" }}
          >
            {o}
          </button>
        ))}
      </div>
      <button onClick={onCancel} className="pop rounded-full px-6 py-3 font-black" style={{ color: "#8a7a5c" }}>
        Annuler
      </button>
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="rounded-3xl bg-white p-4 flex flex-col gap-3" style={{ boxShadow: "0 4px 0 #e8d9b8" }}>
      <div className="font-black" style={{ color: "#7449C9" }}>
        {title}
      </div>
      {children}
    </div>
  );
}

function Row({ label, value, total }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex-1 text-sm font-bold" style={{ color: "#3b2a1a" }}>
        {label}
      </span>
      <div className="rounded-full overflow-hidden" style={{ width: 90, height: 10, background: "#f1e6cd" }}>
        <div style={{ width: `${Math.min(100, (value / total) * 100)}%`, height: "100%", background: "#3DBE6B" }} />
      </div>
      <span className="text-sm font-black w-12 text-right" style={{ color: "#8a7a5c" }}>
        {value}/{total}
      </span>
    </div>
  );
}

function VoiceCard() {
  const items = [
    ...STORIES.map((s) => ({ ...s, group: "Histoires du soir" })),
    ...THEMES.flatMap((t) => t.items.map((s) => ({ ...s, group: t.title }))),
    ...MOMENTS.flatMap((mo) => mo.steps.map((st, i) => ({ id: momentVoiceId(mo, i), title: "Petit moment : " + mo.title + (mo.steps.length > 1 ? " " + (i + 1) : ""), group: "Les petits moments (dis la formule en arabe)" }))),
  ];
  const [have, setHave] = useState([]);
  const [rec, setRec] = useState(null); // { id, ctl, t }
  const [err, setErr] = useState("");
  const [open, setOpen] = useState(false);
  const player = React.useRef(null);
  const tick = React.useRef(null);

  React.useEffect(() => {
    listVoices().then(setHave);
    return () => {
      clearInterval(tick.current);
      player.current?.pause();
    };
  }, []);

  const start = async (id) => {
    setErr("");
    try {
      const ctl = await startRecording();
      setRec({ id, ctl, t: 0 });
      clearInterval(tick.current);
      tick.current = setInterval(() => setRec((r) => (r ? { ...r, t: r.t + 1 } : r)), 1000);
    } catch {
      setErr("Le micro est refusé. Autorise-le dans les réglages de l'appareil, puis réessaie.");
    }
  };
  const stop = async () => {
    clearInterval(tick.current);
    const { id, ctl } = rec;
    const blob = await ctl.stop();
    setRec(null);
    if (blob.size > 800) {
      await saveVoice(id, blob);
      setHave(await listVoices());
    }
  };
  const play = async (id) => {
    const v = await getVoice(id);
    if (!v) return;
    player.current?.pause();
    player.current = new Audio(URL.createObjectURL(v.blob));
    player.current.play().catch(() => {});
  };
  const remove = async (id) => {
    await deleteVoice(id);
    setHave(await listVoices());
  };
  const mmss = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;

  return (
    <Card title="Voix de Papa et Maman">
      <div className="text-sm font-bold" style={{ color: "#3b2a1a" }}>
        Lis une histoire à voix haute : l'enfant l'entendra avec ta voix, même quand tu n'es pas là. Rien n'est envoyé, l'enregistrement reste sur cet appareil.
      </div>
      <button onClick={() => setOpen(!open)} className="pop rounded-full px-4 py-3 font-black self-start" style={{ background: "#FFE3DA", color: "#C2461F" }}>
        {open ? "Masquer la liste" : `Enregistrer (${have.filter((k) => items.some((i) => i.id === k)).length}/${items.length} faites)`}
      </button>
      {err && (
        <div className="text-sm font-bold" style={{ color: "#C2461F" }}>
          {err}
        </div>
      )}
      {open && (
        <div className="flex flex-col gap-2">
          {items.map((it) => {
            const done = have.includes(it.id);
            const mine = rec && rec.id === it.id;
            return (
              <div key={it.id} className="rounded-2xl p-3 flex items-center gap-2" style={{ background: done ? "#EEF9F2" : "#FFF7E6" }}>
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-black truncate" style={{ color: "#3b2a1a" }}>
                    {it.title}
                  </span>
                  <span className="block text-xs font-bold" style={{ color: "#8a7a5c" }}>
                    {mine ? `● Enregistrement ${mmss(rec.t)}` : done ? "Voix enregistrée" : it.group}
                  </span>
                </span>
                {mine ? (
                  <button onClick={stop} aria-label="Arrêter l'enregistrement" className="pop rounded-full flex items-center justify-center" style={{ width: 44, height: 44, background: "#E2553A", color: "#fff" }}>
                    <Icon name="stop" size={22} color="#fff" />
                  </button>
                ) : (
                  <>
                    {done && (
                      <>
                        <button onClick={() => play(it.id)} aria-label={`Écouter ${it.title}`} className="pop rounded-full flex items-center justify-center" style={{ width: 40, height: 40, background: "#D6F3EE", color: "#1E9C87" }}>
                          <Icon name="play" size={20} />
                        </button>
                        <button onClick={() => remove(it.id)} aria-label={`Supprimer la voix de ${it.title}`} className="pop rounded-full flex items-center justify-center" style={{ width: 40, height: 40, background: "#f1e6cd", color: "#8a7a5c" }}>
                          <Icon name="trash" size={20} width={2.6} />
                        </button>
                      </>
                    )}
                    <button disabled={!!rec} onClick={() => start(it.id)} aria-label={`${done ? "Réenregistrer" : "Enregistrer"} ${it.title}`} className="pop rounded-full flex items-center justify-center" style={{ width: 44, height: 44, background: "#FF7A5C", color: "#fff", opacity: rec ? 0.4 : 1 }}>
                      <Icon name="mic" size={22} color="#fff" />
                    </button>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}

export default function Parent({ onClose, usage, addTime, locked }) {
  const { s, update, reset } = useStore();
  const { profiles, setProfiles, pid, current } = useProfiles();
  const [delId, setDelId] = useState(null);
  const patch = (id, change) => setProfiles({ ...profiles, list: profiles.list.map((x) => (x.id === id ? { ...x, ...change } : x)) });
  const addChild = () => {
    const used = new Set(profiles.list.map((x) => x.avatar));
    const avatar = AVATARS.find((x) => !used.has(x)) || "lion";
    setProfiles({ ...profiles, list: [...profiles.list, { id: "p" + Date.now().toString(36), name: "Enfant " + (profiles.list.length + 1), avatar }] });
  };
  const removeChild = (id) => {
    deleteProfileData(id);
    setProfiles({ ...profiles, list: profiles.list.filter((x) => x.id !== id) });
    setDelId(null);
  };
  const [confirm, setConfirm] = useState(false);
  const [sfxOn, setSfxOn] = useState(sfxEnabled());
  const min = Math.floor(usage().sec / 60);

  return (
    <Screen bg="#FFF7E6">
      <div className="flex items-center justify-between">
        <BackButton onClick={onClose} label="Fermer l'espace parent" icon="✖️" />
        <div className="text-xl font-black" style={{ color: "#3b2a1a" }}>
          Espace parent
        </div>
        <div style={{ width: 64 }} />
      </div>

      <div className="flex flex-col gap-4 overflow-y-auto pb-8">
        <div className="font-black text-lg pt-2" style={{ color: "#252d4d" }}>Mon enfant</div>
        <Card title="Les enfants">
          {profiles.list.map((c) => (
            <div key={c.id} className="rounded-2xl p-3 flex flex-col gap-2" style={{ background: c.id === pid ? "#EEF9F2" : "#FFF7E6" }}>
              <div className="flex items-center gap-3">
                <Avatar name={c.avatar} size={52} />
                <input
                  id={"name-" + c.id}
                  value={c.name}
                  maxLength={14}
                  onChange={(e) => patch(c.id, { name: e.target.value })}
                  aria-label="Prénom de l'enfant"
                  className="flex-1 min-w-0 rounded-xl px-3 py-2 font-black"
                  style={{ background: "#fff", color: "#3b2a1a", border: "2px solid #e8d9b8" }}
                />
                {c.id !== pid && profiles.list.length > 1 &&
                  (delId === c.id ? (
                    <button onClick={() => removeChild(c.id)} className="pop rounded-full px-3 py-2 text-sm font-black" style={{ background: "#E2553A", color: "#fff" }}>
                      Effacer ?
                    </button>
                  ) : (
                    <button onClick={() => setDelId(c.id)} aria-label="Supprimer cet enfant" className="pop rounded-full px-3 py-2" style={{ background: "#f1e6cd" }}>
                      🗑️
                    </button>
                  ))}
              </div>
              <div className="flex gap-1.5 flex-wrap">
                {AVATARS.map((av) => (
                  <button
                    key={av}
                    onClick={() => patch(c.id, { avatar: av })}
                    aria-label={"Avatar " + av}
                    className="pop rounded-full bg-white flex items-center justify-center"
                    style={{ width: 40, height: 40, outline: c.avatar === av ? "3px solid #7449C9" : "none" }}
                  >
                    <Art name={av} size={30} />
                  </button>
                ))}
              </div>
              {c.id === pid && (
                <div className="text-xs font-bold" style={{ color: "#1E9C87" }}>
                  En train de jouer
                </div>
              )}
            </div>
          ))}
          <button onClick={addChild} className="pop rounded-full px-4 py-3 font-black self-start" style={{ background: "#E9E0FA", color: "#6238B8" }}>
            + Ajouter un enfant
          </button>
        </Card>

        <Card title="Temps de jeu par jour">
          <div className="flex flex-wrap gap-2">
            {LIMITS.map((l) => (
              <button
                key={l}
                onClick={() => update((p) => ({ ...p, limitMin: l }))}
                className="pop rounded-full px-4 py-2 font-black"
                style={{
                  background: s.limitMin === l ? "#7449C9" : "#f1e6cd",
                  color: s.limitMin === l ? "#fff" : "#8a7a5c",
                }}
              >
                {l === 0 ? "Sans limite" : `${l} min`}
              </button>
            ))}
          </div>
          <div className="text-sm font-bold" style={{ color: "#8a7a5c" }}>
            Aujourd'hui : {min} min{locked ? " — limite atteinte" : ""}
          </div>
          {s.limitMin > 0 && (
            <button
              onClick={() => addTime(10)}
              className="pop rounded-full px-4 py-3 font-black self-start"
              style={{ background: "#D6F3EE", color: "#1E9C87" }}
            >
              + 10 minutes aujourd'hui
            </button>
          )}
        </Card>

        <Card title={"Progression de " + current.name}>
          <Row label="Lettres découvertes" value={s.letters.length} total={LETTERS.length} />
          <Row label="Lettres écrites au doigt" value={s.traces.length} total={LETTERS.length} />
          <Row label="Histoires et leçons lues" value={s.stories.length} total={STORIES.length + THEMES.reduce((n, t) => n + t.items.length, 0)} />
          <Row label="Sourates écoutées" value={s.surahs.length} total={SURAHS.length} />
          <Row label="Autocollants" value={unlockedOf(s)} total={STICKERS.length} />
          <div className="text-sm font-bold" style={{ color: "#8a7a5c" }}>
            ⭐ {starsOf(s)} étoiles gagnées
          </div>
        </Card>

        <Card title="Défi du jour (Alifou)">
          <div className="text-sm font-bold" style={{ color: "#3b2a1a" }}>
            Aujourd'hui : {challengeOfDay()}
          </div>
          {s.alifou.challenge === today() ? (
            <div className="font-black" style={{ color: "#1E9C87" }}>
              ✅ Validé, 2 étoiles offertes
            </div>
          ) : (
            <button
              onClick={() => update((p) => ({ ...p, bonus: p.bonus + 2, alifou: { ...p.alifou, challenge: today() } }))}
              className="pop rounded-full px-4 py-3 font-black self-start"
              style={{ background: "#FFF0C2", color: "#8F6600" }}
            >
              Mon enfant l'a fait ✅
            </button>
          )}
          <div className="text-sm font-bold" style={{ color: "#8a7a5c" }}>
            Série d'Alifou : {s.alifou.streak + (s.alifou.done.length >= 3 ? 1 : 0)} jour(s) de suite (3 habitudes sur 4 minimum).
          </div>
        </Card>

        <div className="font-black text-lg pt-2" style={{ color: "#252d4d" }}>À faire ensemble</div>
        <Card title="Mode d'emploi pas à pas">
          <Guide />
        </Card>

        <VoiceCard />

        <Card title="À faire ensemble (fiches parent)">
          <Fiches />
        </Card>

        <div className="font-black text-lg pt-2" style={{ color: "#252d4d" }}>Réglages</div>
        <Card title="Sons d'effets">
          <button
            onClick={() => {
              setSfxEnabled(!sfxOn);
              setSfxOn(!sfxOn);
            }}
            className="pop rounded-full px-4 py-3 font-black self-start"
            style={{ background: sfxOn ? "#D6F3EE" : "#f1e6cd", color: sfxOn ? "#1E9C87" : "#8a7a5c" }}
          >
            {sfxOn ? "🔊 Activés" : "🔇 Coupés"}
          </button>
        </Card>

        <Card title="Vie privée">
          <div className="text-sm font-bold" style={{ color: "#3b2a1a" }}>
            Aucune publicité, aucun compte, aucune donnée envoyée. Tout reste sur cet appareil.
          </div>
        </Card>

        <Card title="Recommencer à zéro">
          {confirm ? (
            <div className="flex gap-3">
              <button
                onClick={() => {
                  reset();
                  setConfirm(false);
                }}
                className="pop rounded-full px-4 py-3 font-black"
                style={{ background: "#E2553A", color: "#fff" }}
              >
                Oui, tout effacer
              </button>
              <button onClick={() => setConfirm(false)} className="pop rounded-full px-4 py-3 font-black" style={{ background: "#f1e6cd", color: "#8a7a5c" }}>
                Non
              </button>
            </div>
          ) : (
            <button
              onClick={() => setConfirm(true)}
              className="pop rounded-full px-4 py-3 font-black self-start"
              style={{ background: "#f1e6cd", color: "#8a7a5c" }}
            >
              Effacer la progression
            </button>
          )}
        </Card>

      </div>
    </Screen>
  );
}
