import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Kopf from "@/components/Kopf";
import Fuss from "@/components/Fuss";
import Auf from "@/components/Auf";
import Kanaele from "@/components/Kanaele";
import FolgenReihe from "@/components/FolgenReihe";
import WerkzeugObjekt from "@/components/WerkzeugObjekt";
import { WERKZEUGE, stand } from "@/lib/inhalte";

export const revalidate = 300;
export const dynamicParams = false;

export function generateStaticParams() {
  return WERKZEUGE.map((w) => ({ id: w.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const w = WERKZEUGE.find((x) => x.id === id);
  if (!w) return {};
  const label = w.art === "mythos" ? `Mythos ${w.nummer.replace("M", "")}` : `Werkzeug ${w.nummer}`;
  return {
    title: `${label}: ${w.titel}`,
    description: w.kurz,
    alternates: { canonical: `/werkzeug/${w.id}` },
    openGraph: { title: `${label}: ${w.titel}`, description: w.kurz, url: `https://fiogruendet.de/werkzeug/${w.id}` },
  };
}

export default async function WerkzeugSeite({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = stand();
  const w = s.werkzeuge.find((x) => x.id === id);
  if (!w) notFound();
  const label = w.art === "mythos" ? `Mythos ${w.nummer.replace("M", "")}` : `Werkzeug ${w.nummer}`;

  if (!w.offen) {
    return (
      <>
        <Kopf />
        <main className="wseite__kopf" style={{ minHeight: "80vh" }}>
          <div className="bahn">
            <Link className="zurueck" href="/#werkzeuge">← Werkzeugkiste</Link>
            <p className="kicker" style={{ marginTop: "2rem" }}>{label}</p>
            <h1>Noch nicht verraten.</h1>
            <p className="kurz">Dieses Werkzeug kommt mit Folge {w.ersteFolge?.nr}. Folg Fio, dann verpasst du es nicht.</p>
            <div style={{ marginTop: "2.5rem" }}><Kanaele /></div>
          </div>
        </main>
        <Fuss />
      </>
    );
  }

  const offen = s.werkzeuge.filter((x) => x.offen);
  const pos = offen.findIndex((x) => x.id === w.id);
  const vor = offen[pos - 1];
  const nach = offen[pos + 1];
  const folgen = w.folgen.filter((f) => s.online.some((o) => o.id === f.id) && f.video).map(({ id, nr, titel, label }) => ({ id, nr, titel, label }));

  return (
    <>
      <Kopf />
      <main>
        <section className="wseite__kopf">
          <span className="wseite__nr" aria-hidden>{w.nummer}</span>
          <div className="bahn wseite__raster">
            <Auf>
              <Link className="zurueck" href="/#werkzeuge">← Werkzeugkiste</Link>
              <p className="kicker" style={{ marginTop: "2rem" }}>{label}</p>
              <h1>{w.titel}</h1>
              <p className="kurz">{w.kurz}</p>
            </Auf>
            <WerkzeugObjekt src={`/img/${w.objekt}.webp`} />
          </div>
        </section>

        <section className="abschnitt" style={{ paddingTop: "3.5rem" }}>
          <div className="bahn" style={{ display: "grid", gap: "1.25rem" }}>
            <Auf className="dialog">
              <div className="blase blase--fio"><small>Fio</small>{w.fio}</div>
              <div className="blase blase--timo"><small>Timo</small>{w.timo}</div>
            </Auf>
            <Auf><p style={{ fontSize: "1.25rem", maxWidth: "42rem", fontWeight: 500, color: "#3b3b42", margin: "1.5rem 0 1rem" }}>{w.warum}</p></Auf>
            <div className="wseite__zwei">
              <Auf className="box box--statt">
                <h2>So nicht</h2>
                <div className="vergleich vergleich--statt"><ul>{w.statt.map((t) => <li key={t}>{t}</li>)}</ul></div>
              </Auf>
              <Auf className="box box--lieber" delay={0.08}>
                <h2>So besser</h2>
                <div className="vergleich vergleich--lieber"><ul>{w.lieber.map((t) => <li key={t}>{t}</li>)}</ul></div>
              </Auf>
            </div>
          </div>
        </section>

        <section className="abschnitt" style={{ paddingTop: 0 }}>
          <div className="bahn">
            <Auf className="abschnitt__kopf"><div><p className="kicker">Für deine Idee</p><h2>In drei Schritten.</h2></div></Auf>
            <div className="schritte">
              {w.schritte.map((x, k) => (
                <Auf key={x.titel} delay={k * 0.08} className="schritt"><b>{x.titel}</b><p>{x.text}</p></Auf>
              ))}
            </div>
            <Auf className="fehler"  delay={0.1}>
              <img src="/img/fio_skeptisch.webp" alt="" />
              <div><small>Der typische Fehler</small><p>{w.fehler}</p></div>
            </Auf>
          </div>
        </section>

        {folgen.length > 0 && (
          <section className="abschnitt" style={{ paddingTop: 0 }}>
            <div className="bahn">
              <Auf className="abschnitt__kopf"><div><p className="kicker">Im Video</p><h2>Fio probiert es aus.</h2></div></Auf>
            </div>
            <FolgenReihe folgen={folgen} naechste={null} naechsteIso={null} />
          </section>
        )}

        <section className="abschnitt" style={{ paddingTop: 0 }}>
          <div className="bahn">
            <div className="wnav">
              {vor ? <Link className="knopf knopf--hell" href={`/werkzeug/${vor.id}`}>← {vor.titel}</Link> : <span />}
              {nach ? <Link className="knopf" href={`/werkzeug/${nach.id}`}>{nach.titel} <span className="pfeil">→</span></Link>
                : <Link className="knopf" href="/#werkzeuge">Zur Werkzeugkiste <span className="pfeil">→</span></Link>}
            </div>
            <div style={{ marginTop: "4rem" }}><Kanaele /></div>
          </div>
        </section>
      </main>
      <Fuss />
    </>
  );
}
