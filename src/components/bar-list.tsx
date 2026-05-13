export function BarList({
  title,
  values,
  labels = {}
}: {
  title: string;
  values: Record<string, number>;
  labels?: Record<string, string>;
}) {
  const max = Math.max(1, ...Object.values(values));

  return (
    <section className="panel">
      <h2>{title}</h2>
      <div className="bar-list">
        {Object.entries(values).map(([label, value]) => (
          <div className="bar-row" key={label}>
            <div className="bar-row-label">
              <span>{labels[label] ?? formatLabel(label)}</span>
              <strong>{value}</strong>
            </div>
            <div className="bar-track" aria-hidden="true">
              <div
                className="bar-fill"
                style={{ width: `${Math.max(8, (value / max) * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function formatLabel(value: string) {
  return value
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
