import { KANAELE } from "@/lib/inhalte";
import { Instagram, TikTok, YouTube } from "./Symbole";

const SYMBOL = { Instagram: <Instagram />, TikTok: <TikTok />, YouTube: <YouTube /> } as const;
const FIO = ["fio_freude", "fio_oh", "fio_zufrieden"];

export default function Kanaele() {
  return (
    <>
      <div className="kanaele">
        {KANAELE.map((k, i) => (
          <a key={k.name} className="kanal" href={k.url} target="_blank" rel="noopener" style={{ ["--k" as string]: k.farbe }}>
            {SYMBOL[k.name]}
            <span className="kanal__pfeil" aria-hidden>↗</span>
            <div>
              <b>{k.name}</b>
              <br />
              <span>{k.handle}</span>
            </div>
            <img className="kanal__fio" src={`/img/${FIO[i]}.webp`} alt="" />
          </a>
        ))}
      </div>
      <div className="post">
        <div>
          <b>Die Werkzeugkiste per Mail</b>
          <p>Jedes neue Werkzeug direkt ins Postfach, dazu alle bisherigen als PDF. Ist gerade in Arbeit.</p>
        </div>
        <span className="post__bald">Kommt bald</span>
      </div>
    </>
  );
}
