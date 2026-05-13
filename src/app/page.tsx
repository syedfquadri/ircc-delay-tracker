import { Activity, Clock, ShieldCheck } from "lucide-react";
import { BarList } from "@/components/bar-list";
import { EmptyState } from "@/components/empty-state";
import { StatCard } from "@/components/stat-card";
import { buildPublicAnalytics } from "@/lib/analytics/public-analytics";
import { listPublicCaseRecords } from "@/lib/cases/queries";
import { currentDateOnly } from "@/lib/date";
import { getMarketPositioning } from "@/lib/positioning/market-positioning";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const caseRecords = await listPublicCaseRecords();
  const analytics = buildPublicAnalytics(caseRecords, {
    minimumGroupSize: 3,
    today: currentDateOnly()
  });
  const positioning = getMarketPositioning();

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
          <StatCard
            icon={<Activity aria-hidden="true" size={20} />}
            label="Tracked cases"
            note="Only active, moderated records count"
            value={analytics.totalCases}
          />
          <StatCard
            icon={<Clock aria-hidden="true" size={20} />}
            label="Median since AOR"
            note="Shown after privacy threshold is met"
            value={
              analytics.medianDaysSinceAor === null
                ? "-"
                : `${analytics.medianDaysSinceAor} days`
            }
          />
          <StatCard
            icon={<ShieldCheck aria-hidden="true" size={20} />}
            label="Security/CV median"
            note="Calculated from known security/CV start dates"
            value={
              analytics.medianDaysInSecurityCv === null
                ? "-"
                : `${analytics.medianDaysInSecurityCv} days`
            }
          />
        </div>
      </section>

      <section className="content-band">
        <div className="positioning-band">
          <div>
            <p className="eyebrow">Focused tracker</p>
            <h2>{positioning.headline}</h2>
            <p>{positioning.primaryAudience}</p>
            <p>{positioning.summary}</p>
          </div>
          <div className="positioning-list">
            {positioning.differentiators.map((item) => (
              <div className="positioning-item" key={item}>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="content-band">
        {analytics.visibility.canShowStats ? (
          <div className="two-column">
            <BarList title="By application type" values={analytics.applicationTypeCounts} />
            <BarList title="By current stage" values={analytics.stageCounts} />
          </div>
        ) : (
          <EmptyState
            actionHref="/cases"
            actionLabel="Submit your case"
            title="More records needed"
            message="Detailed charts appear once enough people submit cases to protect anonymity."
          />
        )}
      </section>

      <section className="content-band">
        <div className="notice">
          This site is not affiliated with IRCC, does not provide legal or
          immigration advice, and is not a replacement for official processing
          times. Do not submit UCI, application number, passport details, date
          of birth, address, full legal name, or uploaded documents.
        </div>
      </section>
    </main>
  );
}
