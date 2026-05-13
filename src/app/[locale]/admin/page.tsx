import { notFound } from "next/navigation";
import { EmptyState } from "@/components/empty-state";
import { getCurrentProfile } from "@/lib/auth/profile";
import { listAdminCases } from "@/lib/cases/queries";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isSupportedLocale, localizedPath, type Locale } from "@/lib/i18n/locales";
import { moderateCaseAction } from "./actions";

type AdminPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function AdminPage({ params }: AdminPageProps) {
  const locale = await getLocaleParam(params);
  const dictionary = getDictionary(locale);
  const profile = await getCurrentProfile();

  if (!profile) {
    return (
      <main className="page-shell">
        <section className="content-band narrow">
          <EmptyState
            actionHref={localizedPath(locale, "/login")}
            actionLabel={dictionary.common.actions.signIn}
            title={dictionary.admin.signInTitle}
            message={dictionary.admin.signInMessage}
          />
        </section>
      </main>
    );
  }

  if (profile.role !== "admin") {
    return (
      <main className="page-shell">
        <section className="content-band narrow">
          <EmptyState
            title={dictionary.admin.accessTitle}
            message={dictionary.admin.accessMessage}
          />
        </section>
      </main>
    );
  }

  const cases = await listAdminCases();

  return (
    <main className="page-shell">
      <section className="content-band">
        <div className="section-head">
          <div>
            <p className="eyebrow">{dictionary.admin.eyebrow}</p>
            <h1 className="page-title">{dictionary.admin.title}</h1>
          </div>
        </div>

        <section className="panel">
          <div className="moderation-brief">
            <strong>{dictionary.admin.focusTitle}</strong>
            <span>{dictionary.admin.focusDescription}</span>
          </div>
          <div className="table-like">
            <div className="table-row table-head">
              <span>{dictionary.common.labels.alias}</span>
              <span>{dictionary.common.labels.stream}</span>
              <span>{dictionary.common.labels.currentStage}</span>
              <span>{dictionary.common.labels.moderationStatus}</span>
              <span>{dictionary.common.labels.aorDate}</span>
            </div>
            {cases.length === 0 ? (
              <p className="muted">{dictionary.admin.noCases}</p>
            ) : (
              cases.map((caseRecord) => (
                <article className="table-row" key={caseRecord.id}>
                  <span>
                    <strong>{caseRecord.alias ?? dictionary.admin.noAlias}</strong>
                    <small>{caseRecord.email ?? dictionary.admin.noEmail}</small>
                  </span>
                  <span>{caseRecord.stream}</span>
                  <span>{labelFor(dictionary.enums.stage, caseRecord.currentStage)}</span>
                  <span>
                    {labelFor(
                      dictionary.enums.moderationStatus,
                      caseRecord.moderationStatus
                    )}
                  </span>
                  <span className="admin-actions">
                    <small>{caseRecord.aorDate}</small>
                    <ModerationButton
                      caseId={caseRecord.id}
                      label={dictionary.common.actions.flag}
                      status="flagged"
                    />
                    <ModerationButton
                      caseId={caseRecord.id}
                      label={dictionary.common.actions.hide}
                      status="hidden"
                    />
                    <ModerationButton
                      caseId={caseRecord.id}
                      label={dictionary.common.actions.restore}
                      status="active"
                    />
                  </span>
                </article>
              ))
            )}
          </div>
        </section>
      </section>
    </main>
  );
}

function ModerationButton({
  caseId,
  label,
  status
}: {
  caseId: string;
  label: string;
  status: string;
}) {
  return (
    <form action={moderateCaseAction}>
      <input name="caseId" type="hidden" value={caseId} />
      <input name="moderationStatus" type="hidden" value={status} />
      <button className="text-button" type="submit">
        {label}
      </button>
    </form>
  );
}

function labelFor(labels: Record<string, string>, value: string): string {
  return labels[value] ?? value;
}

async function getLocaleParam(params: AdminPageProps["params"]): Promise<Locale> {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  return locale;
}
