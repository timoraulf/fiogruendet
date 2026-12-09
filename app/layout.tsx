import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const funnel = localFont({ src: "./fonts/funnel.woff2", variable: "--font-funnel", weight: "300 800", display: "swap" });
const instrument = localFont({ src: "./fonts/instrument.woff2", variable: "--font-instrument", weight: "400 700", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://fiogruendet.de"),
  title: { default: "Fio gründet. Du lernst mit.", template: "%s · Fio gründet" },
  description:
    "Fio hat ständig neue Geschäftsideen. Mentor Timo zeigt ihm, wie Profis aus dem Venture Studio prüfen, welche taugt. Kurzvideos und alle Werkzeuge zum Nachmachen.",
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "Fio gründet",
    title: "Fio gründet. Du lernst mit.",
    description: "Kurzvideos übers Gründen: jede Folge ein Profi-Werkzeug.",
    url: "https://fiogruendet.de",
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#2BE0CA" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${funnel.variable} ${instrument.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
