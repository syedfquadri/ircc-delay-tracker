import { SignInButton } from "./sign-in-button";
import { getSupabasePublicEnv } from "@/lib/supabase/env";

export default function LoginPage() {
  const env = getSupabasePublicEnv();

  return (
    <main className="page-shell">
      <section className="content-band narrow">
        <div className="panel">
          <p className="eyebrow">Login required to submit</p>
          <h1 className="page-title">Sign in to manage your timeline</h1>
          <p className="lede compact">
            Google sign-in helps reduce spam while keeping public insights anonymous.
            Your email is visible only to admins for moderation.
          </p>
          <SignInButton />
          {!env.configured ? (
            <div className="notice">
              Supabase is not configured yet. Add
              `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
              to enable Google login.
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
