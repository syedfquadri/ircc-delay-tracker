export type AbuseSignal = {
  code:
    | "many_active_cases"
    | "rapid_repeated_edits"
    | "duplicate_like_cases"
    | "duplicate_fingerprint";
  severity: "low" | "medium" | "high";
  message: string;
};

export type AccountSignalInput = {
  activeCaseCount: number;
  editsLast24Hours: number;
  duplicateLikeCaseCount: number;
};

export type AbuseCaseFingerprint = {
  caseId: string;
  applicationType: "express_entry" | "non_express_entry";
  stream: string;
  aorDate: string;
  securityCvStartDate: string | null;
  countryOfResidence: string | null;
};

export function detectAccountSignals(input: AccountSignalInput): AbuseSignal[] {
  const signals: AbuseSignal[] = [];

  if (input.activeCaseCount > 5) {
    signals.push({
      code: "many_active_cases",
      severity: "medium",
      message: "Account has more active cases than expected for normal use."
    });
  }

  if (input.editsLast24Hours >= 10) {
    signals.push({
      code: "rapid_repeated_edits",
      severity: "medium",
      message: "Account made many case edits within the last 24 hours."
    });
  }

  if (input.duplicateLikeCaseCount > 0) {
    signals.push({
      code: "duplicate_like_cases",
      severity: "high",
      message: "Account has submissions that look like duplicate timelines."
    });
  }

  return signals;
}

export function detectDuplicateCaseSignals(
  existingCases: AbuseCaseFingerprint[],
  candidate: AbuseCaseFingerprint
): AbuseSignal[] {
  const candidateKey = fingerprintKey(candidate);
  const hasDuplicate = existingCases.some(
    (existing) =>
      existing.caseId !== candidate.caseId && fingerprintKey(existing) === candidateKey
  );

  if (!hasDuplicate) {
    return [];
  }

  return [
    {
      code: "duplicate_fingerprint",
      severity: "high",
      message: "Case matches another submission across key timeline fields."
    }
  ];
}

function fingerprintKey(caseRecord: AbuseCaseFingerprint): string {
  return [
    caseRecord.applicationType,
    normalize(caseRecord.stream),
    caseRecord.aorDate,
    caseRecord.securityCvStartDate ?? "",
    normalize(caseRecord.countryOfResidence)
  ].join("|");
}

function normalize(value: string | null): string {
  return (value ?? "").trim().toLowerCase();
}
