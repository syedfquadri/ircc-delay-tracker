"use server";

import { revalidatePath } from "next/cache";
import { buildAuditMetadata } from "@/lib/audit/audit-log";
import { getCurrentProfile } from "@/lib/auth/profile";
import { localizedPath, supportedLocales } from "@/lib/i18n/locales";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const allowedStatuses = new Set(["active", "flagged", "hidden", "deleted"]);

export async function moderateCaseAction(formData: FormData) {
  const profile = await getCurrentProfile();
  const supabase = await createServerSupabaseClient();
  const caseId = stringValue(formData, "caseId");
  const moderationStatus = stringValue(formData, "moderationStatus");

  if (!supabase || !profile || profile.role !== "admin" || !caseId) {
    return;
  }

  if (!allowedStatuses.has(moderationStatus)) {
    return;
  }

  const updatePayload = {
    moderation_status: moderationStatus,
    deleted_at:
      moderationStatus === "deleted" ? new Date().toISOString() : null
  };

  const { error } = await supabase
    .from("cases")
    .update(updatePayload)
    .eq("id", caseId);

  if (!error) {
    await supabase.from("case_audit_log").insert({
      actor_id: profile.id,
      case_id: caseId,
      action: moderationStatus === "flagged" ? "flag" : "admin_update",
      metadata: buildAuditMetadata({}, updatePayload)
    });
  }

  revalidateLocalizedPath("/");
  revalidateLocalizedPath("/admin");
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
