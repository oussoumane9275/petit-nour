import React, { useEffect, useRef, useState } from "react";
import { LETTERS, PALETTE, INVOCATIONS } from "./data.js";
import { playSound, sayFr, stopSound } from "./sound.js";
import { sfx } from "./sfx.js";
import { BackButton, Page, Screen, Tile, shuffle } from "./ui.jsx";
import { useStore } from "./store.js";
import Art from "./Art.jsx";
import Glyph from "./Glyph.jsx";
import Icon from "./Icons.jsx";

const ROUNDS = 3;
const MEMORY_ART = ["lion", "cat", "bird", "bear", "apple", "ball", "elephant", "banana", "panda", "star", "flower", "car"];
const COUNT_ART = ["apple", "ball", "star", "banana", "flower"];
const NUMBER_WORDS = ["", "وَاحِد", "اثْنَان", "ثَلَاثَة", "أَرْبَعَة", "خَمْسَة"];

const letterOptions = (target, pool) =>
  shuffle([target, ...shuffle(pool.filter((l) => l.id !== target.id)).slice(0, 2)]).map((l, i) => ({
    key: l.id,
    correct: l.id === target.id,
    node: <Glyph ch={l.letter} size={84} color={PALETTE[i % PALETTE.length].fg} />,
  }));

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const GAMES = [
  {
    id: "lettre",
    title: "Quelle lettre ?",
    art: "boy-reading",
    make() {
      const t = pick(LETTERS);
      return {
        hint: "Écoute et trouve la lettre",
        prompt: <span style={{ color: "#3D9BFF" }}><Icon name="sound" size={92} width={2.6} /></span>,
        say: { audio: `audio/lettres/${t.id}.mp3`, text: t.name },
        options: letterOptions(t, LETTERS),
      };
    },
  },
  {
    id: "dessin",
    title: "Quelle est la première lettre ?",
    art: "lion",
    make() {
      const pool = LETTERS.filter((l) => l.art);
      const t = pick(pool);
      return {
        hint: "Quelle lettre commence ce mot ?",
        prompt: <Art name={t.art} size={170} />,
        say: { audio: `audio/mots/${t.id}.mp3`, text: t.word },
        options: letterOptions(t, pool),
      };
    },
  },
  {
    id: "compte",
    title: "Combien ?",
    art: "apple",
    make() {
      const n = 1 + Math.floor(Math.random() * 5);
      const art = pick(COUNT_ART);
      const nums = shuffle([n, ...shuffle([1, 2, 3, 4, 5].filter((x) => x !== n)).slice(0, 2)]);
      return {
        hint: "Combien y en a-t-il ?",
        prompt: (
          <div className="flex flex-wrap justify-center gap-1" style={{ maxWidth: 300 }}>
            {Array.from({ length: n }, (_, i) => (
              <Art key={i} name={art} size={n > 3 ? 84 : 100} still />
            ))}
          </div>
        ),
        say: { text: NUMBER_WORDS[n] },
        options: nums.map((x, i) => ({
          key: x,
          correct: x === n,
          node: (
            <span className="font-black" style={{ fontSize: 76, lineHeight: 1, color: PALETTE[i % PALETTE.length].fg }}>
              {x}
            </span>
          ),
        })),
      };
    },
  },
];

const COLORS = [
  { fr: "rouge", hex: "#E5393B" },
  { fr: "bleu", hex: "#2F7BE0" },
  { fr: "jaune", hex: "#FFC93C" },
  { fr: "vert", hex: "#3DBE6B" },
  { fr: "orange", hex: "#FF8A2B" },
  { fr: "violet", hex: "#8D6BEF" },
  { fr: "rose", hex: "#FF7FB0" },
];
const SIMPLE_ART = ["lion", "cat", "bird", "bear", "apple", "ball", "elephant", "banana", "panda", "star", "flower", "car"];
const soundPrompt = (c) => <span style={{ color: c }}><Icon name="sound" size={92} width={2.6} /></span>;
const artOption = (name, key, correct, size = 84) => ({ key, correct, node: <Art name={name} size={size} still /> });

GAMES.push(
  {
    id: "animal",
    title: "Où est… ?",
    art: "cat",
    make() {
      const pool = LETTERS.filter((l) => l.art && l.fr);
      const t = pick(pool);
      const others = shuffle(pool.filter((l) => l.art !== t.art)).slice(0, 2);
      return {
        hint: "Touche le dessin : " + t.fr,
        prompt: soundPrompt("#27B89C"),
        say: { text: "" },
        options: shuffle([t, ...others]).map((l) => artOption(l.art, l.id, l.id === t.id)),
      };
    },
  },
  {
    id: "pareil",
    title: "Le même dessin",
    art: "panda",
    make() {
      const [a, b, c] = shuffle(SIMPLE_ART);
      return {
        hint: "Trouve le même dessin",
        prompt: <Art name={a} size={150} still />,
        say: { text: "" },
        options: shuffle([a, b, c]).map((n) => artOption(n, n, n === a)),
      };
    },
  },
  {
    id: "intrus",
    title: "Le différent",
    art: "elephant",
    make() {
      const [a, b] = shuffle(SIMPLE_ART);
      return {
        hint: "Trouve celui qui est différent",
        prompt: soundPrompt("#8D6BEF"),
        say: { text: "" },
        options: shuffle([
          artOption(a, "x1", false),
          artOption(a, "x2", false),
          artOption(b, "x3", true),
        ]),
      };
    },
  },
  {
    id: "lettre-pareille",
    title: "La même lettre",
    art: "boy-reading",
    make() {
      const t = pick(LETTERS);
      return {
        hint: "Trouve la même lettre",
        prompt: <Glyph ch={t.letter} size={130} color="#2F7BE0" />,
        say: { audio: `audio/lettres/${t.id}.mp3`, text: t.name },
        options: letterOptions(t, LETTERS),
      };
    },
  },
  {
    id: "petits-mots",
    title: "Quand on le dit ?",
    art: "heart",
    make() {
      const pool = INVOCATIONS.filter((i) => i.art);
      const t = pick(pool);
      const others = shuffle(pool.filter((i) => i.id !== t.id)).slice(0, 2);
      return {
        hint: "Écoute et trouve le bon dessin",
        prompt: soundPrompt("#16806E"),
        say: { audio: t.audio, text: t.say },
        options: shuffle([t, ...others]).map((i) => artOption(i.art, i.id, i.id === t.id)),
      };
    },
  },
  {
    id: "plus-de",
    title: "Combien ? (plus grand)",
    art: "banana",
    make() {
      const n = 4 + Math.floor(Math.random() * 6);
      const art = pick(COUNT_ART);
      const nums = shuffle([n, ...shuffle([4, 5, 6, 7, 8, 9].filter((x) => x !== n)).slice(0, 2)]);
      return {
        hint: "Combien y en a-t-il ?",
        prompt: (
          <div className="flex flex-wrap justify-center gap-1" style={{ maxWidth: 300 }}>
            {Array.from({ length: n }, (_, i) => (
              <Art key={i} name={art} size={64} still />
            ))}
          </div>
        ),
        say: { text: "" },
        options: nums.map((x, i) => ({
          key: x,
          correct: x === n,
          node: (
            <span className="font-black" style={{ fontSize: 76, lineHeight: 1, color: PALETTE[i % PALETTE.length].fg }}>
              {x}
            </span>
          ),
        })),
      };
    },
  },
  {
    id: "couleurs",
    title: "Les couleurs",
    art: "flower",
    make() {
      const [t, ...others] = shuffle(COLORS);
      return {
        hint: "Touche le " + t.fr,
        prompt: soundPrompt(t.hex),
        say: { text: "" },
        options: shuffle([t, ...others.slice(0, 2)]).map((c) => ({
          key: c.fr,
          correct: c.fr === t.fr,
          node: <span className="rounded-full" style={{ width: 84, height: 84, background: c.hex, boxShadow: "inset 0 -6px 0 #0002, 0 3px 0 #0001" }} />,
        })),
      };
    },
  },
  {
    id: "grand-petit",
    title: "Le plus grand",
    art: "bear",
    make() {
      const name = pick(SIMPLE_ART);
      const big = Math.random() < 0.5;
      const sizes = shuffle([46, 68, 92]);
      const target = big ? 92 : 46;
      return {
        hint: big ? "Touche le plus grand" : "Touche le plus petit",
        prompt: soundPrompt("#FF7A5C"),
        say: { text: "" },
        options: sizes.map((z) => artOption(name, "s" + z, z === target, z)),
      };
    },
  },
);

function Done({ onAgain, onExit, text }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-5 text-center bounce-in">
      <Art name="star" size={190} />
      <div className="text-4xl font-black" style={{ color: "#E2553A" }}>
        Bravo !
      </div>
      <div className="text-xl font-black" style={{ color: "#C99100" }}>
        {text || "+1 ⭐"}
      </div>
      <div className="flex gap-4">
        <button
          onClick={onAgain}
          className="pop rounded-full px-6 py-4 text-xl font-black"
          style={{ background: "#2F7BE0", color: "#fff", boxShadow: "0 5px 0 #0003" }}
        >
          <span className="inline-flex items-center gap-2"><Icon name="repeat" size={22} width={3.2} /> Rejouer</span>
        </button>
        <button
          onClick={onExit}
          className="pop rounded-full px-6 py-4 text-xl font-black"
          style={{ background: "#fff", color: "#8a7a5c", boxShadow: "0 5px 0 #e8d9b8" }}
        >
          Les jeux
        </button>
      </div>
    </div>
  );
}

function ChoiceGame({ game, onExit }) {
  const { award } = useStore();
  const [n, setN] = useState(0);
  const [round, setRound] = useState(() => game.make());
  const [wrong, setWrong] = useState([]);
  const [ok, setOk] = useState(false);
  const [hint, setHint] = useState(false);
  const timer = useRef(null);
  const idle = useRef(null);

  useEffect(
    () => () => {
      clearTimeout(timer.current);
      clearTimeout(idle.current);
    },
    []
  );
  useEffect(() => {
    if (n >= ROUNDS) return;
    setHint(false);
    clearTimeout(idle.current);
    idle.current = setTimeout(() => setHint(true), 9000);
    sayFr(round.hint, () => playSound(round.say));
  }, [round]);

  const choose = (o) => {
    if (ok || wrong.includes(o.key)) return;
    if (!o.correct) {
      sfx.bad();
      setWrong((w) => {
        if (w.length + 1 >= 2) setHint(true);
        return [...w, o.key];
      });
      return;
    }
    sfx.good();
    setOk(true);
    timer.current = setTimeout(() => {
      if (n + 1 >= ROUNDS) {
        award("bonus");
        sfx.win();
        setN(ROUNDS);
      } else {
        setN(n + 1);
        setRound(game.make());
        setWrong([]);
        setOk(false);
      }
    }, 900);
  };

  const again = () => {
    setN(0);
    setRound(game.make());
    setWrong([]);
    setOk(false);
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <BackButton onClick={onExit} label="Retour aux jeux" icon="✖️" />
        <div className="flex gap-2" aria-label={`Question ${Math.min(n + 1, ROUNDS)} sur ${ROUNDS}`}>
          {Array.from({ length: ROUNDS }, (_, i) => (
            <span
              key={i}
              className="rounded-full"
              style={{ width: 14, height: 14, background: i < n ? "#2F7BE0" : i === n ? "#FFC93C" : "#e8d9b8" }}
            />
          ))}
        </div>
        <div style={{ width: 64 }} />
      </div>
      {n >= ROUNDS ? (
        <Done onAgain={again} onExit={onExit} />
      ) : (
        <div key={`${n}-${round.hint}`} className="flex-1 flex flex-col items-center justify-around gap-4 bounce-in">
          <div className="text-xl font-black text-center" style={{ color: "#8a7a5c" }}>
            {round.hint}
          </div>
          <button
            onClick={() => playSound(round.say)}
            aria-label="Réécouter"
            className="pop flex items-center justify-center rounded-[40px] bg-white px-6 py-4"
            style={{ boxShadow: "0 6px 0 #e8d9b8", minHeight: 150 }}
          >
            {round.prompt}
          </button>
          <div className="grid grid-cols-3 gap-3 w-full">
            {round.options.map((o) => {
              const isWrong = wrong.includes(o.key);
              return (
                <button
                  key={o.key}
                  onClick={() => choose(o)}
                  aria-label="Réponse"
                  className={`pop rounded-3xl bg-white flex items-center justify-center ${isWrong ? "wiggle" : ""} ${hint && o.correct && !ok ? "pulse" : ""}`}
                  style={{
                    aspectRatio: "1",
                    opacity: isWrong ? 0.3 : 1,
                    boxShadow: "0 6px 0 #e8d9b8",
                    outline: ok && o.correct ? "5px solid #3DBE6B" : "none",
                  }}
                >
                  {o.node}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}

function Memory({ onExit }) {
  const { award } = useStore();
  const deal = () => shuffle(shuffle(MEMORY_ART).slice(0, 3).flatMap((a) => [a, a]).map((a, i) => ({ id: i, art: a })));
  const [cards, setCards] = useState(deal);
  const [open, setOpen] = useState([]);
  const [found, setFound] = useState([]);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const won = found.length === cards.length;

  const flip = (c) => {
    if (open.length >= 2 || open.includes(c.id) || found.includes(c.id)) return;
    const now = [...open, c.id];
    setOpen(now);
    if (now.length === 2) {
      const [a, b] = now.map((id) => cards.find((x) => x.id === id));
      timer.current = setTimeout(() => {
        if (a.art === b.art) {
          const nf = [...found, a.id, b.id];
          setFound(nf);
          sfx.good();
          if (nf.length === cards.length) {
            award("bonus");
            sfx.win();
          }
        } else {
          sfx.bad();
        }
        setOpen([]);
      }, 800);
    }
  };

  const again = () => {
    setCards(deal());
    setOpen([]);
    setFound([]);
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <BackButton onClick={onExit} label="Retour aux jeux" icon="✖️" />
        <div className="text-xl font-black" style={{ color: "#8a7a5c" }}>
          Retrouve les paires
        </div>
        <div style={{ width: 64 }} />
      </div>
      {won ? (
        <Done onAgain={again} onExit={onExit} />
      ) : (
        <div className="flex-1 grid grid-cols-2 gap-4 content-center">
          {cards.map((c) => {
            const shown = open.includes(c.id) || found.includes(c.id);
            return (
              <button
                key={c.id}
                onClick={() => flip(c)}
                aria-label={shown ? "Carte retournée" : "Carte cachée"}
                className="pop rounded-3xl flex items-center justify-center"
                style={{
                  aspectRatio: "1",
                  background: shown ? "#fff" : "#7449C9",
                  boxShadow: `0 6px 0 ${shown ? "#e8d9b8" : "#4b2d96"}`,
                  outline: found.includes(c.id) ? "5px solid #3DBE6B" : "none",
                }}
              >
                {shown ? <Art name={c.art} size={100} still /> : <span style={{ fontSize: 56, color: "#fff" }}>?</span>}
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}

export default function Games({ goHome }) {
  const [open, setOpen] = useState(null);
  useEffect(() => stopSound, []);

  if (open === "memoire") {
    return (
      <Screen bg="#FFF7E6">
        <Memory onExit={() => setOpen(null)} />
      </Screen>
    );
  }
  const game = GAMES.find((g) => g.id === open);
  if (game) {
    return (
      <Screen bg="#FFF7E6">
        <ChoiceGame key={game.id} game={game} onExit={() => setOpen(null)} />
      </Screen>
    );
  }

  const tiles = [...GAMES.map((g) => ({ id: g.id, title: g.title, art: g.art })), { id: "memoire", title: "Les paires", art: "panda" }];
  return (
    <Page title="Les jeux" color="#1F63C4" onBack={goHome}>
      <div className="grid grid-cols-2 gap-4 pb-6">
        {tiles.map((t, i) => (
          <Tile key={t.id} index={i} onClick={() => setOpen(t.id)} label={t.title} color={["#3D9BFF", "#8D6BEF", "#FF7A5C", "#27B89C"][i % 4]} art={<Art name={t.art} size={96} />} />
        ))}
      </div>
    </Page>
  );
}
