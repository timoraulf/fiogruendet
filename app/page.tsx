import Kopf from "@/components/Kopf";
import Hero from "@/components/Hero";
import Band from "@/components/Band";
import NeuesteFolge from "@/components/NeuesteFolge";
import FolgenReihe from "@/components/FolgenReihe";
import Werkzeugkiste from "@/components/Werkzeugkiste";
import Wachstum from "@/components/Wachstum";
import Kanaele from "@/components/Kanaele";
import Fuss from "@/components/Fuss";
import Auf from "@/components/Auf";
import { KANAELE, TIMO_URL, stand } from "@/lib/inhalte";

const FEUERPROBE_URL = "https://app.raulf-consulting.com/feuerprobe?code=FIO49&utm_source=fiogruendet";

export const revalidate = 300; // neue Folgen erscheinen spätestens 5 Minuten nach Veröffentlichung

export default function Start() {
  const s = stand();
  const offen = s.werkzeuge.filter((w) => w.offen);
  const neuWz = s.neueste?.werkzeug ? s.werkzeuge.find((w) => w.id === s.neueste!.werkzeug) ?? null : null;
  const band = offen.map((w) => ({ klein: w.art === "mythos" ? "Mythos" : `Werkzeug ${w.nummer}`, gross: w.titel }));
  const band2 = [
    { klein: "Fio", gross: "Erst fragen. Dann kaufen." },
    { klein: "Timo", gross: "Versprechen kosten nichts." },
    { klein: "Fio", gross: "Erst verkaufen. Dann bauen." },
    { klein: "Timo", gross: "Überall ist nirgends." },
  ];

  return (
    <>
      <Kopf start />
      <main>
        <Hero neuesteNr={s.neueste?.nr ?? null} naechsteNr={s.naechste?.nr ?? null} />
        <div className="baender">
          <Band eintraege={band.length ? band : band2} />
          <Band eintraege={band2} dunkel />
        </div>

        {s.neueste && (
          <section className="abschnitt dunkel" id="neu" style={{ marginTop: "-3rem", paddingTop: "clamp(7rem, 12vw, 10rem)" }}>
            <div className="bahn">
              <NeuesteFolge
                folge={s.neueste}
                werkzeugTitel={neuWz?.titel}
                werkzeugId={neuWz?.id}
                kanaele={KANAELE.map((k) => ({ name: k.name, url: k.url }))}
                zahlen={[
                  { wert: s.online.length, text: s.online.length === 1 ? "Folge online" : "Folgen online" },
                  { wert: offen.filter((w) => w.art === "werkzeug").length, text: "Werkzeuge" },
                  { wert: offen.filter((w) => w.art === "mythos").length, text: "Mythen geknackt" },
                ]}
              />
            </div>
          </section>
        )}

        <section className="abschnitt" id="folgen" style={{ paddingBottom: "3rem" }}>
          <div className="bahn">
            <Auf className="abschnitt__kopf">
              <div>
                <p className="kicker">Alle Folgen</p>
                <h2>Eine Idee. Ein Werkzeug. 30 Sekunden.</h2>
              </div>
              <p>Jede Folge steht für sich. Fio hat eine Idee, Timo stellt die eine Frage, die Profis stellen würden. Antippen und mit Ton ansehen.</p>
            </Auf>
          </div>
          <FolgenReihe
            folgen={s.online.filter((f) => f.video).map(({ id, nr, titel, label }) => ({ id, nr, titel, label }))}
            naechste={s.naechste ? { id: s.naechste.id, nr: s.naechste.nr, titel: s.naechste.titel, label: s.naechste.label } : null}
            naechsteIso={s.naechsteIso}
          />
        </section>

        <section className="abschnitt" id="werkzeuge" style={{ paddingTop: "4rem" }}>
          <div className="bahn">
            <Auf className="abschnitt__kopf">
              <div>
                <p className="kicker">Die Werkzeugkiste</p>
                <h2>Was Fio lernt, kannst du sofort nutzen.</h2>
              </div>
              <p>Jedes Werkzeug aus den Videos zum Nachlesen: die falsche Frage, die bessere und drei Schritte für deine eigene Idee.</p>
            </Auf>
            <Werkzeugkiste werkzeuge={s.werkzeuge} />
          </div>
        </section>

        <section className="abschnitt" id="feuerprobe" style={{ paddingTop: "2rem" }}>
          <div className="bahn">
            <Auf className="feuerprobe-box">
              <p className="kicker">Prüf deine eigene Idee</p>
              <h2>Die Feuerprobe. Kostenlos.</h2>
              <p>Die KI schreibt dir auf, woran deine Idee scheitern kann, und gibt dir die Fragen für echte Gespräche. Die Gespräche führst du selbst. Danach siehst du, was hält.</p>
              <a className="knopf knopf--aqua" href={FEUERPROBE_URL} target="_blank" rel="noopener">Feuerprobe starten <span className="pfeil">→</span></a>
              {new Date() < new Date("2027-02-01") && (
                <p className="feuerprobe-code">Für alle aus dem Kanal: Profi-Kit mit Code <b>FIO49</b> für 49 statt 99 € (bis 31.1.2027).</p>
              )}
            </Auf>
          </div>
        </section>

        <section className="abschnitt wachstum" id="fio">
          <div className="bahn">
            <Auf className="abschnitt__kopf">
              <div>
                <p className="kicker">Fio wächst mit</p>
                <h2>Heute Keimling. Morgen Unternehmer?</h2>
              </div>
              <p>Fio heißt auf Latein „ich werde“. Mit jedem Werkzeug lernt er dazu, und irgendwann sieht man ihm das auch an. Wie er dann aussieht? Wird noch nicht verraten.</p>
            </Auf>
            <Wachstum jetzt={0} />
          </div>
        </section>

        <section className="abschnitt" id="timo">
          <div className="bahn timo">
            <Auf className="timo__bild">
              <div className="timo__kreis" />
              <img className="timo__figur" src="/img/timo_hero.webp" alt="Timo, der Mentor mit der türkisen Tasse" />
            </Auf>
            <Auf delay={0.1}>
              <p className="kicker">Der Typ mit der Tasse</p>
              <h2>Timo stellt die Fragen, die wehtun. Freundlich.</h2>
              <p>
                Timo Raulf hat jahrelang in Venture Studios Geschäftsmodelle aufgebaut, geprüft und auch gestoppt. Selbst gegründet hat er auch.
                Bei Fio teilt er die Werkzeuge, die Profis nutzen und die kaum jemand Gründern erklärt.
              </p>
              <ul className="timo__liste">
                <li>Venture Studios</li>
                <li>Selbst gegründet</li>
                <li>Hypothesen statt Bauchgefühl</li>
              </ul>
              <a className="knopf knopf--hell" href={TIMO_URL} target="_blank" rel="noopener">Mehr über Timo <span className="pfeil">↗</span></a>
            </Auf>
          </div>
        </section>

        <section className="abschnitt" id="folgen-mit" style={{ paddingTop: "2rem" }}>
          <div className="bahn">
            <Auf className="abschnitt__kopf">
              <div>
                <p className="kicker">Dranbleiben</p>
                <h2>Folg Fio, bevor er groß wird.</h2>
              </div>
              <p>Neue Folgen kommen zuerst auf Instagram, TikTok und YouTube. Kommentier deine eigene Idee, vielleicht wird sie Fios nächste.</p>
            </Auf>
            <Kanaele />
          </div>
        </section>
      </main>
      <Fuss />
    </>
  );
}
