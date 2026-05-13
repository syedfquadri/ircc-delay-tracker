const blockedAuditFields = new Set([
  "uci",
  "applicationNumber",
  "passportNumber",
  "fullLegalName",
  "dateOfBirth",
  "address",
  "documentUpload"
]);

const redactedAuditFields = new Set(["privateNote"]);

export type AuditMetadata = {
  changedFields: string[];
  before: Record<string, unknown>;
  after: Record<string, unknown>;
};

export function buildAuditMetadata(
  before: Record<string, unknown>,
  after: Record<string, unknown>
): AuditMetadata {
  const fields = Array.from(
    new Set([...Object.keys(before), ...Object.keys(after)])
  ).sort();
  const changedFields: string[] = [];
  const beforeChanges: Record<string, unknown> = {};
  const afterChanges: Record<string, unknown> = {};

  for (const field of fields) {
    if (blockedAuditFields.has(field)) {
      continue;
    }

    if (stableValue(before[field]) === stableValue(after[field])) {
      continue;
    }

    changedFields.push(field);
    beforeChanges[field] = redactedValue(field, before[field]);
    afterChanges[field] = redactedValue(field, after[field]);
  }

  return {
    changedFields,
    before: beforeChanges,
    after: afterChanges
  };
}

function redactedValue(field: string, value: unknown): unknown {
  if (redactedAuditFields.has(field) && value !== undefined) {
    return "[redacted]";
  }

  return value;
}

function stableValue(value: unknown): string {
  return JSON.stringify(value);
}
