import { describe, expect, it } from "vitest";
import {
  detectAccountSignals,
  detectDuplicateCaseSignals,
  type AbuseCaseFingerprint
} from "./abuse-signals";

const existingCases: AbuseCaseFingerprint[] = [
  {
    caseId: "case-1",
    applicationType: "express_entry",
    stream: "CEC",
    aorDate: "2025-07-10",
    securityCvStartDate: "2025-09-01",
    countryOfResidence: "Canada"
  }
];

describe("detectAccountSignals", () => {
  it("flags accounts with more active cases than the review threshold", () => {
    const signals = detectAccountSignals({
      activeCaseCount: 6,
      editsLast24Hours: 0,
      duplicateLikeCaseCount: 0
    });

    expect(signals).toContainEqual(
      expect.objectContaining({
        code: "many_active_cases",
        severity: "medium"
      })
    );
  });

  it("flags repeated edits and duplicate-looking submissions", () => {
    const signals = detectAccountSignals({
      activeCaseCount: 2,
      editsLast24Hours: 12,
      duplicateLikeCaseCount: 2
    });

    expect(signals.map((signal) => signal.code)).toEqual(
      expect.arrayContaining(["rapid_repeated_edits", "duplicate_like_cases"])
    );
  });
});

describe("detectDuplicateCaseSignals", () => {
  it("flags a candidate that matches an existing case fingerprint", () => {
    const signals = detectDuplicateCaseSignals(existingCases, {
      caseId: "new-case",
      applicationType: "express_entry",
      stream: " cec ",
      aorDate: "2025-07-10",
      securityCvStartDate: "2025-09-01",
      countryOfResidence: " canada "
    });

    expect(signals).toContainEqual(
      expect.objectContaining({
        code: "duplicate_fingerprint",
        severity: "high"
      })
    );
  });

  it("does not flag clearly different timelines", () => {
    const signals = detectDuplicateCaseSignals(existingCases, {
      caseId: "new-case",
      applicationType: "non_express_entry",
      stream: "PNP non-Express Entry",
      aorDate: "2025-11-10",
      securityCvStartDate: null,
      countryOfResidence: "Morocco"
    });

    expect(signals).toEqual([]);
  });
});
