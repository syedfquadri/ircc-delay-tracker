export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero-band">
        <div>
          <p className="eyebrow">Unofficial community tracker</p>
          <h1>Aggregate insight for PR cases stuck in verification</h1>
          <p className="lede">
            Track CV, additional verification, and enhanced security delays without
            exposing individual timelines or personal identifiers.
          </p>
        </div>
      </section>

      <section className="content-band">
        <div className="metric-grid" aria-label="Public aggregate summary">
          <div className="metric-card">
            <span className="metric-label">Tracked cases</span>
            <strong>0</strong>
            <span className="metric-note">Clean slate launch</span>
          </div>
          <div className="metric-card">
            <span className="metric-label">Median since AOR</span>
            <strong>-</strong>
            <span className="metric-note">Shown once enough records exist</span>
          </div>
          <div className="metric-card">
            <span className="metric-label">Security/CV median</span>
            <strong>-</strong>
            <span className="metric-note">Suppressed below privacy threshold</span>
          </div>
        </div>
      </section>

      <section className="content-band">
        <div className="notice">
          This site is not affiliated with IRCC and does not provide legal or
          immigration advice. Do not submit UCI, application number, passport
          details, date of birth, address, full legal name, or uploaded documents.
        </div>
      </section>
    </main>
  );
}
