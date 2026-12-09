import type { Metadata } from "next";
import Kopf from "@/components/Kopf";
import Fuss from "@/components/Fuss";

export const metadata: Metadata = { title: "Impressum", robots: { index: false } };

export default function Impressum() {
  return (
    <>
      <Kopf />
      <main className="recht">
        <div className="bahn">
          <article>
            <h1>Impressum</h1>
            <h2>Angaben gemäß § 5 DDG</h2>
            <p>Timo Raulf Consulting<br />Timo Raulf<br />Bardowicker Straße 3<br />21357 Wittorf<br />Deutschland</p>
            <h2>Kontakt</h2>
            <p>E-Mail: <a href="mailto:timo@raulf-consulting.com">timo@raulf-consulting.com</a></p>
            <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
            <p>Timo Raulf, Anschrift wie oben</p>
            <h2>Verbraucherstreitbeilegung</h2>
            <p>Ich bin nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
            <h2>Haftung für Inhalte</h2>
            <p>Als Diensteanbieter bin ich gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Eine Verpflichtung, übermittelte oder gespeicherte fremde Informationen zu überwachen, besteht nicht. Sobald mir eine konkrete Rechtsverletzung bekannt wird, entferne ich die betreffenden Inhalte umgehend.</p>
            <h2>Haftung für Links</h2>
            <p>Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte ich keinen Einfluss habe. Für diese fremden Inhalte übernehme ich keine Gewähr; verantwortlich ist der jeweilige Anbieter. Werden mir Rechtsverletzungen bekannt, entferne ich solche Links umgehend.</p>
            <h2>Hinweis zu KI-Inhalten</h2>
            <p>Die Figuren Fio und Timo sowie ihre Stimmen in den Videos sind mit KI erstellt. Inhalte und Werkzeuge stammen von Timo Raulf.</p>
          </article>
        </div>
      </main>
      <Fuss />
    </>
  );
}
