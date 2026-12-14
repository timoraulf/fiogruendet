// Alle Inhalte der Seite an einer Stelle.
// Neue Folge: Eintrag in FOLGEN ergänzen (Video nach public/folgen/<id>.mp4 + .jpg).
// Neues Werkzeug: Eintrag in WERKZEUGE ergänzen. Sichtbar wird beides automatisch ab "datum" um VEROEFFENTLICHUNG_UHR.

export const VEROEFFENTLICHUNG_UHR = 18; // Uhrzeit (Berlin), ab der eine Folge des Tages als online gilt

export const KANAELE = [
  { name: "Instagram", handle: "@fiogruendet", url: "https://www.instagram.com/fiogruendet/", farbe: "#E1306C" },
  { name: "TikTok", handle: "@fiogruendet", url: "https://www.tiktok.com/@fiogruendet", farbe: "#17171B" },
  { name: "YouTube", handle: "@fiogruendet", url: "https://www.youtube.com/@fiogruendet", farbe: "#FF0033" },
] as const;

export const TIMO_URL = "https://raulf-consulting.com";

export type Folge = {
  id: string;
  nr: number;
  datum: string; // JJJJ-MM-TT
  titel: string;
  werkzeug: string; // id aus WERKZEUGE
  label: string; // wie im Video oben links
  hook: string; // erster Satz von Fio
  video: boolean;
};

export const FOLGEN: Folge[] = [
  { id: "f01_foodtruck", nr: 1, datum: "2026-12-08", titel: "Mein 48.000-€-Foodtruck", werkzeug: "1", label: "Werkzeug 1",
    hook: "Ich kauf mir einen Foodtruck. Für 48.000 Euro!", video: true },
  { id: "f02_ideenklau", nr: 2, datum: "2026-12-09", titel: "Die geheime App-Idee", werkzeug: "m1", label: "Mythos 1",
    hook: "Meine App-Idee verrate ich niemandem!", video: true },
  { id: "f03_verleih_app", nr: 3, datum: "2026-12-10", titel: "App in einem Wochenende", werkzeug: "2", label: "Werkzeug 2",
    hook: "Ich hab am Wochenende mit KI eine App gebaut!", video: true },
  { id: "f04_bewerbungstool", nr: 4, datum: "2026-12-11", titel: "Bewerbung in 10 Sekunden", werkzeug: "3", label: "Werkzeug 3",
    hook: "Meine App schreibt Bewerbungen in zehn Sekunden!", video: true },
  { id: "f05_physio_funktionen", nr: 5, datum: "2026-12-12", titel: "40 Funktionen", werkzeug: "3", label: "Werkzeug 3 · Fehler",
    hook: "Meine Software für Physiopraxen hat 40 Funktionen!", video: true },
  { id: "f06_physio_remix", nr: 6, datum: "2026-12-13", titel: "„Klingt interessant!“", werkzeug: "1", label: "Werkzeug 1 · Remix",
    hook: "Würden Sie meine Software kaufen?", video: true },
  { id: "f07_fahrradwerkstatt", nr: 7, datum: "2026-12-14", titel: "Für alle mit Fahrrad", werkzeug: "4", label: "Werkzeug 4",
    hook: "Meine Werkstatt ist für alle, die ein Fahrrad haben!", video: true },
  { id: "f08_mealprep", nr: 8, datum: "2026-12-15", titel: "Erstmal gratis", werkzeug: "5", label: "Werkzeug 5",
    hook: "Mein Meal-Prep-Service startet erstmal gratis!", video: true },
];

export type Werkzeug = {
  id: string;
  art: "werkzeug" | "mythos";
  nummer: string; // Anzeige: "1", "2" … oder "M1"
  titel: string;
  kurz: string;
  warum: string;
  statt: string[];
  lieber: string[];
  schritte: { titel: string; text: string }[];
  fehler: string;
  objekt: string; // Bild in public/img
  fio: string; // Fios Satz aus dem Video
  timo: string; // Timos Antwort
};

export const WERKZEUGE: Werkzeug[] = [
  {
    id: "1", art: "werkzeug", nummer: "1", titel: "Frag nach dem Gestern.",
    kurz: "Frag nicht, ob jemand kaufen würde. Frag, was er zuletzt wirklich getan hat.",
    warum: "Auf „Würdest du das kaufen?“ sagen die meisten Ja. Das kostet sie nichts und ist höflich. Was jemand gestern getan und bezahlt hat, zeigt dir dagegen, ob das Problem echt ist.",
    statt: ["„Würdest du das kaufen?“", "„Fändest du das gut?“"],
    lieber: ["„Wann hattest du das Problem zuletzt?“", "„Was hast du dann gemacht?“", "„Was hat es dich gekostet?“"],
    schritte: [
      { titel: "Die Richtigen fragen", text: "Such dir zehn Leute, die das Problem haben könnten. Freunde und Familie zählen nicht." },
      { titel: "Nur nach Vergangenem fragen", text: "Letztes Mal, was getan, was bezahlt. Keine Fragen nach „würdest“ oder „könntest“." },
      { titel: "Taten notieren", text: "Schreib Beträge, Häufigkeiten und Umwege auf. Meinungen und Komplimente streichst du." },
    ],
    fehler: "Freunde fragen. Die sind höflich, und auf Höflichkeit baust du kein Geschäft.",
    objekt: "uhr_rueckwaerts",
    fio: "Alle meine Freunde sagen: Veganer Döner? Geniale Idee!",
    timo: "Natürlich. Es sind ja deine Freunde.",
  },
  {
    id: "m1", art: "mythos", nummer: "M1", titel: "Sag es laut. Hör zu.",
    kurz: "Ideen werden fast nie geklaut. Teuer ist, nie zu erfahren, ob jemand sie will.",
    warum: "Die Idee ist das Billigste am Gründen, teuer ist die Arbeit danach. Wer seine Idee versteckt, verzichtet auf das Wichtigste: ehrliche Reaktionen von Menschen, die sie brauchen könnten.",
    statt: ["Idee im Tresor lassen", "Erst alles fertig bauen"],
    lieber: ["Zehn Leuten davon erzählen", "Zuhören statt verteidigen", "Nachfragen, was sie heute tun"],
    schritte: [
      { titel: "Einen Satz formulieren", text: "Für wen ist es, und welches Problem verschwindet? Mehr brauchst du nicht." },
      { titel: "Erzählen, nicht pitchen", text: "Erzähl die Idee zehn Leuten aus der Zielgruppe und frag dann nach ihrem Alltag." },
      { titel: "Reaktionen sammeln", text: "Notiere, wer nachhakt, wer etwas Ähnliches schon nutzt und wer gar nicht reagiert." },
    ],
    fehler: "Schweigen. Dann erfährst du nie, ob überhaupt jemand die Idee will.",
    objekt: "tresor",
    fio: "Ich hab eine geniale App-Idee. Aber die verrate ich niemandem!",
    timo: "Ich höre jedes Jahr Hunderte Ideen. Geklaut hab ich keine einzige.",
  },
  {
    id: "2", art: "werkzeug", nummer: "2", titel: "Erst verkaufen, dann bauen.",
    kurz: "Teste mit einem einfachen Angebot, ob jemand reagiert, bevor du das Produkt baust.",
    warum: "Mit KI ist eine App in zwei Tagen gebaut. Nutzer zu finden dauert Monate. Wenn auf einen Zettel im Treppenhaus niemand anruft, lädt auch niemand die App.",
    statt: ["Erst bauen", "Dann Nutzer suchen"],
    lieber: ["Angebot in einem Satz zeigen", "Anfragen zählen", "Bauen, was gefragt ist"],
    schritte: [
      { titel: "Angebot mit Preis", text: "Ein Satz, ein Preis. Zum Beispiel: „Bohrmaschine leihen · 5 €“." },
      { titel: "Dort zeigen, wo Kunden sind", text: "Aushang, Nachbarschaftsgruppe, direktes Gespräch. Kein Logo, keine Website nötig." },
      { titel: "Reaktionen zählen", text: "Anrufe, Anfragen, Anzahlungen. Kommt nichts zurück, weißt du es, bevor du Monate baust." },
    ],
    fehler: "Die fertige App für den Beweis halten. Fertig heißt nicht gefragt.",
    objekt: "bohrmaschine",
    fio: "Ich hab am Wochenende mit KI eine App gebaut!",
    timo: "Stark. Wie viele Nachbarn nutzen sie?",
  },
  {
    id: "3", art: "werkzeug", nummer: "3", titel: "Problem vor Lösung.",
    kurz: "Kunden kaufen keine Funktionen. Sie kaufen das Ende ihres Problems.",
    warum: "Schnell, schick, 40 Funktionen: Das alles hilft nichts, wenn es am falschen Problem ansetzt. Ein echtes Problem tut weh, passiert oft und kostet heute schon Geld oder Zeit.",
    statt: ["„Was kann meine App alles?“", "„Für alle!“"],
    lieber: ["Wer genau?", "Welches Problem genau?", "Was kostet es heute?"],
    schritte: [
      { titel: "Problem-Satz schreiben", text: "Wer hat welches Problem, und was kostet es ihn heute? Ein Satz, kein Absatz." },
      { titel: "Im Gespräch prüfen", text: "Wie oft passiert das? Was ist beim letzten Mal passiert? Was hat es gekostet?" },
      { titel: "Funktionen streichen", text: "Alles, was nicht direkt auf dieses Problem einzahlt, fliegt raus. Vorerst." },
    ],
    fehler: "Funktionen sammeln statt Probleme lösen.",
    objekt: "stoppuhr",
    fio: "Meine App schreibt Bewerbungen in zehn Sekunden!",
    timo: "Und welches Problem haben die genau?",
  },
  {
    id: "4", art: "werkzeug", nummer: "4", titel: "Wer genau ist dein Kunde?",
    kurz: "„Für alle“ ist keine Zielgruppe. Starte mit denen, die das Problem heute schon schmerzt.",
    warum: "Ein riesiger Markt klingt gut, hilft dir aber morgen früh nicht weiter. Du brauchst eine Gruppe, die das Problem jetzt hat, es sofort spürt und dafür zahlt.",
    statt: ["„Alle, die ein Fahrrad haben“"],
    lieber: ["„Pendler, deren Reifen um 7:30 Uhr platt ist“"],
    schritte: [
      { titel: "Situation statt Zielgruppe", text: "Beschreib, wer wann und wo das Problem hat. Je konkreter, desto besser." },
      { titel: "Den größten Druck finden", text: "Wer verliert am meisten, wenn das Problem bleibt? Dort fängst du an." },
      { titel: "Genau dorthin gehen", text: "Morgens an den Bahnhof, nicht „überall“. Der Rest kommt danach." },
    ],
    fehler: "Überall sein wollen. Überall ist nirgends.",
    objekt: "fahrrad_werkstatt",
    fio: "Meine mobile Fahrradwerkstatt ist für alle mit Fahrrad!",
    timo: "Und wo stellst du dich morgen früh hin?",
  },
  {
    id: "5", art: "werkzeug", nummer: "5", titel: "Preis früh testen.",
    kurz: "Gratis testet nur, ob es gratis gut ist. Lass vorbestellen, mit kleiner Anzahlung.",
    warum: "Was nichts kostet, finden fast alle gut. Ob jemand wirklich kauft, merkst du erst, wenn Geld fließt. Eine kleine Anzahlung trennt Interesse von echter Nachfrage.",
    statt: ["„Wir starten erstmal gratis.“", "„Würdest du dafür zahlen?“"],
    lieber: ["„Vorbestellen für 10 € Anzahlung.“", "„Der Platz ist reserviert, sobald du zahlst.“"],
    schritte: [
      { titel: "Preis festlegen", text: "Nimm einen ehrlichen Preis, den du auch später verlangen willst. Kein Probepreis von null." },
      { titel: "Vorbestellung anbieten", text: "Eine einfache Seite oder Nachricht: Was es gibt, wann, was es kostet. Dazu eine kleine Anzahlung." },
      { titel: "Zahlungen zählen", text: "Zähl, wer zahlt, nicht wer „Gefällt mir“ sagt. Wer nicht zahlt, hat dir eine ehrliche Antwort gegeben." },
    ],
    fehler: "Gratis starten und hoffen, dass später jemand zahlt.",
    objekt: "sparschwein",
    fio: "Mein Meal-Prep-Service startet erstmal gratis!",
    timo: "Gratis lieben alle. Gratis testet nur, ob es gratis gut ist.",
  },
];

export const STUFEN = [
  { name: "Keimling", phase: "Idee", text: "Viele Ideen, wenig Ahnung. Aber neugierig." },
  { name: "Wurzeln", phase: "Validierung", text: "Fio prüft, bevor er baut. Die Wurzeln greifen." },
  { name: "Erste Blätter", phase: "Erste Kunden", text: "Die ersten zahlen. Jetzt wird es ernst." },
  { name: "Junger Baum", phase: "Unternehmer", text: "Ein Geschäft, das trägt." },
];

// ---- Zeitlogik (Berlin) ----
function berlinJetzt(): { datum: string; stunde: number } {
  // Nur zum Testen: FIO_VORSCHAU_DATUM=2026-12-15 tut so, als wäre heute dieser Tag (20 Uhr)
  if (process.env.FIO_VORSCHAU_DATUM) return { datum: process.env.FIO_VORSCHAU_DATUM, stunde: 20 };
  const teile = new Intl.DateTimeFormat("de-DE", {
    timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date());
  const g = (t: string) => teile.find((p) => p.type === t)?.value ?? "";
  return { datum: `${g("year")}-${g("month")}-${g("day")}`, stunde: Number(g("hour")) };
}

export function istOnline(datum: string): boolean {
  const j = berlinJetzt();
  if (datum < j.datum) return true;
  if (datum > j.datum) return false;
  return j.stunde >= VEROEFFENTLICHUNG_UHR;
}

/** Zeitpunkt (ISO, UTC) der Veröffentlichung einer Folge – für den Countdown im Browser. */
export function veroeffentlichungIso(datum: string): string {
  // Berliner Zeit im Dezember = UTC+1, im Sommer UTC+2
  const probe = new Date(`${datum}T12:00:00Z`);
  const off = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Berlin", timeZoneName: "shortOffset" })
    .formatToParts(probe).find((p) => p.type === "timeZoneName")?.value ?? "GMT+1";
  const h = Number(off.replace("GMT", "") || "0");
  const utcStunde = VEROEFFENTLICHUNG_UHR - h;
  return new Date(Date.UTC(Number(datum.slice(0, 4)), Number(datum.slice(5, 7)) - 1, Number(datum.slice(8, 10)), utcStunde)).toISOString();
}

export function stand() {
  const online = FOLGEN.filter((f) => istOnline(f.datum));
  const naechste = FOLGEN.find((f) => !istOnline(f.datum)) ?? null;
  const werkzeugOnline = new Set(online.map((f) => f.werkzeug));
  return {
    online,
    naechste,
    naechsteIso: naechste ? veroeffentlichungIso(naechste.datum) : null,
    neueste: online[online.length - 1] ?? null,
    werkzeuge: WERKZEUGE.map((w) => ({
      ...w,
      offen: werkzeugOnline.has(w.id),
      folgen: online.filter((f) => f.werkzeug === w.id),
      ersteFolge: FOLGEN.find((f) => f.werkzeug === w.id) ?? null,
    })),
  };
}

export type Stand = ReturnType<typeof stand>;
export type WerkzeugMitStand = Stand["werkzeuge"][number];

export function datumKurz(datum: string) {
  const d = new Date(`${datum}T12:00:00Z`);
  return new Intl.DateTimeFormat("de-DE", { weekday: "short", day: "numeric", month: "numeric", timeZone: "UTC" }).format(d);
}
