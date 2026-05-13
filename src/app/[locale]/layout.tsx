import type { Metadata, Route } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { LanguageSelector } from "@/components/language-selector";
import { getDictionary } from "@/lib/i18n/dictionaries";
import {
  getLanguageOptions,
  isSupportedLocale,
  localizedPath,
  localeHtmlLang,
  supportedLocales,
  type Locale
} from "@/lib/i18n/locales";

type LocaleParams = {
  params: Promise<unknown>;
};

export function generateStaticParams() {
  return supportedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params
}: LocaleParams): Promise<Metadata> {
  const locale = await getLocaleParam(params);
  const dictionary = getDictionary(locale);

  return {
    title: dictionary.metadata.title,
    description: dictionary.metadata.description
  };
}

export default async function LocaleLayout({
  children,
  params
}: Readonly<
  {
    children: React.ReactNode;
  } & LocaleParams
>) {
  const locale = await getLocaleParam(params);
  const dictionary = getDictionary(locale);
  const headerStore = await headers();
  const currentPathname =
    headerStore.get("x-ircc-pathname") ?? localizedPath(locale);
  const languageOptions = getLanguageOptions(
    currentPathname,
    locale,
    dictionary.common.languages
  );

  return (
    <div lang={localeHtmlLang[locale]}>
      <header className="site-header">
        <Link className="brand" href={localizedPath(locale) as Route}>
          {dictionary.common.appName}
        </Link>
        <nav aria-label={dictionary.common.nav.ariaLabel}>
          <Link href={localizedPath(locale) as Route}>
            {dictionary.common.nav.insights}
          </Link>
          <Link href={localizedPath(locale, "/cases") as Route}>
            {dictionary.common.nav.myCases}
          </Link>
          <Link href={localizedPath(locale, "/admin") as Route}>
            {dictionary.common.nav.admin}
          </Link>
        </nav>
        <LanguageSelector
          ariaLabel={dictionary.common.languageSwitcher}
          currentLocale={locale}
          options={languageOptions}
        />
      </header>
      {children}
    </div>
  );
}

async function getLocaleParam(params: LocaleParams["params"]): Promise<Locale> {
  const resolvedParams = await params;
  const locale =
    resolvedParams &&
    typeof resolvedParams === "object" &&
    "locale" in resolvedParams &&
    typeof resolvedParams.locale === "string"
      ? resolvedParams.locale
      : undefined;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  return locale;
}
