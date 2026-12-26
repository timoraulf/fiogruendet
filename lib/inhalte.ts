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
  werkzeug?: string; // id aus WERKZEUGE (Sonderfolgen ohne Werkzeug)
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
    hook: "Mein Meal-Prep-Service startet erstmal gratis!", video: true },  { id: "f09_pitchdeck", nr: 9, datum: "2026-12-16", titel: "30 Seiten Pitchdeck", werkzeug: "m2", label: "Mythos 2",
    hook: "Mein Pitchdeck hat dreißig Seiten!", video: true },
  { id: "f10_hundekekse", nr: 10, datum: "2026-12-17", titel: "1.000 Bestellungen", werkzeug: "6", label: "Werkzeug 6",
    hook: "Tausend Bestellungen Hundekekse! Ich bin reich!", video: true },
  { id: "f11_weihnachtsdeko", nr: 11, datum: "2026-12-18", titel: "Shop in drei Wochen", werkzeug: "2", label: "Werkzeug 2 · Remix",
    hook: "Ich bau einen Online-Shop für Weihnachtsdeko!", video: true },
  { id: "f12_cafe", nr: 12, datum: "2026-12-19", titel: "Logo steht, Möbel auch", werkzeug: "7", label: "Werkzeug 7",
    hook: "Mein Café! Logo steht, Möbel sind ausgesucht!", video: true },
  { id: "f13_konkurrenz", nr: 13, datum: "2026-12-20", titel: "Niemand macht das!", werkzeug: "8", label: "Werkzeug 8",
    hook: "Ich hab gesucht: Niemand macht das!", video: true },
  { id: "f14_geschenkbox", nr: 14, datum: "2026-12-21", titel: "Für jeden!", werkzeug: "4", label: "Werkzeug 4 · Remix",
    hook: "Meine Geschenkboxen sind für jeden!", video: true },
  { id: "f15_bingo", nr: 15, datum: "2026-12-23", titel: "Gründer-Bingo", label: "Weihnachts-Special",
    hook: "Morgen kommt die Familie? Ich hab Bingo-Karten dabei!", video: true },
  { id: "f16_wunschzettel", nr: 16, datum: "2026-12-25", titel: "Mein Wunschzettel", label: "Weihnachts-Special",
    hook: "Mein Wunschzettel als Gründer!", video: true },
  { id: "f17_mythen", nr: 17, datum: "2026-12-27", titel: "Fünf Mythen in 30 Sekunden", label: "Mythen-Check",
    hook: "Man braucht eine geniale Idee.", video: true },
  { id: "f18_kassenbon", nr: 18, datum: "2026-12-29", titel: "Fios 2026 als Kassenbon", label: "Jahresrückblick",
    hook: "Mein Gründerjahr auf einem Kassenbon!", video: true },
  { id: "f19_kalender", nr: 19, datum: "2026-12-31", titel: "2027 gründe ich!", label: "Silvester-Special",
    hook: "2027 gründe ich!", video: true },
  { id: "f20_feuerprobe", nr: 20, datum: "2027-01-02", titel: "Fio macht die Feuerprobe", label: "KI sinnvoll",
    hook: "Meine neue Idee: ein Brotzeit-Abo fürs Büro!", video: true },
  { id: "f21_ki_gegenspieler", nr: 21, datum: "2027-01-04", titel: "Die KI sagt, meine Idee ist genial", label: "KI sinnvoll #1",
    hook: "Die KI sagt, meine Idee ist genial!", video: true },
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
  {
    id: "m2", art: "mythos", nummer: "M2", titel: "Erst Kunden, dann Investoren.",
    kurz: "Investoren kaufen Beweise, keine Folien. Zehn Kunden mit Namen schlagen dreißig Seiten Pitchdeck.",
    warum: "Ein dickes Pitchdeck ohne Kunden ist eine Behauptung. Erste zahlende oder fest zugesagte Kunden sind ein Beweis, und genau den suchen Investoren.",
    statt: ["„Erst brauche ich Geld, dann suche ich Kunden.“"],
    lieber: ["„Hier sind zehn Kunden, die es schon nutzen oder bezahlt haben.“"],
    schritte: [
      { titel: "Zehn Namen sammeln", text: "Such dir an einem Wochenende zehn echte Kunden, die zusagen, testen oder vorbestellen." },
      { titel: "Auf eine Seite bringen", text: "Problem, Lösung, zehn Kunden, nächster Schritt. Mehr braucht es am Anfang nicht." },
      { titel: "Dann erst pitchen", text: "Mit Beweisen sprichst du anders mit Investoren, oder merkst, dass du sie noch gar nicht brauchst." },
    ],
    fehler: "Monate ins Pitchdeck stecken, bevor ein einziger Kunde existiert.",
    objekt: "pitchdeck",
    fio: "Mein Pitchdeck hat dreißig Seiten! Jetzt fehlen nur noch Investoren.",
    timo: "Wie viele Kunden stehen drin?",
  },
  {
    id: "6", art: "werkzeug", nummer: "6", titel: "Rechne einen Kunden durch.",
    kurz: "Mehr Kunden machen Verlust nicht kleiner. Rechne erst aus, was dir ein einziger Kunde bringt.",
    warum: "Wenn ein Verkauf Geld kostet statt bringt, vervielfacht Wachstum nur den Verlust. Die Rechnung für einen Kunden zeigt dir früh, ob dein Modell trägt.",
    statt: ["„Wir machen das über die Menge.“"],
    lieber: ["„Preis minus alle Kosten pro Bestellung = ?“"],
    schritte: [
      { titel: "Preis notieren", text: "Was zahlt ein Kunde für eine Bestellung, ohne Rabatte schönzurechnen?" },
      { titel: "Alle Kosten pro Stück", text: "Material, Versand, Verpackung, Gebühren. Auch die kleinen Posten zählen." },
      { titel: "Erst dann skalieren", text: "Bleibt pro Kunde etwas übrig? Wenn nicht: Preis, Kosten oder Modell ändern, bevor du wächst." },
    ],
    fehler: "Bestellungen feiern, ohne zu wissen, was jede einzelne kostet.",
    objekt: "hundekeks",
    fio: "Tausend Bestellungen Hundekekse! Ich bin reich!",
    timo: "Was bleibt dir pro Packung?",
  },
  {
    id: "7", art: "werkzeug", nummer: "7", titel: "Die riskanteste Annahme zuerst.",
    kurz: "Prüf zuerst, was dein Startup killen kann. Logo und Möbel lassen sich später ändern.",
    warum: "Jede Idee steht auf Annahmen. Manche sind harmlos, eine ist meist tödlich. Wer zuerst die gefährlichste prüft, spart Zeit und Geld.",
    statt: ["Mit Logo, Website und Einrichtung anfangen."],
    lieber: ["„Was muss stimmen, damit das funktioniert? Was davon ist am unsichersten?“"],
    schritte: [
      { titel: "Annahmen aufschreiben", text: "Alles, was stimmen muss: genug Kunden, richtiger Preis, passende Lage, machbare Kosten." },
      { titel: "Nach Risiko sortieren", text: "Was wäre am schlimmsten, wenn es falsch ist, und ist zugleich am unsichersten?" },
      { titel: "Diese zuerst testen", text: "Klein und schnell: eine Woche zählen, zehn Gespräche, eine Vorbestellung." },
    ],
    fehler: "Mit dem Angenehmen anfangen statt mit dem Gefährlichen.",
    objekt: "zaehlgeraet",
    fio: "Mein Café! Logo steht, Möbel sind ausgesucht!",
    timo: "Wie viele Leute laufen da morgens vorbei?",
  },
  {
    id: "8", art: "werkzeug", nummer: "8", titel: "„Keine Konkurrenz“ ist ein Warnsignal.",
    kurz: "Keine Konkurrenz heißt oft: kein Markt. Konkurrenz beweist, dass jemand zahlt.",
    warum: "Wenn niemand ein Problem löst, ist es oft nicht schmerzhaft genug, um dafür zu zahlen. Konkurrenten zeigen dir dagegen, dass es Nachfrage gibt.",
    statt: ["„Niemand macht das, also bin ich der Erste!“"],
    lieber: ["„Wer löst das Problem heute, auch mit Umwegen oder Excel?“"],
    schritte: [
      { titel: "Breiter suchen", text: "Nicht nur nach deiner Lösung suchen, sondern danach, wie Leute das Problem heute lösen." },
      { titel: "Nach Zahlungen fragen", text: "Gibt jemand heute Geld oder Zeit dafür aus? Das ist dein eigentlicher Wettbewerb." },
      { titel: "Besser sein", text: "Finde, wo die bestehenden Lösungen nerven, und setz genau dort an." },
    ],
    fehler: "Fehlende Konkurrenz für einen Vorteil halten, ohne zu fragen, warum.",
    objekt: "lupe",
    fio: "Ich hab gesucht: Niemand macht das! Ich bin der Erste!",
    timo: "Hast du dich mal gefragt, warum?",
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
