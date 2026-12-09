"use client";
import { motion } from "motion/react";

export default function WerkzeugObjekt({ src }: { src: string }) {
  return (
    <motion.div className="wseite__objekt" initial={{ scale: 0.4, rotate: -20, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 160, damping: 12, delay: 0.15 }}>
      <motion.img src={src} alt="" animate={{ y: [0, -14, 0], rotate: [-3, 3, -3] }} transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ width: "100%", filter: "drop-shadow(0 24px 22px rgba(23,23,27,.2))" }} />
    </motion.div>
  );
}
