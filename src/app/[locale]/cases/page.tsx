import Link from "next/link";
import type { Route } from "next";
import { notFound } from "next/navigation";
import { EmptyState } from "@/components/empty-state";
import { getCurrentProfile } from "@/lib/auth/profile";
import { listCurrentUserCases } from "@/lib/cases/queries";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isSupportedLocale, localizedPath, type Locale } from "@/lib/i18n/locales";
import { getSupabasePublicEnv } from "@/lib/supabase/env";
import { completeCaseAction, deleteOwnCaseAction } from "./actions";
import { CaseForm } from "./case-form";

type CasesPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function CasesPage({ params }: CasesPageProps) {
  const locale = await getLocaleParam(params);
  const dictionary = getDictionary(locale);
  const env = getSupabasePublicEnv();
  const profile = await getCurrentProfile();

  if (!env.configured) {
    return (
      <main className="page-shell">
        <section className="content-band narrow">
          <EmptyState
            title={dictionary.cases.supabaseTitle}
            message={dictionary.cases.supabaseMessage}
          />
        </section>
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="page-shell">
        <section className="content-band narrow">
          <EmptyState
            actionHref={localizedPath(locale, "/login")}
            actionLabel={dictionary.common.actions.signIn}
            title={dictionary.cases.signInTitle}
            message={dictionary.cases.signInMessage}
          />
        </section>
      </main>
    );
  }

  const cases = await listCurrentUserCases();

  return (
    <main className="page-shell">
      <section className="content-band">
        <div className="section-head">
          <div>
            <p className="eyebrow">{dictionary.cases.eyebrow}</p>
            <h1 className="page-title">{dictionary.cases.title}</h1>
          </div>
          <Link className="button-link secondary" href={localizedPath(locale) as Route}>
            {dictionary.cases.publicInsights}
          </Link>
        </div>

        <div className="two-column">
          <section className="panel">
            <h2>{dictionary.cases.addCase}</h2>
            <CaseForm dictionary={dictionary} locale={locale} />
          </section>

          <section className="panel">
            <h2>{dictionary.cases.submittedCases}</h2>
            <div className="case-list">
              {cases.length === 0 ? (
                <p className="muted">{dictionary.cases.noCases}</p>
              ) : (
                cases.map((caseRecord) => (
                  <article className="case-row" key={caseRecord.id}>
                    <div>
                      <strong>{caseRecord.stream}</strong>
                      <span>
                        {labelFor(
                          dictionary.enums.applicationType,
                          caseRecord.applicationType
                        )}{" "}
                        · {dictionary.cases.caseSummarySeparator}{" "}
                        {caseRecord.aorDate}
                      </span>
                    </div>
                    <div className="pill-group">
                      <span className="pill">
                        {labelFor(dictionary.enums.stage, caseRecord.currentStage)}
                      </span>
                      <span className="pill muted-pill">
                        {labelFor(
                          dictionary.enums.moderationStatus,
                          caseRecord.moderationStatus
                        )}
                      </span>
                    </div>
                    <div className="row-actions">
                      {caseRecord.currentStage !== "completed" ? (
                        <form action={completeCaseAction}>
                          <input name="caseId" type="hidden" value={caseRecord.id} />
                          <button className="text-button" type="submit">
                            {dictionary.common.actions.markComplete}
                          </button>
                        </form>
                      ) : null}
                      <form action={deleteOwnCaseAction}>
                        <input name="caseId" type="hidden" value={caseRecord.id} />
                        <button className="text-button danger" type="submit">
                          {dictionary.common.actions.delete}
                        </button>
                      </form>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

function labelFor(labels: Record<string, string>, value: string): string {
  return labels[value] ?? value;
}

async function getLocaleParam(params: CasesPageProps["params"]): Promise<Locale> {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  return locale;
}
