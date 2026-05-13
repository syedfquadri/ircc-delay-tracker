import Link from "next/link";
import { LogIn } from "lucide-react";

export function EmptyState({
  title,
  message,
  actionHref,
  actionLabel
}: {
  title: string;
  message: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="empty-state">
      <h2>{title}</h2>
      <p>{message}</p>
      {actionHref && actionLabel ? (
        <Link className="button-link" href={actionHref}>
          <LogIn aria-hidden="true" size={18} />
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}
