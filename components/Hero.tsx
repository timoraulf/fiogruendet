"use client";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

const DIALOGE = [
  { fio: "Alle meine Freunde sagen: Veganer Döner? Geniale Idee!", timo: "Natürlich. Es sind ja deine Freunde.", objekt: "foodtruck" },
  { fio: "Meine App-Idee verrate ich niemandem!", timo: "Geklaut wird fast nie. Erzähl sie.", objekt: "tresor" },
  { fio: "Ich hab am Wochenende eine App gebaut!", timo: "Stark. Wie viele nutzen sie?", objekt: "smartphone_app" },
  { fio: "Meine Software hat 40 Funktionen!", timo: "Welche braucht die Praxis morgen?", objekt: "stoppuhr" },
  { fio: "Meine Werkstatt ist für alle mit Fahrrad!", timo: "Und wo stehst du morgen früh?", objekt: "fahrrad_werkstatt" },
];

// Objekte rund um Fio: Position in %, Breite in px, Tiefe für Parallaxe
const OBJEKTE: { n: string; x: number; y: number; w: number; t: number; r: number; weg?: boolean }[] = [
  { n: "foodtruck", x: 2, y: 52, w: 190, t: 1.4, r: -6 },
  { n: "gluehbirne", x: 74, y: 4, w: 86, t: 0.8, r: 10 },
  { n: "geldstapel", x: 76, y: 68, w: 150, t: 1.1, r: 4 },
  { n: "tresor", x: 6, y: 30, w: 96, t: 0.6, r: 8, weg: true },
  { n: "smartphone_app", x: 86, y: 46, w: 70, t: 1.6, r: -10, weg: true },
  { n: "stoppuhr", x: 58, y: 0, w: 74, t: 0.9, r: -8, weg: true },
  { n: "fahrrad_werkstatt", x: 18, y: 76, w: 140, t: 1.25, r: 3 },
];

type Props = { neuesteNr: number | null; naechsteNr: number | null };

export default function Hero({ neuesteNr, naechsteNr }: Props) {
  const [i, setI] = useState(0);
  const [timoDa, setTimoDa] = useState(false);
  const [sprung, setSprung] = useState(0);
  const [getippt, setGetippt] = useState(false);
  const pause = useRef(false);

  // Dialog-Takt
  useEffect(() => {
    setTimoDa(false);
    const t1 = setTimeout(() => setTimoDa(true), 1600);
    const t2 = setTimeout(() => { if (!pause.current) setI((v) => (v + 1) % DIALOGE.length); }, 5600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [i]);

  // Maus / Neigung
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const fioDreh = useTransform(sx, [-1, 1], [-7, 7]);
  useEffect(() => {
    const bewegen = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", bewegen);
    return () => window.removeEventListener("pointermove", bewegen);
  }, [mx, my]);

  const { scrollY } = useScroll();
  const buehneY = useTransform(scrollY, [0, 800], [0, 50]);

  const tippen = () => {
    setGetippt(true);
    setSprung((s) => s + 1);
    setI((v) => (v + 1) % DIALOGE.length);
  };

  const d = DIALOGE[i];
  const woerter1 = ["Fio", "gründet."];
  const woerter2 = ["Du", "lernst"];

  return (
    <section className="hero" id="start">
      <div className="hero__linien" />
      <div className="bahn hero__raster">
        <div>
          {neuesteNr && (
            <motion.div className="live" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <i /> Folge {neuesteNr} ist online{naechsteNr ? ` · Folge ${naechsteNr} kommt` : ""}
            </motion.div>
          )}
          <h1 aria-label="Fio gründet. Du lernst mit.">
            {woerter1.map((w, k) => (
              <motion.span key={w} className="wort" aria-hidden
                initial={{ y: "0.6em", opacity: 0, rotate: 4 }} animate={{ y: 0, opacity: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.25 + k * 0.12 }}>
                {w}{k === 0 ? " " : ""}
              </motion.span>
            ))}
            <br />
            {woerter2.map((w, k) => (
              <motion.span key={w} className="wort" aria-hidden
                initial={{ y: "0.6em", opacity: 0, rotate: 4 }} animate={{ y: 0, opacity: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.55 + k * 0.12 }}>
                {w}{" "}
              </motion.span>
            ))}
            <motion.span className="wort unterstrich" aria-hidden
              initial={{ y: "0.6em", opacity: 0, rotate: 4 }} animate={{ y: 0, opacity: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.8 }}>
              mit.
              <svg viewBox="0 0 200 20" preserveAspectRatio="none">
                <motion.path d="M3 13 C 50 4, 120 4, 197 10" fill="none" stroke="var(--aqua)" strokeWidth="9" strokeLinecap="round"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.15, duration: 0.6, ease: "easeOut" }} />
              </svg>
            </motion.span>
          </h1>
          <motion.p className="hero__unter" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
            Fio hat ständig neue Geschäftsideen und null Erfahrung. Mentor Timo zeigt ihm die Werkzeuge, mit denen Profis im Venture Studio
            prüfen, was taugt. In 30 Sekunden pro Folge.
          </motion.p>
          <motion.div className="hero__knoepfe" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15 }}>
            <a className="knopf" href="#neu">Neueste Folge ansehen <span className="pfeil">→</span></a>
            <a className="knopf knopf--hell" href="#werkzeuge">Zur Werkzeugkiste</a>
          </motion.div>
        </div>

        <motion.div className="buehne" style={{ y: buehneY }} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.6 }}>
          {OBJEKTE.map((o, k) => (
            <Objekt key={o.n} o={o} k={k} sx={sx} sy={sy} aktiv={d.objekt === o.n} />
          ))}

          <AnimatePresence mode="wait">
            <motion.div key={`f${i}`} className="blase blase--fio" role="status"
              initial={{ opacity: 0, scale: 0.6, y: 20, rotate: -4 }} animate={{ opacity: 1, scale: 1, y: 0, rotate: -2 }}
              exit={{ opacity: 0, scale: 0.8, y: -10 }} transition={{ type: "spring", stiffness: 420, damping: 22 }}>
              <small>Fio</small>{d.fio}
            </motion.div>
          </AnimatePresence>
          <AnimatePresence>
            {timoDa && (
              <motion.div key={`t${i}`} className="blase blase--timo"
                initial={{ opacity: 0, scale: 0.6, x: 20, rotate: 4 }} animate={{ opacity: 1, scale: 1, x: 0, rotate: 2 }}
                exit={{ opacity: 0, scale: 0.8 }} transition={{ type: "spring", stiffness: 420, damping: 22 }}>
                <small>Timo</small>{d.timo}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="buehne__schatten" />
          <motion.button
            type="button" className="buehne__fio" aria-label="Fio antippen: nächste Idee" onClick={tippen}
            style={{ rotate: fioDreh, background: "none", border: 0, padding: 0, x: "-50%" }}
            onMouseEnter={() => (pause.current = true)} onMouseLeave={() => (pause.current = false)}
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.94 }}
          >
            <motion.div key={sprung}
              animate={sprung ? { y: [0, -70, 0, -14, 0], rotate: [0, -8, 6, 0], scaleY: [1, 1.06, 0.9, 1.02, 1] } : { y: [0, -8, 0], scaleY: [1, 1.015, 1] }}
              transition={sprung ? { duration: 0.8, ease: "easeOut" } : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              onAnimationComplete={() => sprung && setSprung(0)}>
              <img src="/img/fio_hero.webp" alt="Fio, ein kleiner Keimling mit Eichelhut, Stift und Notizbuch" width={421} height={900} />
            </motion.div>
            <Funken an={sprung} />
          </motion.button>
          {!getippt && (
            <motion.div className="tipp" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: [0, -4, 0] }} transition={{ delay: 2.2, y: { repeat: Infinity, duration: 1.4 } }}>
              Tipp mich an
            </motion.div>
          )}
          <div className="buehne__theke" />
        </motion.div>
      </div>
    </section>
  );
}

function Objekt({ o, k, sx, sy, aktiv }: {
  o: (typeof OBJEKTE)[number]; k: number; sx: ReturnType<typeof useSpring>; sy: ReturnType<typeof useSpring>; aktiv: boolean;
}) {
  const x = useTransform(sx, [-1, 1], [-22 * o.t, 22 * o.t]);
  const y = useTransform(sy, [-1, 1], [-16 * o.t, 16 * o.t]);
  return (
    <motion.div className={`objekt${o.weg ? " objekt--mobil-weg" : ""}`} style={{ left: `${o.x}%`, top: `${o.y}%`, width: o.w, x, y }}
      initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: 1, scale: aktiv ? 1.28 : 1, zIndex: aktiv ? 2 : 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 14, delay: aktiv ? 0 : 0.5 + k * 0.08 }}>
      <motion.img src={`/img/${o.n}.webp`} alt="" draggable={false}
        animate={{ y: [0, -10, 0], rotate: [o.r, o.r + (k % 2 ? 4 : -4), o.r] }}
        transition={{ duration: 3.2 + k * 0.4, repeat: Infinity, ease: "easeInOut" }} />
    </motion.div>
  );
}

function Funken({ an }: { an: number }) {
  if (!an) return null;
  return (
    <span aria-hidden style={{ position: "absolute", left: "50%", top: "30%", pointerEvents: "none" }}>
      {Array.from({ length: 10 }).map((_, k) => {
        const w = (k / 10) * Math.PI * 2;
        return (
          <motion.span key={k}
            style={{ position: "absolute", width: 12, height: 12, borderRadius: k % 3 ? "50%" : 3, background: k % 2 ? "var(--aqua)" : "var(--blatt)" }}
            initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
            animate={{ x: Math.cos(w) * 120, y: Math.sin(w) * 100 - 30, scale: 1, opacity: 0, rotate: 180 }}
            transition={{ duration: 0.8, ease: "easeOut" }} />
        );
      })}
    </span>
  );
}
