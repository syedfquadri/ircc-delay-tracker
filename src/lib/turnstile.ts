export type TurnstileResult =
  | { success: true; skipped: boolean }
  | { success: false; message: string };

export async function verifyTurnstileToken(token: string | null): Promise<TurnstileResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    return { success: true, skipped: true };
  }

  if (!token) {
    return { success: false, message: "Security check is required. Please retry." };
  }

  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: {
      "content-type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams({
      secret,
      response: token
    })
  });
  const payload = (await response.json()) as { success?: boolean };

  if (!payload.success) {
    return { success: false, message: "Security check failed. Please retry." };
  }

  return { success: true, skipped: false };
}
