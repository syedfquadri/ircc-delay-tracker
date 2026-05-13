"use client";

import { LogIn } from "lucide-react";
import { useState } from "react";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { localizedPath, type Locale } from "@/lib/i18n/locales";

export function SignInButton({
  envError,
  label,
  locale
}: {
  envError: string;
  label: string;
  locale: Locale;
}) {
  const [error, setError] = useState<string | null>(null);

  async function signIn() {
    const supabase = createBrowserSupabaseClient();

    if (!supabase) {
      setError(envError);
      return;
    }

    const nextPath = localizedPath(locale, "/cases");
    const redirectTo = new URL("/auth/callback", window.location.origin);
    redirectTo.searchParams.set("next", nextPath);

    const { error: signInError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: redirectTo.toString()
      }
    });

    if (signInError) {
      setError(signInError.message);
    }
  }

  return (
    <div className="stack">
      <button className="primary-button" onClick={signIn} type="button">
        <LogIn aria-hidden="true" size={18} />
        {label}
      </button>
      {error ? <p className="form-error">{error}</p> : null}
    </div>
  );
}
