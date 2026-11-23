export default function Marquee({ items, label }: { items: string[]; label?: string }) {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-label={label ?? items.join(", ")} role="img">
      <div className="marquee__track" aria-hidden="true">
        {[0, 1].map((k) => (
          <span key={k} style={{ display: "inline-flex" }}>
            {row.map((t, i) => (
              <span className="marquee__item" key={i}>
                {t}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
