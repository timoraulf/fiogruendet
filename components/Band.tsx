const Blatt = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <path d="M12 21c0-6 1-11 8-15-1 8-4 12-8 15Z" fill="currentColor" opacity=".9" />
    <path d="M12 21c0-5-1-9-7-12 0 6 3 10 7 12Z" fill="currentColor" opacity=".55" />
  </svg>
);

export default function Band({ eintraege, dunkel = false }: { eintraege: { klein: string; gross: string }[]; dunkel?: boolean }) {
  const liste = [...eintraege, ...eintraege, ...eintraege, ...eintraege];
  return (
    <div className={`band${dunkel ? " band--dunkel" : ""}`} aria-hidden>
      <div className="band__spur">
        {liste.map((e, k) => (
          <span className="band__eintrag" key={k}>
            <em>{e.klein}</em> {e.gross} <Blatt />
          </span>
        ))}
      </div>
    </div>
  );
}
