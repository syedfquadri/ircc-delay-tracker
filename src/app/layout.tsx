import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import {
  defaultLocale,
  localeHtmlLang,
  normalizeLocale
} from "@/lib/i18n/locales";

export const metadata: Metadata = {
  title: "IRCC Delay Tracker",
  description:
    "Free, open-source, privacy-first community tracking for IRCC PR cases stuck in verification."
};

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerStore = await headers();
  const locale = normalizeLocale(
    headerStore.get("x-ircc-locale") ?? defaultLocale
  );

  return (
    <html lang={localeHtmlLang[locale]}>
      <body>{children}</body>
    </html>
  );
}
