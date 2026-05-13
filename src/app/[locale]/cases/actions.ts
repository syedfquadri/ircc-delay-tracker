"use server";

import { revalidatePath } from "next/cache";
import { buildAuditMetadata } from "@/lib/audit/audit-log";
import { validateCaseInput } from "@/lib/cases/case-validation";
import { currentDateOnly } from "@/lib/date";
import { getDictionary } from "@/lib/i18n/dictionaries";
import {
  localizedPath,
  normalizeLocale,
  supportedLocales,
  type Locale
} from "@/lib/i18n/locales";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { verifyTurnstileToken } from "@/lib/turnstile";

export type CaseFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors: Record<string, string>;
};

export async function createCaseAction(
  _previousState: CaseFormState,
  formData: FormData
): Promise<CaseFormState> {
  const locale = localeFromFormData(formData);
  const dictionary = getDictionary(locale);
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return errorState(dictionary.messages.actions.supabaseNotConfigured);
  }

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return errorState(dictionary.messages.actions.signInRequired);
  }

  const turnstileToken = stringValue(formData, "cf-turnstile-response");
  const turnstile = await verifyTurnstileToken(turnstileToken);

  if (!turnstile.success) {
    return errorState(
      turnstileToken
        ? dictionary.messages.actions.turnstileFailed
        : dictionary.messages.actions.turnstileRequired
    );
  }

  const validation = validateCaseInput(formDataToCaseInput(formData));

  if (!validation.success) {
    return {
      status: "error",
      message: dictionary.messages.actions.checkFields,
      fieldErrors: Object.fromEntries(
        validation.errors.map((fieldError) => [
          fieldError.field,
          dictionary.validation.errors[fieldError.code]
        ])
      )
    };
  }

  const insertPayload = {
    owner_id: user.id,
    application_type: validation.data.applicationType,
    stream: validation.data.stream,
    residence_type: validation.data.residenceType,
    country_of_residence: validation.data.countryOfResidence,
    visa_office: validation.data.visaOffice,
    aor_date: validation.data.aorDate,
    biometrics_date: validation.data.biometricsDate,
    medical_date: validation.data.medicalDate,
    pal_date: validation.data.palDate,
    ppr_date: validation.data.pprDate,
    copr_date: validation.data.coprDate,
    current_stage: validation.data.currentStage,
    security_cv_status: validation.data.securityCvStatus,
    security_cv_start_date: validation.data.securityCvStartDate,
    last_ircc_update_date: validation.data.lastIrccUpdateDate,
    completed_date: validation.data.completedDate,
    private_note: validation.data.privateNote
  };

  const { data: createdCase, error } = await supabase
    .from("cases")
    .insert(insertPayload)
    .select("id")
    .single();

  if (error || !createdCase) {
    return errorState(dictionary.messages.actions.caseSaveFailed);
  }

  await supabase.from("case_audit_log").insert({
    actor_id: user.id,
    case_id: createdCase.id,
    action: "create",
    metadata: buildAuditMetadata({}, insertPayload)
  });

  revalidateLocalizedPath("/");
  revalidateLocalizedPath("/cases");

  return {
    status: "success",
    message: dictionary.messages.actions.caseCreated,
    fieldErrors: {}
  };
}

export async function completeCaseAction(formData: FormData) {
  const caseId = stringValue(formData, "caseId");
  const completedDate = stringValue(formData, "completedDate") || currentDateOnly();
  const supabase = await createServerSupabaseClient();

  if (!supabase || !caseId) {
    return;
  }

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return;
  }

  const updatePayload = {
    current_stage: "completed",
    completed_date: completedDate
  };

  const { error } = await supabase
    .from("cases")
    .update(updatePayload)
    .eq("id", caseId)
    .eq("owner_id", user.id);

  if (!error) {
    await supabase.from("case_audit_log").insert({
      actor_id: user.id,
      case_id: caseId,
      action: "update",
      metadata: buildAuditMetadata({}, updatePayload)
    });
  }

  revalidateLocalizedPath("/");
  revalidateLocalizedPath("/cases");
}

export async function deleteOwnCaseAction(formData: FormData) {
  const caseId = stringValue(formData, "caseId");
  const supabase = await createServerSupabaseClient();

  if (!supabase || !caseId) {
    return;
  }

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return;
  }

  const updatePayload = {
    moderation_status: "deleted",
    deleted_at: new Date().toISOString()
  };

  const { error } = await supabase
    .from("cases")
    .update(updatePayload)
    .eq("id", caseId)
    .eq("owner_id", user.id);

  if (!error) {
    await supabase.from("case_audit_log").insert({
      actor_id: user.id,
      case_id: caseId,
      action: "delete",
      metadata: buildAuditMetadata({}, updatePayload)
    });
  }

  revalidateLocalizedPath("/");
  revalidateLocalizedPath("/cases");
}

function formDataToCaseInput(formData: FormData) {
  return {
    applicationType: stringValue(formData, "applicationType"),
    stream: stringValue(formData, "stream"),
    residenceType: stringValue(formData, "residenceType"),
    countryOfResidence: stringValue(formData, "countryOfResidence"),
    visaOffice: stringValue(formData, "visaOffice"),
    aorDate: stringValue(formData, "aorDate"),
    biometricsDate: stringValue(formData, "biometricsDate"),
    medicalDate: stringValue(formData, "medicalDate"),
    palDate: stringValue(formData, "palDate"),
    pprDate: stringValue(formData, "pprDate"),
    coprDate: stringValue(formData, "coprDate"),
    currentStage: stringValue(formData, "currentStage"),
    securityCvStatus: stringValue(formData, "securityCvStatus"),
    securityCvStartDate: stringValue(formData, "securityCvStartDate"),
    lastIrccUpdateDate: stringValue(formData, "lastIrccUpdateDate"),
    completedDate: stringValue(formData, "completedDate"),
    privateNote: stringValue(formData, "privateNote")
  };
}

function localeFromFormData(formData: FormData): Locale {
  return normalizeLocale(stringValue(formData, "locale"));
}

function revalidateLocalizedPath(path: string) {
  for (const locale of supportedLocales) {
    revalidatePath(localizedPath(locale, path));
  }
}

function stringValue(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function errorState(message: string): CaseFormState {
  return {
    status: "error",
    message,
    fieldErrors: {}
  };
}
