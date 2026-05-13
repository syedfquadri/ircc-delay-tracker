import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isSupportedLocale, type Locale } from "@/lib/i18n/locales";
import { getSupabasePublicEnv } from "@/lib/supabase/env";
import { SignInButton } from "./sign-in-button";

type LoginPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function LoginPage({ params }: LoginPageProps) {
  const locale = await getLocaleParam(params);
  const dictionary = getDictionary(locale);
  const env = getSupabasePublicEnv();

  return (
    <main className="page-shell">
      <section className="content-band narrow">
        <div className="panel">
          <p className="eyebrow">{dictionary.login.eyebrow}</p>
          <h1 className="page-title">{dictionary.login.title}</h1>
          <p className="lede compact">{dictionary.login.lede}</p>
          <SignInButton
            envError={dictionary.login.envError}
            label={dictionary.login.continueWithGoogle}
            locale={locale}
          />
          {!env.configured ? (
            <div className="notice">{dictionary.login.supabaseNotice}</div>
          ) : null}
        </div>
      </section>
    </main>
  );
}

async function getLocaleParam(params: LoginPageProps["params"]): Promise<Locale> {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  return locale;
}
