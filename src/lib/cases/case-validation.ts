import { z } from "zod";

const sensitiveFields = [
  "uci",
  "applicationNumber",
  "passportNumber",
  "fullLegalName",
  "dateOfBirth",
  "address",
  "documentUpload"
] as const;

const datePattern = /^\d{4}-\d{2}-\d{2}$/;

const requiredText = (maxLength: number) =>
  z.string().trim().min(1).max(maxLength);

const optionalText = (maxLength: number) =>
  z.preprocess(
    (value) => {
      if (value === "" || value === null || value === undefined) {
        return null;
      }

      return typeof value === "string" ? value.trim() : value;
    },
    z.string().max(maxLength).nullable()
  );

const requiredDate = z.string().regex(datePattern);

const optionalDate = z.preprocess(
  (value) => {
    if (value === "" || value === null || value === undefined) {
      return null;
    }

    return value;
  },
  z.string().regex(datePattern).nullable()
);

const caseInputSchema = z.object({
  applicationType: z.enum(["express_entry", "non_express_entry"]),
  stream: requiredText(120),
  residenceType: z.enum(["inland", "outland", "unknown"]),
  countryOfResidence: optionalText(80),
  visaOffice: optionalText(80),
  aorDate: requiredDate,
  biometricsDate: optionalDate,
  medicalDate: optionalDate,
  palDate: optionalDate,
  pprDate: optionalDate,
  coprDate: optionalDate,
  currentStage: z.enum([
    "aor",
    "medical",
    "biometrics",
    "eligibility",
    "security_cv",
    "portal_ppr",
    "copr",
    "completed"
  ]),
  securityCvStatus: z.enum([
    "not_started",
    "cv_requested",
    "additional_verification",
    "enhanced_security",
    "security_screening",
    "unknown"
  ]),
  securityCvStartDate: optionalDate,
  lastIrccUpdateDate: optionalDate,
  completedDate: optionalDate,
  privateNote: optionalText(1200)
});

export type ValidatedCaseInput = z.infer<typeof caseInputSchema>;

export type CaseValidationError = {
  field: string;
  code:
    | "invalid_field"
    | "sensitive_field"
    | "future_date"
    | "date_before_aor";
  message: string;
};

export type CaseValidationResult =
  | { success: true; data: ValidatedCaseInput }
  | { success: false; errors: CaseValidationError[] };

export function validateCaseInput(input: unknown): CaseValidationResult {
  const sensitiveErrors = collectSensitiveFieldErrors(input);
  const parsed = caseInputSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      errors: [
        ...sensitiveErrors,
        ...parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          code: "invalid_field" as const,
          message: issue.message
        }))
      ]
    };
  }

  const dateErrors = validateDateOrder(parsed.data);
  const errors = [...sensitiveErrors, ...dateErrors];

  if (errors.length > 0) {
    return { success: false, errors };
  }

  return { success: true, data: parsed.data };
}

function collectSensitiveFieldErrors(input: unknown): CaseValidationError[] {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return [];
  }

  return sensitiveFields
    .filter((field) => Object.hasOwn(input, field))
    .map((field) => ({
      field,
      code: "sensitive_field",
      message: "Do not submit personal IRCC identifiers or documents."
    }));
}

function validateDateOrder(data: ValidatedCaseInput): CaseValidationError[] {
  const errors: CaseValidationError[] = [];
  const aor = parseDateOnly(data.aorDate);

  for (const [field, value] of Object.entries(data)) {
    if (field.endsWith("Date") && typeof value === "string") {
      const parsed = parseDateOnly(value);

      if (parsed > todayStartUtc()) {
        errors.push({
          field,
          code: "future_date",
          message: "Dates cannot be in the future."
        });
      }
    }
  }

  const orderedFields: Array<keyof ValidatedCaseInput> = [
    "securityCvStartDate",
    "completedDate"
  ];

  for (const field of orderedFields) {
    const value = data[field];

    if (typeof value === "string" && parseDateOnly(value) < aor) {
      errors.push({
        field,
        code: "date_before_aor",
        message: "This date cannot be before the AOR date."
      });
    }
  }

  return errors;
}

function parseDateOnly(value: string): number {
  const [year, month, day] = value.split("-").map(Number);

  return Date.UTC(year, month - 1, day);
}

function todayStartUtc(): number {
  const now = new Date();

  return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
}
