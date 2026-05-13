import { EmptyState } from "@/components/empty-state";
import { getCurrentProfile } from "@/lib/auth/profile";
import { listAdminCases } from "@/lib/cases/queries";
import { moderateCaseAction } from "./actions";

export default async function AdminPage() {
  const profile = await getCurrentProfile();

  if (!profile) {
    return (
      <main className="page-shell">
        <section className="content-band narrow">
          <EmptyState
            actionHref="/login"
            actionLabel="Sign in"
            title="Admin sign-in required"
            message="Moderation tools are available only to admin accounts."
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
            title="Admin access required"
            message="Your account is signed in, but it is not assigned the admin role."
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
            <p className="eyebrow">Moderation</p>
            <h1 className="page-title">Review submitted cases</h1>
          </div>
        </div>

        <section className="panel">
          <div className="moderation-brief">
            <strong>Moderation focus</strong>
            <span>
              Keep rows that match delayed PR verification tracking. Flag broad
              processing-time entries, duplicates, spam, sensitive identifiers,
              and notes that could expose a person publicly if mishandled.
            </span>
          </div>
          <div className="table-like">
            <div className="table-row table-head">
              <span>Alias</span>
              <span>Stream</span>
              <span>Stage</span>
              <span>Status</span>
              <span>AOR</span>
            </div>
            {cases.length === 0 ? (
              <p className="muted">No submitted cases are available.</p>
            ) : (
              cases.map((caseRecord) => (
                <article className="table-row" key={caseRecord.id}>
                  <span>
                    <strong>{caseRecord.alias ?? "No alias"}</strong>
                    <small>{caseRecord.email ?? "No email"}</small>
                  </span>
                  <span>{caseRecord.stream}</span>
                  <span>{caseRecord.currentStage}</span>
                  <span>{caseRecord.moderationStatus}</span>
                  <span className="admin-actions">
                    <small>{caseRecord.aorDate}</small>
                    <ModerationButton caseId={caseRecord.id} label="Flag" status="flagged" />
                    <ModerationButton caseId={caseRecord.id} label="Hide" status="hidden" />
                    <ModerationButton caseId={caseRecord.id} label="Restore" status="active" />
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
