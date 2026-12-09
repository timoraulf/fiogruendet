import type { Metadata } from "next";
import Kopf from "@/components/Kopf";
import Fuss from "@/components/Fuss";

export const metadata: Metadata = { title: "Datenschutz", robots: { index: false } };

export default function Datenschutz() {
  return (
    <>
      <Kopf />
      <main className="recht">
        <div className="bahn">
          <article>
            <h1>Datenschutz</h1>
            <p>Stand: Dezember 2026</p>
            <p>
              Diese Website setzt keine Cookies, bindet keine externen Schriften, Karten oder Videoplattformen ein und erstellt keine Nutzerprofile.
              Schriften und Videos werden von dieser Website selbst ausgeliefert. Personenbezogene Daten fallen nur bei den unten beschriebenen
              Server-Protokollen und der anonymen Reichweitenmessung an oder wenn Sie mir selbst eine E-Mail schreiben.
            </p>

            <h2>Verantwortlicher</h2>
            <p>Timo Raulf Consulting<br />Bardowicker Straße 3<br />21357 Wittorf<br />Deutschland<br />E-Mail: <a href="mailto:timo@raulf-consulting.com">timo@raulf-consulting.com</a></p>
            <p>Ein Datenschutzbeauftragter ist nicht bestellt, da die gesetzlichen Voraussetzungen hierfür nicht vorliegen.</p>

            <h2>Hosting und Server-Protokolldateien</h2>
            <p>
              Diese Website wird bei der Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA, gehostet und über deren weltweites
              Auslieferungsnetz bereitgestellt. Vercel verarbeitet die Daten in meinem Auftrag auf Grundlage eines Vertrags über Auftragsverarbeitung
              nach Artikel 28 DSGVO. Für Übermittlungen in die USA sind die EU-Standardvertragsklauseln Bestandteil dieses Vertrags.
            </p>
            <p>Bei jedem Aufruf werden automatisch Informationen in Server-Protokollen gespeichert, die Ihr Browser übermittelt:</p>
            <ul>
              <li>IP-Adresse des anfragenden Geräts</li>
              <li>Datum und Uhrzeit des Zugriffs</li>
              <li>Name und URL der abgerufenen Datei</li>
              <li>übertragene Datenmenge und Meldung über den erfolgreichen Abruf</li>
              <li>verwendeter Browser und Betriebssystem</li>
              <li>zuvor besuchte Seite, sofern übermittelt</li>
            </ul>
            <p>
              Rechtsgrundlage ist Artikel 6 Absatz 1 Buchstabe f DSGVO. Mein berechtigtes Interesse liegt im technisch fehlerfreien Betrieb und in der
              Sicherheit der Website. Eine Zusammenführung mit anderen Datenquellen findet nicht statt. Die Protokolldaten werden nach kurzer Zeit
              automatisch gelöscht.
            </p>

            <h2>Reichweitenmessung mit Vercel Web Analytics</h2>
            <p>
              Um zu sehen, wie viele Menschen die Seite besuchen und welche Inhalte genutzt werden, verwende ich Vercel Web Analytics. Dabei werden
              keine Cookies gesetzt und keine Daten im Endgerät gespeichert. Besuche werden über einen Wert erkannt, der aus Anfragedaten gebildet,
              nur für einen Tag gültig ist und keine Wiedererkennung über mehrere Tage oder Websites erlaubt. Erfasst werden aufgerufene Seiten,
              Herkunftsseite, Land, Browser, Betriebssystem und Gerätetyp; ich sehe ausschließlich zusammengefasste Zahlen.
            </p>
            <p>
              Rechtsgrundlage ist Artikel 6 Absatz 1 Buchstabe f DSGVO. Mein berechtigtes Interesse liegt darin, die Inhalte dieses Projekts anhand
              anonymer Nutzungszahlen zu verbessern. Anbieter ist Vercel Inc. (siehe Hosting).
            </p>

            <h2>Kontaktaufnahme per E-Mail</h2>
            <p>
              Wenn Sie mir eine E-Mail schreiben, verarbeite ich Ihre Angaben, um Ihre Anfrage zu beantworten. Rechtsgrundlage ist Artikel 6 Absatz 1
              Buchstabe b DSGVO, soweit Ihre Nachricht der Anbahnung eines Vertrags dient, ansonsten Artikel 6 Absatz 1 Buchstabe f DSGVO. Ihre
              Nachricht bleibt gespeichert, bis die Anfrage abschließend bearbeitet ist, und danach so lange, wie gesetzliche Aufbewahrungsfristen es
              verlangen.
            </p>

            <h2>Externe Links</h2>
            <p>
              Diese Website verlinkt auf die Profile von „Fio gründet“ bei Instagram, TikTok und YouTube sowie auf raulf-consulting.com. Es handelt sich
              um einfache Links: Erst wenn Sie einen davon anklicken, wird die jeweilige Seite geöffnet, und erst dann gelten die
              Datenschutzbestimmungen des jeweiligen Anbieters.
            </p>

            <h2>Ihre Rechte</h2>
            <p>
              Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18),
              Datenübertragbarkeit (Art. 20) und Widerspruch gegen Verarbeitungen auf Grundlage von Artikel 6 Absatz 1 Buchstabe f DSGVO (Art. 21).
              Eine formlose Nachricht an die oben genannte E-Mail-Adresse genügt.
            </p>
            <p>
              Außerdem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren, zum Beispiel bei der Landesbeauftragten für den
              Datenschutz Niedersachsen, Prinzenstraße 5, 30159 Hannover.
            </p>
          </article>
        </div>
      </main>
      <Fuss />
    </>
  );
}
