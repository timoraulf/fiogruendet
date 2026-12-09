"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { STUFEN } from "@/lib/inhalte";

// Stufe 1 ist Fio heute. Die nächsten Stufen bleiben Silhouetten, bis es die Bilder gibt.
const HOEHEN = ["150px", "170px", "190px", "210px"];

export default function Wachstum({ jetzt = 0 }: { jetzt?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 40%"] });
  // Füllung bis kurz hinter die aktuelle Stufe
  const ziel = (jetzt + 0.35) / (STUFEN.length - 1);
  const fuell = useTransform(scrollYProgress, [0, 1], [0, Math.min(1, ziel)]);

  return (
    <div className="pfad" ref={ref}>
      <div className="pfad__linie" aria-hidden><motion.div className="pfad__fuell" style={{ scaleX: fuell, width: "100%" }} /></div>
      {STUFEN.map((s, k) => {
        const zu = k > jetzt;
        return (
          <motion.div key={s.name} className={`stufe${zu ? " stufe--zu" : ""}${k === jetzt ? " stufe--jetzt" : ""}`}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: k * 0.12, type: "spring", stiffness: 140, damping: 16 }}>
            {k === jetzt && <span className="marke-jetzt">Fio heute</span>}
            <div className="stufe__bild" style={{ ["--h" as string]: HOEHEN[k] }}>
              {zu ? (
                <>
                  <img src="/img/fio_stand.webp" alt="" style={{ transform: `scale(${1 + k * 0.08})`, transformOrigin: "bottom" }} />
                  <motion.span className="stufe__frage" animate={{ y: [0, -6, 0] }} transition={{ duration: 2 + k * 0.3, repeat: Infinity }}>?</motion.span>
                </>
              ) : (
                <motion.img src="/img/fio_stand.webp" alt="Fio als Keimling" animate={{ rotate: [-3, 3, -3] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }} style={{ transformOrigin: "bottom center" }} />
              )}
            </div>
            <div className="stufe__punkt" />
            <h3>{s.name}</h3>
            <span className="phase">{s.phase}</span>
            <p>{zu ? "Noch geheim. Fio muss erst wachsen." : s.text}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
