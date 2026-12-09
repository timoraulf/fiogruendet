# fiogruendet.de

Landingpage für „Fio gründet“ (Next.js auf Vercel).

- Inhalte: `lib/inhalte.ts` (Folgen mit Datum, Werkzeuge, Wachstumsstufen)
- Neue Folge: Eintrag in `FOLGEN` + `public/folgen/<id>.mp4` und `<id>.jpg` (540 px breit)
- Folgen und Werkzeuge erscheinen automatisch ab ihrem Datum um 18 Uhr (Berlin)
- Vorschau eines späteren Stands: `FIO_VORSCHAU_DATUM=2026-12-14 npm run build && npm start`
- Kurzlinks: `/1` … `/9` → `/werkzeug/<n>`, `/m1` → Mythos 1
- Buffer-Originale (volle Qualität, für das Posting): `public/p/<token>/<id>.mp4` — nicht verlinkt, `noindex`
