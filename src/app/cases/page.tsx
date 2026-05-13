import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { getCurrentProfile } from "@/lib/auth/profile";
import { listCurrentUserCases } from "@/lib/cases/queries";
import { getSupabasePublicEnv } from "@/lib/supabase/env";
import { completeCaseAction, deleteOwnCaseAction } from "./actions";
import { CaseForm } from "./case-form";

export default async function CasesPage() {
  const env = getSupabasePublicEnv();
  const profile = await getCurrentProfile();

  if (!env.configured) {
    return (
      <main className="page-shell">
        <section className="content-band narrow">
          <EmptyState
            title="Supabase is not configured"
            message="Add Supabase environment variables before using login and submissions."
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
            actionHref="/login"
            actionLabel="Sign in"
            title="Sign in to submit a case"
            message="Submissions require Google login so admins can moderate abuse while public stats stay anonymous."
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
            <p className="eyebrow">My cases</p>
            <h1 className="page-title">Submit and maintain your timelines</h1>
          </div>
          <Link className="button-link secondary" href="/">
            Public insights
          </Link>
        </div>

        <div className="two-column">
          <section className="panel">
            <h2>Add a case</h2>
            <CaseForm />
          </section>

          <section className="panel">
            <h2>Your submitted cases</h2>
            <div className="case-list">
              {cases.length === 0 ? (
                <p className="muted">No cases submitted yet.</p>
              ) : (
                cases.map((caseRecord) => (
                  <article className="case-row" key={caseRecord.id}>
                    <div>
                      <strong>{caseRecord.stream}</strong>
                      <span>
                        {caseRecord.applicationType.replaceAll("_", " ")} · AOR{" "}
                        {caseRecord.aorDate}
                      </span>
                    </div>
                    <div className="pill-group">
                      <span className="pill">{caseRecord.currentStage}</span>
                      <span className="pill muted-pill">
                        {caseRecord.moderationStatus}
                      </span>
                    </div>
                    <div className="row-actions">
                      {caseRecord.currentStage !== "completed" ? (
                        <form action={completeCaseAction}>
                          <input name="caseId" type="hidden" value={caseRecord.id} />
                          <button className="text-button" type="submit">
                            Mark complete
                          </button>
                        </form>
                      ) : null}
                      <form action={deleteOwnCaseAction}>
                        <input name="caseId" type="hidden" value={caseRecord.id} />
                        <button className="text-button danger" type="submit">
                          Delete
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
