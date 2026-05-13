"use client";

import { LogIn } from "lucide-react";
import { useState } from "react";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

export function SignInButton() {
  const [error, setError] = useState<string | null>(null);

  async function signIn() {
    const supabase = createBrowserSupabaseClient();

    if (!supabase) {
      setError("Supabase environment variables are not configured yet.");
      return;
    }

    const { error: signInError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`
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
        Continue with Google
      </button>
      {error ? <p className="form-error">{error}</p> : null}
    </div>
  );
}
