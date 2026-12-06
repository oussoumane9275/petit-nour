import React, { useEffect, useRef, useState } from "react";
import { playSound, sayFr, stopSound } from "./sound.js";
import { sfx } from "./sfx.js";
import { CHALLENGES, HABITS, challengeOfDay, streakShown, today, useStore } from "./store.js";
import { BackButton, Sky, raised } from "./ui.jsx";
import Icon from "./Icons.jsx";
import LionSprite from "./LionSprite.jsx";
import Art from "./Art.jsx";

const BISMILLAH = "بِسْمِ اللَّه";
const ALHAMDULILLAH = "الحَمْدُ لِلَّه";
const SALAM = "السَّلَامُ عَلَيْكُم";

function Bubble({ children }) {
  return (
    <div
      className="relative rounded-3xl px-5 py-3 text-center font-black"
      style={{ background: "#fff", color: "#3b2a1a", boxShadow: "0 5px 0 #0002", fontSize: 19, lineHeight: 1.25, maxWidth: 300 }}
    >
      {children}
      <span
        aria-hidden
        style={{ position: "absolute", left: "50%", bottom: -10, marginLeft: -10, width: 0, height: 0, borderLeft: "10px solid transparent", borderRight: "10px solid transparent", borderTop: "12px solid #fff" }}
      />
    </div>
  );
}

function Big({ onClick, children, bg = "#FFC93C", color = "#3b2a1a", pulse, label, disabled }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      disabled={disabled}
      className={`pop rounded-[28px] flex items-center justify-center gap-2 px-6 py-4 text-xl font-black ${pulse ? "pulse" : ""}`}
      style={{ background: bg, color, boxShadow: "0 6px 0 #0003", opacity: disabled ? 0.45 : 1 }}
    >
      {children}
    </button>
  );
}

export default function Alifou({ goHome }) {
  const { s, update } = useStore();
  const a = s.alifou;
  const [mode, setMode] = useState("menu"); // menu | salam | manger | partager | dormir
  const [msg, setMsg] = useState(null);
  const [bounce, setBounce] = useState(0);
  // étapes internes
  const [said, setSaid] = useState(false);
  const [eaten, setEaten] = useState(false);
  const [split, setSplit] = useState(false);
  const [gave, setGave] = useState(false);
  const [sleeping, setSleeping] = useState(false);
  const timer = useRef(null);
  // pose temporaire (réaction), puis retour à la pose du moment
  const [react, setReact] = useState(null);
  const reactTimer = useRef(null);
  const pulse = (p, ms = 1500) => {
    setReact(p);
    clearTimeout(reactTimer.current);
    reactTimer.current = setTimeout(() => setReact(null), ms);
  };

  useEffect(() => () => {
    clearTimeout(reactTimer.current);
    clearTimeout(timer.current);
    stopSound();
  }, []);

  const done = a.done;
  const count = done.length;
  const streak = streakShown(a);
  const challenge = challengeOfDay();

  const say = (text, ar) => {
    setMsg(text);
    setBounce((n) => n + 1);
    if (ar) playSound({ text: ar });
    else sayFr(text);
  };

  const finish = (id, text) => {
    sfx.good();
    pulse(count === 3 ? "jump" : "laugh", 1500);
    setBounce((n) => n + 1);
    setMsg(text);
    update((p) => {
      if (p.alifou.done.includes(id)) return p;
      const nd = [...p.alifou.done, id];
      const full = nd.length === HABITS.length && !p.alifou.rewarded;
      return { ...p, bonus: full ? p.bonus + 1 : p.bonus, alifou: { ...p.alifou, done: nd, rewarded: p.alifou.rewarded || full } };
    });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setMode("menu");
      setSaid(false);
      setEaten(false);
      setSplit(false);
      setGave(false);
      setMsg(null);
    }, 1600);
  };

  const open = (id) => {
    stopSound();
    setMode(id);
    setSaid(false);
    setEaten(false);
    setSplit(false);
    setGave(false);
    if (id === "salam") say("Dis Salam à Alifou !");
    if (id === "manger") say("J'ai faim ! Qu'est-ce qu'on dit avant de manger ?");
    if (id === "partager") say("Piou a faim aussi. On partage ?");
    if (id === "dormir") say("Je suis fatigué… on dit Bismillah et on dort ?");
  };

  const pose =
    react ||
    (sleeping ? "sleep" : mode === "dormir" && said ? "blink" : mode === "manger" && eaten ? "eat" : mode === "salam" ? "wave" : mode === "menu" && count >= 4 ? "clap" : "idle");

  const mood = count >= 4 ? "Je suis super content !" : count >= 2 ? "Je me sens bien !" : "Viens, on s'occupe de moi ?";

  // ---------- étapes de chaque habitude ----------
  const eat = (food) => {
    if (!said) {
      sfx.bad();
      pulse("surprised", 1600);
      say("Attends ! D'abord on dit Bismillah.");
      return;
    }
    if (eaten) return;
    sfx.good();
    setEaten(true);
    setBounce((n) => n + 1);
    setMsg("Miam ! C'est délicieux. Et après, on dit quoi ?");
    sayFr("Miam ! C'est délicieux. Et après, on dit quoi ?");
  };

  const settings = {
    salam: (
      <Big pulse onClick={() => { playSound({ text: SALAM }); finish("salam", "Wa alaykum salam ! Bonne journée !"); }} label="Dire Salam">
        <Art name="boy-wave" size={34} /> Salam !
      </Big>
    ),
    manger: (
      <div className="flex flex-col items-center gap-4 w-full">
        <div className="flex gap-4 items-center justify-center">
          {!eaten &&
            ["apple", "banana"].map((f) => (
              <button key={f} onClick={() => eat(f)} aria-label={f === "apple" ? "Pomme" : "Banane"} className="pop rounded-3xl bg-white p-2" style={{ boxShadow: "0 5px 0 #0002" }}>
                <Art name={f} size={80} />
              </button>
            ))}
        </div>
        <div className="flex gap-3 flex-wrap justify-center">
          <Big
            pulse={!said}
            bg="#2F7BE0"
            color="#fff"
            disabled={said}
            onClick={() => {
              setSaid(true);
              playSound({ text: BISMILLAH });
              setMsg("Bismillah ! Maintenant je peux manger.");
              setBounce((n) => n + 1);
            }}
            label="Dire Bismillah"
          >
            <Art name="apple" size={32} /> Bismillah
          </Big>
          {eaten && (
            <Big
              pulse
              bg="#3DBE6B"
              color="#fff"
              onClick={() => {
                playSound({ text: ALHAMDULILLAH });
                finish("manger", "Alhamdulillah ! Merci Allah !");
              }}
              label="Dire Alhamdulillah"
            >
              <Art name="heart" size={30} /> Alhamdulillah
            </Big>
          )}
        </div>
      </div>
    ),
    partager: (
      <div className="flex items-center justify-center gap-6">
        {!split ? (
          <button onClick={() => { sfx.good(); setSplit(true); pulse("clap", 1600); say("On coupe en deux : un morceau pour moi, un pour Piou !"); }} aria-label="Couper la pomme en deux" className="pop rounded-3xl bg-white p-3 pulse" style={{ boxShadow: "0 5px 0 #0002" }}>
            <Art name="apple" size={100} />
          </button>
        ) : (
          <>
            <div className="rounded-3xl bg-white p-2" style={{ boxShadow: "0 5px 0 #0002" }}>
              <Art name="apple" size={64} />
            </div>
            <button
              onClick={() => {
                if (gave) return;
                setGave(true);
                finish("partager", "Merci Alifou ! Quand on partage, on est deux fois plus content.");
              }}
              aria-label="Donner à Piou"
              className="pop rounded-3xl bg-white p-2 pulse"
              style={{ boxShadow: "0 5px 0 #0002" }}
            >
              <Art name="bird" size={110} />
            </button>
          </>
        )}
      </div>
    ),
    dormir: (
      <div className="flex gap-3 flex-wrap justify-center">
        <Big
          pulse={!said}
          bg="#2F7BE0"
          color="#fff"
          disabled={said}
          onClick={() => {
            setSaid(true);
            playSound({ text: BISMILLAH });
            setMsg("Bismillah… Allah me protège.");
          }}
          label="Dire Bismillah"
        >
          <Art name="moon" size={30} /> Bismillah
        </Big>
        {said && (
          <Big
            pulse
            bg="#3F3278"
            color="#FFE9B8"
            onClick={() => {
              setSleeping(true);
              sfx.star();
              sayFr("Bonne nuit Alifou");
              clearTimeout(timer.current);
              timer.current = setTimeout(() => {
                setSleeping(false);
                finish("dormir", "Bonne nuit, Alifou !");
              }, 3200);
            }}
            label="Mettre Alifou au lit"
          >
            <Art name="star-smile" size={30} /> Dormir
          </Big>
        )}
      </div>
    ),
  };

  return (
    <div className="relative h-full flex flex-col overflow-hidden" style={{ background: "linear-gradient(#6FCBF5 0%, #BDEBFF 40%, #8CCF6E 40%)" }}>
      <Sky height="40%" />
      {/* barre du haut */}
      <div className="flex items-center justify-between px-4 gap-2 shrink-0" style={{ paddingTop: "max(14px, env(safe-area-inset-top))" }}>
        <BackButton onClick={() => (mode === "menu" ? goHome() : (clearTimeout(timer.current), setMode("menu"), setMsg(null)))} label="Retour" icon={mode === "menu" ? "🏠" : "⬅️"} />
        <div className="flex items-center gap-2">
          {streak > 0 && (
            <span className="rounded-full px-3 py-2 text-lg font-black" style={{ background: "#FFF0C2", color: "#B07F00", boxShadow: "0 4px 0 #0002" }} aria-label={`${streak} jours de suite`}>
              <span className="inline-flex items-center gap-1"><Icon name="fire" size={20} color="#F2740A" /> {streak}</span>
            </span>
          )}
          <span className="flex gap-1 rounded-full px-3 py-2" style={{ background: "#ffffff", boxShadow: "0 4px 0 #0002" }} aria-label={`${count} habitudes sur ${HABITS.length}`}>
            {HABITS.map((h) => (
              <span key={h.id} style={{ opacity: done.includes(h.id) ? 1 : 0.9, filter: done.includes(h.id) ? "none" : "drop-shadow(0 1px 0 #0003)" }}>
                <Icon name="heart" size={22} color={done.includes(h.id) ? "#FF5A7A" : "#D3DDE8"} />
              </span>
            ))}
          </span>
        </div>
      </div>

      {/* Alifou */}
      <div className="flex-1 min-h-0 flex flex-col items-center justify-center gap-3 px-4">
        <Bubble>{msg || mood}</Bubble>
        <div className="relative">
          <LionSprite pose={pose} size={mode === "menu" ? 220 : 170} />
          {streak >= 3 && (
            <span aria-hidden className="absolute left-1/2 -translate-x-1/2" style={{ top: -22, fontSize: 44 }}>
              👑
            </span>
          )}
        </div>
      </div>

      {/* zone d'actions */}
      <div className="shrink-0 px-4 pb-6 pt-5 flex flex-col items-center gap-3" style={{ background: "#FFF7E6", borderRadius: "36px 36px 0 0", boxShadow: "0 -5px 0 #0001", minHeight: 250 }}>
        {mode === "menu" ? (
          <>
            <div className="grid grid-cols-2 gap-3 w-full">
              {HABITS.map((h) => {
                const ok = done.includes(h.id);
                return (
                  <button
                    key={h.id}
                    onClick={() => open(h.id)}
                    aria-label={h.label}
                    className="press rounded-3xl flex items-center gap-3 px-3 py-3 text-left relative"
                    style={{ ...raised(ok ? "#BFEBDD" : h.bg, 5), color: "#3b2a1a" }}
                  >
                    <Art name={h.art} size={46} />
                    <span className="font-bold leading-tight">{h.label}</span>
                    {ok && (
                      <span className="absolute top-1.5 right-2 text-sm" aria-label="Fait">
                        ✅
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="w-full rounded-2xl px-4 py-3 flex items-start gap-3" style={{ background: "#FFF0C2", color: "#6b4b00" }}>
              <span style={{ fontSize: 26 }} aria-hidden>
                {a.challenge === today() ? "🌟" : "🎯"}
              </span>
              <span className="text-sm font-bold leading-snug">
                <b>Défi du jour avec Papa ou Maman :</b> {challenge}
                {a.challenge === today() && <b> — réussi, bravo !</b>}
              </span>
            </div>
          </>
        ) : (
          settings[mode]
        )}
      </div>

      {/* nuit */}
      {sleeping && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 text-center bounce-in" style={{ background: "#1B1F45f2", color: "#FFE9B8" }}>
          <Art name="moon" size={150} />
          <div className="text-3xl font-black">Bonne nuit, Alifou…</div>
          <div className="text-4xl" aria-hidden>
            💤
          </div>
        </div>
      )}
    </div>
  );
}
