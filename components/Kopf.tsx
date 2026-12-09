"use client";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";

export default function Kopf({ start = false }: { start?: boolean }) {
  const { scrollY } = useScroll();
  const [weg, setWeg] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => {
    const vorher = scrollY.getPrevious() ?? 0;
    setWeg(y > 240 && y > vorher);
  });
  const pre = start ? "" : "/";
  return (
    <motion.header
      className="kopf"
      initial={{ y: -90, x: "-50%" }}
      animate={{ y: weg ? -110 : 0, x: "-50%" }}
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
    >
      <Link href="/" className="wortmarke" aria-label="Fio gründet – Startseite">
        <img src="/img/fio_freude.webp" alt="" width={34} height={34} />
        fio gründet
      </Link>
      <nav aria-label="Hauptnavigation">
        <a href={`${pre}#folgen`}>Folgen</a>
        <a href={`${pre}#werkzeuge`}>Werkzeuge</a>
        <a href={`${pre}#fio`}>Fio</a>
        <a href={`${pre}#timo`}>Timo</a>
      </nav>
      <a className="knopf knopf--aqua" href={`${pre}#folgen-mit`}>Fio folgen</a>
    </motion.header>
  );
}
