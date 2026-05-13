import type { PublicCaseRecord } from "@/lib/analytics/public-analytics";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createServiceRoleSupabaseClient } from "@/lib/supabase/service";

export type UserCaseSummary = {
  id: string;
  applicationType: string;
  stream: string;
  currentStage: string;
  moderationStatus: string;
  aorDate: string;
  securityCvStatus: string;
  updatedAt: string;
};

export type AdminCaseSummary = UserCaseSummary & {
  ownerId: string;
  alias: string | null;
  email: string | null;
  privateNote: string | null;
  createdAt: string;
};

export async function listPublicCaseRecords(): Promise<PublicCaseRecord[]> {
  const supabase = createServiceRoleSupabaseClient();

  if (!supabase) {
    return [];
  }

  const { data, error } = await supabase
    .from("cases")
    .select(
      "id,application_type,current_stage,moderation_status,aor_date,security_cv_start_date,completed_date"
    )
    .eq("moderation_status", "active");

  if (error || !data) {
    return [];
  }

  return data.map((row) => ({
    id: String(row.id),
    applicationType: row.application_type as PublicCaseRecord["applicationType"],
    currentStage: row.current_stage as PublicCaseRecord["currentStage"],
    moderationStatus: row.moderation_status as PublicCaseRecord["moderationStatus"],
    aorDate: String(row.aor_date),
    securityCvStartDate: row.security_cv_start_date
      ? String(row.security_cv_start_date)
      : null,
    completedDate: row.completed_date ? String(row.completed_date) : null
  }));
}

export async function listCurrentUserCases(): Promise<UserCaseSummary[]> {
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return [];
  }

  const { data } = await supabase
    .from("cases")
    .select(
      "id,application_type,stream,current_stage,moderation_status,aor_date,security_cv_status,updated_at"
    )
    .order("updated_at", { ascending: false });

  return (data ?? []).map((row) => ({
    id: String(row.id),
    applicationType: String(row.application_type),
    stream: String(row.stream),
    currentStage: String(row.current_stage),
    moderationStatus: String(row.moderation_status),
    aorDate: String(row.aor_date),
    securityCvStatus: String(row.security_cv_status),
    updatedAt: String(row.updated_at)
  }));
}

export async function listAdminCases(): Promise<AdminCaseSummary[]> {
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return [];
  }

  const { data } = await supabase
    .from("cases")
    .select(
      "id,owner_id,application_type,stream,current_stage,moderation_status,aor_date,security_cv_status,private_note,created_at,updated_at,profiles(alias,email)"
    )
    .order("updated_at", { ascending: false })
    .limit(100);

  return (data ?? []).map((row) => {
    const profile = Array.isArray(row.profiles) ? row.profiles[0] : row.profiles;

    return {
      id: String(row.id),
      ownerId: String(row.owner_id),
      applicationType: String(row.application_type),
      stream: String(row.stream),
      currentStage: String(row.current_stage),
      moderationStatus: String(row.moderation_status),
      aorDate: String(row.aor_date),
      securityCvStatus: String(row.security_cv_status),
      privateNote: row.private_note ? String(row.private_note) : null,
      alias: profile?.alias ? String(profile.alias) : null,
      email: profile?.email ? String(profile.email) : null,
      createdAt: String(row.created_at),
      updatedAt: String(row.updated_at)
    };
  });
}
