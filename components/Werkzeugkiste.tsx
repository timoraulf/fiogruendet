"use client";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useState } from "react";
import type { WerkzeugMitStand } from "@/lib/inhalte";

export default function Werkzeugkiste({ werkzeuge }: { werkzeuge: WerkzeugMitStand[] }) {
  // Nur das nächste verschlossene Werkzeug zeigen, nicht alle
  const naechstes = werkzeuge.find((w) => !w.offen);
  return (
    <div className="kiste">
      {werkzeuge.filter((w) => w.offen).map((w, k) => <Karte key={w.id} w={w} k={k} />)}
      {naechstes && <Zu w={naechstes} k={0} />}
    </div>
  );
}

function Karte({ w, k }: { w: WerkzeugMitStand; k: number }) {
  const [richtig, setRichtig] = useState(true);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 18 });
  const sry = useSpring(ry, { stiffness: 200, damping: 18 });
  const objX = useTransform(sry, [-8, 8], [-14, 14]);
  const [schwebt, setSchwebt] = useState(false);

  const bewegen = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 12);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
  };
  const weg = () => { rx.set(0); ry.set(0); setSchwebt(false); };
  const label = w.art === "mythos" ? `Mythos ${w.nummer.replace("M", "")}` : `Werkzeug ${w.nummer}`;

  return (
    <motion.article
      className={`wz${w.art === "mythos" ? " wz--mythos" : ""}`}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      onPointerMove={bewegen} onPointerEnter={() => setSchwebt(true)} onPointerLeave={weg}
      initial={{ opacity: 0, y: 50, rotate: k % 2 ? 2 : -2 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.25 }} transition={{ type: "spring", stiffness: 140, damping: 16, delay: (k % 3) * 0.08 }}
    >
      <span className="wz__nr" aria-hidden>{w.nummer}</span>
      <span className="wz__label">{label}</span>
      <div className="wz__objekt">
        <motion.img src={`/img/${w.objekt}.webp`} alt="" style={{ x: objX }}
          animate={schwebt ? { y: -14, rotate: [0, -6, 6, -3, 0], scale: 1.08 } : { y: [0, -6, 0], rotate: 0, scale: 1 }}
          transition={schwebt ? { duration: 0.6 } : { duration: 3 + k * 0.3, repeat: Infinity, ease: "easeInOut" }} />
      </div>
      <h3>{w.titel}</h3>
      <p className="wz__kurz">{w.kurz}</p>

      <div className="schalter" role="tablist" aria-label="Fragen vergleichen" style={{ position: "relative", zIndex: 2 }}>
        {[["statt", "So nicht"], ["lieber", "So besser"]].map(([id, text]) => {
          const an = (id === "lieber") === richtig;
          return (
            <button key={id} role="tab" aria-selected={an} type="button" onClick={() => setRichtig(id === "lieber")}
              style={{ color: an ? (id === "lieber" ? "var(--tinte)" : "#fff") : "var(--grau)" }}>
              {an && <motion.span layoutId={`pille-${w.id}`} className="schalter__pille"
                style={{ background: id === "lieber" ? "var(--aqua)" : "var(--rot)" }} transition={{ type: "spring", stiffness: 500, damping: 34 }} />}
              {text}
            </button>
          );
        })}
      </div>
      <div className="vergleich-rahmen" style={{ position: "relative" }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={richtig ? "l" : "s"} className={`vergleich ${richtig ? "vergleich--lieber" : "vergleich--statt"}`}
            initial={{ opacity: 0, x: richtig ? 24 : -24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: richtig ? -24 : 24 }}
            transition={{ duration: 0.22 }}>
            <ul>{(richtig ? w.lieber : w.statt).map((t) => <li key={t}>{t}</li>)}</ul>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="wz__fuss">
        <a className="wz__link" href={`/werkzeug/${w.id}`}>Werkzeug ansehen <span>→</span></a>
        <span className="wz__folgen">{w.folgen.length === 1 ? "1 Folge" : `${w.folgen.length} Folgen`}</span>
      </div>
    </motion.article>
  );
}

function Zu({ w, k }: { w: WerkzeugMitStand; k: number }) {
  const label = w.art === "mythos" ? `Mythos ${w.nummer.replace("M", "")}` : `Werkzeug ${w.nummer}`;
  return (
    <motion.div className="wz wz--zu" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }} transition={{ delay: (k % 3) * 0.08 }}>
      <motion.span className="frage" animate={{ rotate: [-6, 6, -6], y: [0, -6, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}>?</motion.span>
      <h3>{label}</h3>
      <p>Kommt mit Folge {w.ersteFolge?.nr}. Was es ist? Verrät Fio dann.</p>
    </motion.div>
  );
}
