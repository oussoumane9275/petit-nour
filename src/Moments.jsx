import React, { useState } from "react";
import { Btn, Page, Tile, raised } from "./ui.jsx";
import Icon from "./Icons.jsx";
import Art from "./Art.jsx";
import LionSprite from "./LionSprite.jsx";
import { Gate } from "./Parent.jsx";
import { playSound, stopSound } from "./sound.js";
import { getVoice } from "./voices.js";
import { sfx } from "./sfx.js";

// Trois routines du quotidien : écouter, répéter, puis le faire pour de vrai, hors de l'écran.
// Les références sont à lire par le parent (bouton « Parent ») : une explication pour l'enfant n'est pas une traduction littérale.
export const momentVoiceId = (m, i) => `moment-${m.id}-${i}`;

export const MOMENTS = [
  {
    id: "table",
    title: "À table",
    color: "#FF7A5C",
    art: "apple",
    steps: [
      {
        ar: "بِسْمِ اللَّه",
        say: "بِسْمِ اللَّه",
        child: "Avant de manger, on dit le nom d'Allah.",
        fr: "Bismillah",
        gesture: "Assieds-toi à table. Dis Bismillah avec Papa ou Maman, puis mange.",
      },
      {
        ar: "الحَمْدُ لِلَّه",
        say: "الحَمْدُ لِلَّه",
        child: "Après avoir mangé, on dit merci à Allah.",
        fr: "Alhamdulillah",
        gesture: "Quand tu as fini, dis Alhamdulillah. Qu'est-ce que tu aimerais partager ?",
      },
    ],
    parent: [
      "Avant de manger : « Bismillah » (« Au nom d'Allah », ce n'est pas « merci Allah »). Référence : Al-Bukhari 5376.",
      "Après avoir mangé : « Alhamdulillah » (« Louange à Allah » ; « merci Allah » est une explication pour les petits, pas la traduction littérale). C'est une version courte : la formule complète existe aussi et peut s'apprendre plus tard. Référence : Muslim 2734a.",
    ],
  },
  {
    id: "coucher",
    title: "Au coucher",
    color: "#4B52C9",
    art: "moon",
    steps: [
      {
        ar: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
        say: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
        child: "Avant de dormir, on dit une petite invocation à Allah.",
        fr: "Bismika Allahumma amutu wa ahya",
        gesture: "Mets-toi au lit. Dis l'invocation tout doucement avec Papa ou Maman. Bonne nuit !",
      },
    ],
    parent: [
      "Invocation du coucher : « Bismika Allahumma amutu wa ahya » (« En Ton nom, ô Allah, je meurs et je vis »). Pour l'enfant, on peut dire : « je m'endors et je me réveille », comme explication et non comme traduction mot à mot. Références : Al-Bukhari 6324, Coran 39:42.",
      "Les sourates Al-Ikhlas, Al-Falaq et An-Nas : on réunit les paumes, on souffle légèrement dedans et on récite, puis on passe les mains sur le corps en commençant par la tête, le visage et l'avant du corps, trois fois (Al-Bukhari 5017). À présenter comme une découverte, jamais comme une obligation pour un enfant de cet âge.",
    ],
  },
  {
    id: "sortie",
    title: "En sortant",
    color: "#27B89C",
    art: "backpack",
    steps: [
      {
        ar: "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
        say: "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
        child: "Quand on sort de la maison, on demande à Allah de nous guider et de nous protéger.",
        fr: "Bismillah, tawakkaltu 'ala Allah, wa la hawla wa la quwwata illa billah",
        gesture: "Mets tes chaussures. Avant de passer la porte, dis la phrase avec Papa ou Maman. Tu peux répéter le début : Bismillah.",
      },
    ],
    parent: [
      "En sortant : « Bismillah, tawakkaltu 'ala Allah, wa la hawla wa la quwwata illa billah » (« Au nom d'Allah. Je m'en remets à Allah. Il n'y a ni moyen d'agir ni force, si ce n'est par Allah »). Pour l'enfant : « Je fais confiance à Allah et je Lui demande de m'aider ». Référence : Abou Dawoud 5095.",
      "La phrase est longue pour un tout-petit : on peut ne faire répéter que « Bismillah » au début, en précisant que c'est un extrait.",
    ],
  },
];

function StepView({ moment, step, index, total, onNext, onClose }) {
  const [phase, setPhase] = useState(0); // 0 écouter, 1 répéter, 2 le faire pour de vrai
  const c = moment.color;
  const listen = async () => {
    stopSound();
    const v = await getVoice(`moment-${moment.id}-${index}`).catch(() => null);
    if (v && v.blob) {
      const a = new Audio(URL.createObjectURL(v.blob));
      a.play().catch(() => playSound({ text: step.say }));
    } else playSound({ text: step.say });
  };
  const advance = () => {
    stopSound();
    if (phase < 2) setPhase(phase + 1);
    else {
      sfx.star?.();
      onNext();
    }
  };
  const labels = ["1. J'écoute", "2. Je répète", "3. Je le fais pour de vrai"];
  return (
    <div className="absolute inset-0 flex flex-col p-5 gap-4 z-20" style={{ background: "#FFF6E3", paddingTop: "max(20px, env(safe-area-inset-top))" }}>
      <div className="flex items-center justify-between">
        <Btn color="#ffffff" ink={c} size={60} onClick={() => { stopSound(); onClose(); }} label="Fermer">
          <Icon name="close" size={28} width={3.6} />
        </Btn>
        <span className="text-xl font-bold" style={{ color: c }}>{moment.title}{total > 1 ? ` ${index + 1}/${total}` : ""}</span>
        <span style={{ width: 60 }} />
      </div>

      <div className="flex gap-2 justify-center" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span key={i} className="rounded-full" style={{ width: i === phase ? 34 : 12, height: 12, background: i <= phase ? c : c + "33", transition: "all .3s" }} />
        ))}
      </div>
      <div className="text-center text-2xl font-black" style={{ color: c }}>{labels[phase]}</div>

      <button onClick={listen} aria-label="Écouter" className="press relative rounded-[40px] flex flex-col items-center justify-center gap-2 px-4 py-6 flex-1" style={{ ...raised("#ffffff", 8), "--lipc": c + "66", "--glow": c + "33" }}>
        <span className="ar text-center leading-snug" style={{ fontSize: step.ar.length > 30 ? 30 : 46, color: c }} dir="rtl">{step.ar}</span>
        <span className="text-sm font-bold text-center" style={{ color: "#8a7a5c" }}>{step.fr}</span>
        <span className="absolute top-4 right-5" style={{ color: c, opacity: 0.55 }}><Icon name="sound" size={28} /></span>
      </button>

      <div className="rounded-3xl px-4 py-3 text-center text-lg font-bold" style={{ background: c + "1f", color: "#3b2a1a" }}>
        {phase === 0 && step.child}
        {phase === 1 && "Répète doucement avec Papa ou Maman. Tu peux écouter encore."}
        {phase === 2 && step.gesture}
      </div>

      <div className="flex items-center justify-between gap-3">
        <LionSprite size={86} pose={phase === 2 ? "laugh" : "idle"} />
        <Btn pill size={72} color={c} ink="#fff" onClick={advance} label={phase < 2 ? "Suivant" : "C'est fait"} className="flex-1">
          <span className="text-xl">{phase < 2 ? "Suivant" : "C'est fait !"}</span>
          <Icon name={phase < 2 ? "next" : "check"} size={30} width={3.6} />
        </Btn>
      </div>
    </div>
  );
}

function ParentSheet({ moment, onClose }) {
  return (
    <div className="absolute inset-0 z-30 flex flex-col p-5 gap-4 overflow-y-auto" style={{ background: "#FFF6E3", paddingTop: "max(20px, env(safe-area-inset-top))" }}>
      <div className="flex items-center justify-between">
        <Btn color="#ffffff" ink={moment.color} size={60} onClick={onClose} label="Fermer"><Icon name="close" size={28} width={3.6} /></Btn>
        <span className="text-xl font-bold" style={{ color: moment.color }}>Pour les parents : {moment.title}</span>
        <span style={{ width: 60 }} />
      </div>
      {moment.parent.map((t) => (
        <p key={t} className="rounded-3xl bg-white p-4 text-base" style={{ color: "#3b2a1a", boxShadow: "0 4px 0 #0001" }}>{t}</p>
      ))}
      <p className="text-sm font-semibold" style={{ color: "#8a7a5c" }}>
        Une explication pour les petits n'est pas une traduction littérale. Ces contenus sont à faire relire par un imam ou un enseignant.
      </p>
    </div>
  );
}

export default function Moments({ goHome, go }) {
  const [open, setOpen] = useState(null);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(null);
  const [asking, setAsking] = useState(null);
  const [sheet, setSheet] = useState(null);
  const m = MOMENTS.find((x) => x.id === open);

  const start = (id) => { setStep(0); setDone(null); setOpen(id); };
  const next = () => {
    if (step + 1 < m.steps.length) setStep(step + 1);
    else { setDone(m.id); setOpen(null); }
  };

  return (
    <div className="relative h-full">
      <Page title="Les petits moments" color="#16806E" onBack={goHome}>
        <div className="grid grid-cols-2 gap-4 pb-4">
          {MOMENTS.map((x, i) => (
            <div key={x.id} className="flex flex-col gap-2">
              <Tile index={i} color={x.color} label={x.title} art={<Art name={x.art} size={96} />} onClick={() => start(x.id)} done={done === x.id} />
              <button onClick={() => setAsking(x.id)} className="press rounded-full py-2 text-sm font-bold" style={{ ...raised("#ffffff", 4), color: "#8a7a5c" }} aria-label={`Parent : ${x.title}`}>
                <span className="inline-flex items-center gap-1.5"><Icon name="lock" size={16} /> Parent</span>
              </button>
            </div>
          ))}
          <div className="flex flex-col gap-2">
            <Tile index={3} color="#8D6BEF" label="Les petits mots" art={<Art name="boy-reading" size={96} />} onClick={() => go("invocations")} />
          </div>
        </div>
        <p className="text-center text-sm font-bold pb-6" style={{ color: "#8a7a5c" }}>On écoute, on répète, puis on le fait pour de vrai.</p>
      </Page>
      {m && <StepView key={m.id + step} moment={m} step={m.steps[step]} index={step} total={m.steps.length} onNext={next} onClose={() => setOpen(null)} />}
      {asking && <Gate onPass={() => { setSheet(asking); setAsking(null); }} onCancel={() => setAsking(null)} />}
      {sheet && <ParentSheet moment={MOMENTS.find((x) => x.id === sheet)} onClose={() => setSheet(null)} />}
    </div>
  );
}
