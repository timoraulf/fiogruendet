import Link from "next/link";
import { TIMO_URL } from "@/lib/inhalte";

export default function Fuss() {
  return (
    <footer className="fuss">
      <div className="bahn" style={{ position: "relative" }}>
        <img className="fuss__fio" src="/img/fio_back.webp" alt="" />
        <p className="fuss__gross">fio<br /><span>gründet.</span></p>
        <p className="fuss__ki">
          Fio und Timo in den Videos sind mit KI erstellt, Figuren wie Stimmen. Die Inhalte und Werkzeuge stammen von Timo Raulf.
        </p>
        <div className="fuss__zeile">
          <span>
            Ein Projekt von <a href={TIMO_URL} target="_blank" rel="noopener">Timo Raulf Consulting ↗</a>
          </span>
          <nav aria-label="Rechtliches">
            <Link href="/impressum">Impressum</Link>
            <Link href="/datenschutz">Datenschutz</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
