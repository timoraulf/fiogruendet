"use client";
import { animate, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Props = {
  folge: { id: string; nr: number; titel: string; label: string; hook: string };
  werkzeugTitel?: string;
  werkzeugId?: string;
  zahlen: { wert: number; text: string }[];
  kanaele: { name: string; url: string }[];
};

export default function NeuesteFolge({ folge, werkzeugTitel, werkzeugId, zahlen, kanaele }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const sichtbar = useInView(box, { amount: 0.4 });
  const [ton, setTon] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (sichtbar) v.play().catch(() => {});
    else v.pause();
  }, [sichtbar]);

  const tonUm = () => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted) { v.currentTime = 0; v.play().catch(() => {}); }
    setTon(!v.muted);
  };

  return (
    <div className="neu" ref={box}>
      <div>
        <p className="kicker">Folge {folge.nr} · {folge.label}</p>
        <h3>{folge.titel}</h3>
        {werkzeugTitel ? (
          <p className="neu__zitat">Fio: <b>„{folge.hook}“</b> Timo hat da eine Frage. Das Werkzeug dazu: <b>{werkzeugTitel}</b></p>
        ) : (
          <p className="neu__zitat">Fio: <b>„{folge.hook}“</b> Eine Sonderfolge zu Weihnachten, ganz ohne Lektion.</p>
        )}
        <div className="neu__knoepfe">
          <button className="knopf knopf--aqua" onClick={tonUm} type="button">{ton ? "Ton aus" : "Mit Ton ansehen"} <span className="pfeil">♪</span></button>
          {werkzeugId && <a className="knopf knopf--hell" href={`/werkzeug/${werkzeugId}`}>Werkzeug nachlesen</a>}
        </div>
        <div className="zahlen">
          {zahlen.map((z) => <Zahl key={z.text} wert={z.wert} text={z.text} los={sichtbar} />)}
        </div>
        <p style={{ marginTop: "2rem", fontSize: ".9rem", color: "#9a9aa4" }}>
          Alle Folgen auch auf{" "}
          {kanaele.map((k, i) => (
            <span key={k.name}>
              <a href={k.url} target="_blank" rel="noopener" style={{ color: "#fff", fontWeight: 700 }}>{k.name}</a>
              {i < kanaele.length - 2 ? ", " : i === kanaele.length - 2 ? " und " : "."}
            </span>
          ))}
        </p>
      </div>
      <motion.div className="handy neu__handy" initial={{ rotate: 6, y: 40, opacity: 0 }} whileInView={{ rotate: -3, y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }} transition={{ type: "spring", stiffness: 120, damping: 14 }} whileHover={{ rotate: 0, scale: 1.02 }}>
        <video ref={video} src={`/folgen/${folge.id}.mp4`} poster={`/folgen/${folge.id}.jpg`} muted loop playsInline preload="metadata"
          aria-label={`Video: Folge ${folge.nr}, ${folge.titel}`} />
        <div className="handy__glanz" />
        <button className="handy__ton" onClick={tonUm} type="button" aria-label={ton ? "Ton aus" : "Ton an"}>
          {ton ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor" /><path d="M17 9l5 6M22 9l-5 6" /></svg>
          )}
        </button>
      </motion.div>
    </div>
  );
}

function Zahl({ wert, text, los }: { wert: number; text: string; los: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const fertig = useRef(false);
  useEffect(() => {
    if (!los || fertig.current || !ref.current) return;
    fertig.current = true;
    const el = ref.current;
    const c = animate(0, wert, { duration: 1.2, ease: "easeOut", onUpdate: (v) => { el.textContent = String(Math.round(v)); } });
    return () => c.stop();
  }, [los, wert]);
  return <div className="zahl"><b ref={ref}>{wert}</b><span>{text}</span></div>;
}
