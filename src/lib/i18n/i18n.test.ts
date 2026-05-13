import { describe, expect, it } from "vitest";
import {
  applicationTypeCodes,
  dictionaries,
  moderationStatusCodes,
  residenceTypeCodes,
  securityCvStatusCodes,
  stageCodes,
  supportedLocales,
  validationErrorCodes
} from "./dictionaries";
import {
  defaultLocale,
  isSupportedLocale,
  localeHtmlLang,
  localizedPath,
  safeLocalizedNextPath,
  switchLocalePath,
  getLanguageOptions
} from "./locales";

describe("i18n dictionaries", () => {
  it("normalizes supported locale routing helpers", () => {
    expect(defaultLocale).toBe("en");
    expect(isSupportedLocale("fr")).toBe(true);
    expect(isSupportedLocale("es")).toBe(false);
    expect(localeHtmlLang.fr).toBe("fr-CA");
    expect(localeHtmlLang.zh).toBe("zh-Hans");
    expect(localizedPath("fr", "/cases")).toBe("/fr/cases");
    expect(localizedPath("zh", "admin")).toBe("/zh/admin");
    expect(localizedPath("en")).toBe("/en");
    expect(switchLocalePath("/en/cases", "fr")).toBe("/fr/cases");
    expect(switchLocalePath("/cases", "zh")).toBe("/zh/cases");
  });

  it("accepts only locale-prefixed callback next paths", () => {
    expect(safeLocalizedNextPath("/fr/cases")).toBe("/fr/cases");
    expect(safeLocalizedNextPath("/zh/cases?from=login")).toBe(
      "/zh/cases?from=login"
    );
    expect(safeLocalizedNextPath("/cases")).toBe("/en/cases");
    expect(safeLocalizedNextPath("https://evil.example/fr/cases")).toBe(
      "/en/cases"
    );
    expect(safeLocalizedNextPath("//evil.example/fr/cases")).toBe("/en/cases");
    expect(safeLocalizedNextPath(null)).toBe("/en/cases");
  });

  it("builds route-preserving language selector options", () => {
    expect(
      getLanguageOptions("/fr/cases", "fr", {
        en: "English",
        fr: "Français canadien",
        zh: "简体中文"
      })
    ).toEqual([
      {
        current: false,
        label: "English",
        locale: "en",
        path: "/en/cases"
      },
      {
        current: true,
        label: "Français canadien",
        locale: "fr",
        path: "/fr/cases"
      },
      {
        current: false,
        label: "简体中文",
        locale: "zh",
        path: "/zh/cases"
      }
    ]);
  });

  it("provides labels for every enum code in every locale", () => {
    for (const locale of supportedLocales) {
      const dictionary = dictionaries[locale];

      expect(Object.keys(dictionary.enums.applicationType).sort()).toEqual(
        [...applicationTypeCodes].sort()
      );
      expect(Object.keys(dictionary.enums.residenceType).sort()).toEqual(
        [...residenceTypeCodes].sort()
      );
      expect(Object.keys(dictionary.enums.stage).sort()).toEqual(
        [...stageCodes].sort()
      );
      expect(Object.keys(dictionary.enums.securityCvStatus).sort()).toEqual(
        [...securityCvStatusCodes].sort()
      );
      expect(Object.keys(dictionary.enums.moderationStatus).sort()).toEqual(
        [...moderationStatusCodes].sort()
      );
      expect(Object.keys(dictionary.validation.errors).sort()).toEqual(
        [...validationErrorCodes].sort()
      );
    }
  });

  it("provides a display name for every supported language in every locale", () => {
    for (const locale of supportedLocales) {
      const languageNames = dictionaries[locale].common.languages;

      expect(Object.keys(languageNames).sort()).toEqual([...supportedLocales].sort());
      for (const languageName of Object.values(languageNames)) {
        expect(languageName.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("provides page, common, validation, and action copy in every locale", () => {
    for (const locale of supportedLocales) {
      const dictionary = dictionaries[locale];

      expect(dictionary.home.title.trim()).toBeTruthy();
      expect(dictionary.cases.title.trim()).toBeTruthy();
      expect(dictionary.admin.title.trim()).toBeTruthy();
      expect(dictionary.login.title.trim()).toBeTruthy();
      expect(dictionary.common.actions.submit.trim()).toBeTruthy();
      expect(dictionary.common.labels.applicationType.trim()).toBeTruthy();
      expect(dictionary.validation.errors.invalid_field.trim()).toBeTruthy();
      expect(dictionary.messages.actions.caseCreated.trim()).toBeTruthy();
    }
  });
});
