import Link from "next/link";
import type { Route } from "next";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  Database,
  ShieldCheck
} from "lucide-react";
import { notFound } from "next/navigation";
import { BarList } from "@/components/bar-list";
import { EmptyState } from "@/components/empty-state";
import { StatCard } from "@/components/stat-card";
import { buildPublicAnalytics } from "@/lib/analytics/public-analytics";
import { listPublicCaseRecords } from "@/lib/cases/queries";
import { currentDateOnly } from "@/lib/date";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isSupportedLocale, localizedPath, type Locale } from "@/lib/i18n/locales";

export const dynamic = "force-dynamic";

type HomePageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function HomePage({ params }: HomePageProps) {
  const locale = await getLocaleParam(params);
  const dictionary = getDictionary(locale);
  const caseRecords = await listPublicCaseRecords();
  const analytics = buildPublicAnalytics(caseRecords, {
    minimumGroupSize: 3,
    today: currentDateOnly()
  });

  return (
    <main className="page-shell">
      <section className="hero-band">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">{dictionary.home.eyebrow}</p>
            <h1>{dictionary.home.title}</h1>
            <p className="lede">{dictionary.home.lede}</p>
            <div className="hero-actions">
              <Link
                className="button-link"
                href={localizedPath(locale, "/cases") as Route}
              >
                {dictionary.home.submitCase}
                <ArrowRight aria-hidden="true" size={18} />
              </Link>
              <Link
                className="button-link secondary"
                href={localizedPath(locale, "/login") as Route}
              >
                {dictionary.home.signInWithGoogle}
              </Link>
            </div>
          </div>
          <aside className="hero-panel" aria-label={dictionary.home.scopeAria}>
            <div className="hero-panel-head">
              <Database aria-hidden="true" size={20} />
              <strong>{dictionary.home.scopeTitle}</strong>
            </div>
            <dl>
              {dictionary.home.scopeItems.map((item) => (
                <div key={item.term}>
                  <dt>{item.term}</dt>
                  <dd>{item.description}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="content-band">
        <div className="metric-grid" aria-label={dictionary.home.metricsAria}>
          <StatCard
            icon={<Activity aria-hidden="true" size={20} />}
            label={dictionary.home.trackedCases}
            note={dictionary.home.trackedCasesNote}
            value={analytics.totalCases}
          />
          <StatCard
            icon={<Clock aria-hidden="true" size={20} />}
            label={dictionary.home.medianSinceAor}
            note={dictionary.home.medianSinceAorNote}
            value={
              analytics.medianDaysSinceAor === null
                ? dictionary.common.emptyValue
                : `${analytics.medianDaysSinceAor} ${dictionary.common.days}`
            }
          />
          <StatCard
            icon={<ShieldCheck aria-hidden="true" size={20} />}
            label={dictionary.home.securityCvMedian}
            note={dictionary.home.securityCvMedianNote}
            value={
              analytics.medianDaysInSecurityCv === null
                ? dictionary.common.emptyValue
                : `${analytics.medianDaysInSecurityCv} ${dictionary.common.days}`
            }
          />
        </div>
      </section>

      <section className="content-band">
        <div className="positioning-band">
          <div>
            <p className="eyebrow">{dictionary.home.focusedEyebrow}</p>
            <h2>{dictionary.home.positioning.headline}</h2>
            <p>{dictionary.home.positioning.primaryAudience}</p>
            <p>{dictionary.home.positioning.summary}</p>
          </div>
          <div className="positioning-list">
            {dictionary.home.positioning.differentiators.map((item) => (
              <div className="positioning-item" key={item}>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="content-band">
        <div className="promise-grid" aria-label={dictionary.home.promisesAria}>
          {dictionary.home.positioning.publicPromises.map((promise) => (
            <div className="promise-item" key={promise}>
              <CheckCircle2 aria-hidden="true" size={20} />
              <span>{promise}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="content-band">
        {analytics.visibility.canShowStats ? (
          <div className="two-column">
            <BarList
              labels={dictionary.enums.applicationType}
              title={dictionary.home.chartApplicationType}
              values={analytics.applicationTypeCounts}
            />
            <BarList
              labels={dictionary.enums.stage}
              title={dictionary.home.chartCurrentStage}
              values={analytics.stageCounts}
            />
          </div>
        ) : (
          <EmptyState
            actionHref={localizedPath(locale, "/cases")}
            actionLabel={dictionary.home.submitCase}
            title={dictionary.home.moreRecordsTitle}
            message={dictionary.home.moreRecordsMessage}
          />
        )}
      </section>

      <section className="content-band">
        <div className="notice">{dictionary.home.notice}</div>
      </section>
    </main>
  );
}

async function getLocaleParam(params: HomePageProps["params"]): Promise<Locale> {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  return locale;
}
