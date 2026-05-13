"use client";

import { Languages } from "lucide-react";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import type { Locale } from "@/lib/i18n/locales";

export type LanguageSelectorOption = {
  current: boolean;
  label: string;
  locale: Locale;
  path: string;
};

export function LanguageSelector({
  ariaLabel,
  currentLocale,
  options
}: {
  ariaLabel: string;
  currentLocale: Locale;
  options: LanguageSelectorOption[];
}) {
  const router = useRouter();

  return (
    <label className="language-select">
      <Languages aria-hidden="true" className="language-select-icon" size={16} />
      <span className="sr-only">{ariaLabel}</span>
      <select
        aria-label={ariaLabel}
        onChange={(event) => {
          router.push(event.target.value as Route);
        }}
        value={options.find((option) => option.current)?.path ?? `/${currentLocale}`}
      >
        {options.map((option) => (
          <option key={option.locale} value={option.path}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
