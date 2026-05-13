import { createServerSupabaseClient } from "@/lib/supabase/server";

export type CurrentProfile = {
  id: string;
  email: string;
  alias: string;
  role: "user" | "admin";
  status: "active" | "suspended" | "deleted";
};

export async function getCurrentProfile(): Promise<CurrentProfile | null> {
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return null;
  }

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data } = await supabase
    .from("profiles")
    .select("id,email,alias,role,status")
    .eq("id", user.id)
    .maybeSingle();

  if (!data) {
    return null;
  }

  return data as CurrentProfile;
}
