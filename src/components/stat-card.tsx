import type { ReactNode } from "react";

export function StatCard({
  label,
  value,
  note,
  icon
}: {
  label: string;
  value: string | number;
  note: string;
  icon?: ReactNode;
}) {
  return (
    <div className="metric-card">
      <div className="metric-head">
        <span className="metric-label">{label}</span>
        {icon}
      </div>
      <strong>{value}</strong>
      <span className="metric-note">{note}</span>
    </div>
  );
}
