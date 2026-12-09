"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type F = { id: string; nr: number; titel: string; label: string };

export default function FolgenReihe({ folgen, naechste, naechsteIso }: { folgen: F[]; naechste: F | null; naechsteIso: string | null }) {
  const [offen, setOffen] = useState<F | null>(null);
  const reihe = useRef<HTMLDivElement>(null);
  const zug = useRef({ aktiv: false, x: 0, links: 0, bewegt: false });

  // Neueste zuerst
  const liste = [...folgen].reverse();

  useEffect(() => {
    const zu = (e: KeyboardEvent) => e.key === "Escape" && setOffen(null);
    window.addEventListener("keydown", zu);
    return () => window.removeEventListener("keydown", zu);
  }, []);

  const runter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !reihe.current) return;
    zug.current = { aktiv: true, x: e.clientX, links: reihe.current.scrollLeft, bewegt: false };
  };
  const bewegen = (e: React.PointerEvent) => {
    const z = zug.current;
    if (!z.aktiv || !reihe.current) return;
    const dx = e.clientX - z.x;
    if (Math.abs(dx) > 5) { z.bewegt = true; reihe.current.classList.add("zieht"); }
    reihe.current.scrollLeft = z.links - dx;
  };
  const hoch = () => { zug.current.aktiv = false; reihe.current?.classList.remove("zieht"); };

  return (
    <>
      <div className="reihe" ref={reihe} onPointerDown={runter} onPointerMove={bewegen} onPointerUp={hoch} onPointerLeave={hoch}>
        {naechste && naechsteIso && (
          <div className="karte-folge karte-folge--bald">
            <div className="karte-folge__bild">
              <span className="karte-folge__nr">Folge {naechste.nr}</span>
              <img src="/img/fio_stand.webp" alt="" />
              <Countdown ziel={naechsteIso} />
            </div>
            <div className="karte-folge__text"><b>Was hat Fio jetzt wieder vor?</b><span>{naechste.label}</span></div>
          </div>
        )}
        {liste.map((f, k) => (
          <motion.button type="button" key={f.id} className="karte-folge" style={{ background: "none", border: 0, padding: 0, textAlign: "left", cursor: "pointer" }}
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: k * 0.06, type: "spring", stiffness: 160, damping: 18 }}
            onClick={() => { if (!zug.current.bewegt) setOffen(f); }}
            aria-label={`Folge ${f.nr} abspielen: ${f.titel}`}>
            <Vorschau f={f} />
            <div className="karte-folge__text"><b>{f.titel}</b><span>{f.label}</span></div>
          </motion.button>
        ))}
        <div style={{ flex: "0 0 1px" }} aria-hidden />
      </div>

      <AnimatePresence>
        {offen && (
          <motion.div className="overlay" onClick={() => setOffen(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            role="dialog" aria-modal="true" aria-label={`Folge ${offen.nr}: ${offen.titel}`}>
            <motion.div className="overlay__inhalt" onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.8, rotate: -4, y: 40 }} animate={{ scale: 1, rotate: 0, y: 0 }} exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}>
              <video src={`/folgen/${offen.id}.mp4`} poster={`/folgen/${offen.id}.jpg`} controls autoPlay playsInline />
              <button className="overlay__zu" onClick={() => setOffen(null)} aria-label="Schließen" type="button">×</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Vorschau({ f }: { f: F }) {
  const v = useRef<HTMLVideoElement>(null);
  const [laeuft, setLaeuft] = useState(false);
  return (
    <div className="karte-folge__bild"
      onMouseEnter={() => { setLaeuft(true); setTimeout(() => v.current?.play().catch(() => {}), 0); }}
      onMouseLeave={() => { v.current?.pause(); setLaeuft(false); }}>
      <img src={`/folgen/${f.id}.jpg`} alt="" loading="lazy" />
      {laeuft && <video ref={v} src={`/folgen/${f.id}.mp4`} muted loop playsInline preload="auto" />}
      <span className="karte-folge__nr">Folge {f.nr}</span>
      <span className="karte-folge__play" aria-hidden>
        <svg width="18" height="18" viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5-13-7.5Z" fill="currentColor" /></svg>
      </span>
    </div>
  );
}

function Countdown({ ziel }: { ziel: string }) {
  const [rest, setRest] = useState<number | null>(null);
  useEffect(() => {
    const t = () => setRest(Math.max(0, new Date(ziel).getTime() - Date.now()));
    t();
    const id = setInterval(t, 1000);
    return () => clearInterval(id);
  }, [ziel]);
  if (rest === null) return null;
  const s = Math.floor(rest / 1000);
  const tage = Math.floor(s / 86400);
  const hh = String(Math.floor((s % 86400) / 3600)).padStart(2, "0");
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return (
    <div className="countdown" aria-live="off">
      <small>{rest === 0 ? "Gleich da" : "Online in"}</small>
      <b>{tage > 0 ? `${tage} T ` : ""}{hh}:{mm}:{ss}</b>
    </div>
  );
}
