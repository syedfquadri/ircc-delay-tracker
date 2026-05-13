export const supportedLocales = ["en", "fr", "zh"] as const;

export type Locale = (typeof supportedLocales)[number];

export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  fr: "Français canadien",
  zh: "简体中文"
};

export const localeHtmlLang: Record<Locale, string> = {
  en: "en",
  fr: "fr-CA",
  zh: "zh-Hans"
};

export function isSupportedLocale(value: string | undefined): value is Locale {
  return Boolean(value && supportedLocales.includes(value as Locale));
}

export function normalizeLocale(value: string | undefined): Locale {
  return isSupportedLocale(value) ? value : defaultLocale;
}

export function localizedPath(locale: Locale, path: string = "/"): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  if (normalizedPath === "/") {
    return `/${locale}`;
  }

  return `/${locale}${normalizedPath}`;
}

export function switchLocalePath(pathname: string, locale: Locale): string {
  const parts = pathname.split("/");

  if (isSupportedLocale(parts[1])) {
    parts[1] = locale;
    return parts.join("/") || `/${locale}`;
  }

  return localizedPath(locale, pathname);
}

export function getLanguageOptions(
  pathname: string,
  currentLocale: Locale,
  languageNames: Record<Locale, string>
) {
  return supportedLocales.map((locale) => ({
    current: locale === currentLocale,
    label: languageNames[locale],
    locale,
    path: switchLocalePath(pathname, locale)
  }));
}

export function safeLocalizedNextPath(value: string | null): string {
  const fallback = localizedPath(defaultLocale, "/cases");

  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return fallback;
  }

  try {
    const url = new URL(value, "https://local.invalid");
    const firstSegment = url.pathname.split("/")[1];

    if (!isSupportedLocale(firstSegment)) {
      return fallback;
    }

    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}
