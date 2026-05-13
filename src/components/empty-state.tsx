import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import type { Route } from "next";

export function EmptyState({
  title,
  message,
  actionHref,
  actionLabel
}: {
  title: string;
  message: string;
  actionHref?: Route;
  actionLabel?: string;
}) {
  return (
    <div className="empty-state">
      <div className="empty-icon" aria-hidden="true">
        <ShieldCheck size={22} />
      </div>
      <div>
        <h2>{title}</h2>
        <p>{message}</p>
      </div>
      {actionHref && actionLabel ? (
        <Link className="button-link" href={actionHref}>
          {actionLabel}
          <ArrowRight aria-hidden="true" size={18} />
        </Link>
      ) : null}
    </div>
  );
}
