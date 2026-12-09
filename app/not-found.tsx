import Link from "next/link";
export default function NichtGefunden() {
  return (
    <main className="recht" style={{ textAlign: "center", minHeight: "80vh" }}>
      <div className="bahn">
        <img src="/img/fio_oh.webp" alt="" style={{ width: 180, margin: "0 auto 1.5rem" }} />
        <h1>Hier wächst noch nichts.</h1>
        <p style={{ marginBottom: "2rem" }}>Diese Seite gibt es nicht. Fio sucht noch.</p>
        <Link className="knopf" href="/">Zur Startseite</Link>
      </div>
    </main>
  );
}
