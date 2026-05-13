export type PublicCaseRecord = {
  id: string;
  applicationType: "express_entry" | "non_express_entry";
  currentStage:
    | "aor"
    | "medical"
    | "biometrics"
    | "eligibility"
    | "security_cv"
    | "portal_ppr"
    | "copr"
    | "completed";
  moderationStatus: "active" | "flagged" | "hidden" | "deleted";
  aorDate: string;
  securityCvStartDate: string | null;
  completedDate: string | null;
};

export type PublicAnalytics = {
  totalCases: number;
  visibility:
    | { canShowStats: true }
    | { canShowStats: false; reason: "minimum_group_size" };
  applicationTypeCounts: Record<string, number>;
  stageCounts: Record<string, number>;
  medianDaysSinceAor: number | null;
  medianDaysInSecurityCv: number | null;
  medianCompletedDurationDays: number | null;
};

export type PublicAnalyticsOptions = {
  minimumGroupSize: number;
  today: string;
};

export function buildPublicAnalytics(
  records: PublicCaseRecord[],
  options: PublicAnalyticsOptions
): PublicAnalytics {
  const visible = records.filter((record) => record.moderationStatus === "active");
  const totalCases = visible.length;

  if (totalCases < options.minimumGroupSize) {
    return {
      totalCases,
      visibility: { canShowStats: false, reason: "minimum_group_size" },
      applicationTypeCounts: {},
      stageCounts: {},
      medianDaysSinceAor: null,
      medianDaysInSecurityCv: null,
      medianCompletedDurationDays: null
    };
  }

  return {
    totalCases,
    visibility: { canShowStats: true },
    applicationTypeCounts: countBy(visible, (record) => record.applicationType),
    stageCounts: countBy(visible, (record) => record.currentStage),
    medianDaysSinceAor: median(
      visible.map((record) => daysBetween(record.aorDate, options.today))
    ),
    medianDaysInSecurityCv: median(
      visible
        .filter((record) => record.securityCvStartDate)
        .map((record) =>
          daysBetween(
            record.securityCvStartDate as string,
            record.completedDate ?? options.today
          )
        )
    ),
    medianCompletedDurationDays: median(
      visible
        .filter((record) => record.completedDate)
        .map((record) => daysBetween(record.aorDate, record.completedDate as string))
    )
  };
}

function countBy<T>(
  values: T[],
  getKey: (value: T) => string
): Record<string, number> {
  const counts = values.reduce<Record<string, number>>((accumulator, value) => {
    const key = getKey(value);
    accumulator[key] = (accumulator[key] ?? 0) + 1;
    return accumulator;
  }, {});

  return Object.fromEntries(
    Object.entries(counts).sort(([left], [right]) => left.localeCompare(right))
  );
}

function median(values: number[]): number | null {
  if (values.length === 0) {
    return null;
  }

  const sorted = [...values].sort((left, right) => left - right);
  const middle = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 1) {
    return sorted[middle];
  }

  return (sorted[middle - 1] + sorted[middle]) / 2;
}

function daysBetween(start: string, end: string): number {
  const millisecondsPerDay = 24 * 60 * 60 * 1000;

  return Math.round((parseDateOnly(end) - parseDateOnly(start)) / millisecondsPerDay);
}

function parseDateOnly(value: string): number {
  const [year, month, day] = value.split("-").map(Number);

  return Date.UTC(year, month - 1, day);
}
