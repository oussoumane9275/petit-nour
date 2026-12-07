import React, { useState } from "react";

// Mode d'emploi pour les parents (espace parent), pas à pas.
const SECTIONS = [
  {
    id: "voix",
    title: "Enregistrer ma voix (histoires)",
    steps: [
      "Sur l'écran d'accueil, touche le cadenas en haut à droite, puis réponds à la petite question de calcul : c'est la porte réservée aux adultes.",
      "Dans l'espace parent, trouve la carte « Voix de Papa et Maman » et touche « Enregistrer ».",
      "La liste des histoires s'affiche. Choisis-en une et touche le micro orange à droite.",
      "La première fois, l'appareil demande l'autorisation du micro : touche « Autoriser ». Si tu refuses, va dans les réglages de l'appareil pour la donner.",
      "Lis l'histoire à voix haute, doucement, en t'aidant du texte de l'histoire. Un compteur « ● Enregistrement » défile pendant que tu parles.",
      "Quand tu as fini, touche le carré rouge. L'histoire passe en « Voix enregistrée ».",
      "Pour vérifier : touche ▶ pour te réécouter. Pour recommencer : touche le micro (la nouvelle voix remplace l'ancienne). Pour effacer : touche la poubelle.",
      "Ensuite, l'enfant ouvre l'histoire dans « Les histoires » et touche le bouton haut-parleur : il entend ta voix.",
      "Tu peux aussi enregistrer ta voix pour chaque petit moment (à table, au coucher, en sortant) : dis la formule en arabe, lentement. C'est mieux que la voix de synthèse du téléphone, qui prononce parfois mal l'arabe.",
    ],
    tips: [
      "Choisis un endroit calme et tiens le téléphone à environ 20 cm de la bouche.",
      "Une histoire dure 3 à 4 minutes : lis-la d'une traite, avec un ton calme, comme au coucher.",
      "Si tu te trompes, ce n'est pas grave : refais l'enregistrement en touchant le micro.",
      "Papa et Maman peuvent chacun enregistrer sur son appareil. Sur un même appareil, la dernière voix remplace la précédente : choisissez qui lit quelle histoire.",
    ],
  },
  {
    id: "vie-privee",
    title: "Où va ma voix ? (vie privée)",
    steps: [
      "L'enregistrement reste sur l'appareil. Il n'est envoyé nulle part et il n'y a pas de compte.",
      "Si tu désinstalles l'application, les voix sont effacées. Elles ne passent pas d'un appareil à un autre.",
      "Seul l'espace parent peut enregistrer, et le micro n'est utilisé qu'à ce moment-là. L'application fonctionne aussi sans micro.",
    ],
  },
  {
    id: "enfants",
    title: "Ajouter un enfant, régler le temps",
    steps: [
      "Espace parent, carte « Les enfants » : touche « + Ajouter un enfant », puis saisis son prénom et choisis son avatar.",
      "Chaque enfant a ses propres étoiles et sa propre progression.",
      "Carte « Temps de jeu par jour » : choisis une durée (10 min à 1 h) ou « sans limite ». Quand le temps est écoulé, l'enfant voit l'écran de repos. Tu peux ajouter du temps depuis l'espace parent.",
    ],
  },
  {
    id: "moments",
    title: "Les petits moments et les fiches",
    steps: [
      "Sur l'accueil, la carte « Les petits moments » propose trois routines : à table, au coucher, en sortant.",
      "L'enfant écoute, répète avec toi, puis fait le geste pour de vrai, loin de l'écran. Fais-le avec lui.",
      "Le bouton « Parent » sous chaque routine donne la traduction, la référence et les précautions.",
      "Dans l'espace parent, la carte « À faire ensemble » donne, pour chaque histoire du soir, la source, l'explication pour l'enfant et une activité à faire ensemble.",
    ],
  },
  {
    id: "alifou",
    title: "Alifou et le défi du jour",
    steps: [
      "Chaque jour, Alifou propose quatre petites habitudes (manger, partager, saluer, dormir). Il n'y a ni punition ni mauvaise note.",
      "Dans l'espace parent, carte « Défi du jour » : si ton enfant l'a fait, touche « Mon enfant l'a fait » pour lui offrir 2 étoiles.",
    ],
  },
  {
    id: "doute",
    title: "Un problème ? Un doute ?",
    steps: [
      "Micro refusé : ouvre les réglages de l'appareil, cherche l'application (ou le navigateur sur iPhone), et autorise le micro.",
      "Pas de son : vérifie le volume et que le téléphone n'est pas en silencieux.",
      "Pour toute question religieuse sur un contenu, demande à un imam ou à un enseignant avant de transmettre.",
    ],
  },
];

export default function Guide() {
  const [open, setOpen] = useState("voix");
  return (
    <div className="flex flex-col gap-2">
      {SECTIONS.map((sec) => {
        const on = open === sec.id;
        return (
          <div key={sec.id} className="rounded-2xl overflow-hidden" style={{ background: on ? "#F3EEFC" : "#FAF6EA" }}>
            <button onClick={() => setOpen(on ? null : sec.id)} aria-expanded={on} className="w-full text-left px-4 py-3 font-black flex justify-between items-center" style={{ color: "#6238B8" }}>
              <span>{sec.title}</span>
              <span aria-hidden>{on ? "−" : "+"}</span>
            </button>
            {on && (
              <div className="px-4 pb-4 flex flex-col gap-2">
                <ol className="flex flex-col gap-2">
                  {sec.steps.map((t, i) => (
                    <li key={i} className="flex gap-3 text-sm font-semibold" style={{ color: "#3b2a1a" }}>
                      <span className="shrink-0 rounded-full flex items-center justify-center font-black text-white" style={{ width: 24, height: 24, background: "#7449C9", fontSize: 13 }}>{i + 1}</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ol>
                {sec.tips && (
                  <div className="rounded-xl p-3 text-sm font-semibold" style={{ background: "#FFF0C2", color: "#6b4b00" }}>
                    <div className="font-black mb-1">Conseils</div>
                    <ul className="flex flex-col gap-1 list-disc pl-4">
                      {sec.tips.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
