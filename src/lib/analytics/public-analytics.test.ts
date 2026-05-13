import { describe, expect, it } from "vitest";
import { buildPublicAnalytics, type PublicCaseRecord } from "./public-analytics";

const visibleCases: PublicCaseRecord[] = [
  {
    id: "case-1",
    applicationType: "express_entry",
    currentStage: "security_cv",
    moderationStatus: "active",
    aorDate: "2026-05-02",
    securityCvStartDate: "2026-05-07",
    completedDate: null
  },
  {
    id: "case-2",
    applicationType: "express_entry",
    currentStage: "eligibility",
    moderationStatus: "active",
    aorDate: "2026-04-22",
    securityCvStartDate: null,
    completedDate: null
  },
  {
    id: "case-3",
    applicationType: "non_express_entry",
    currentStage: "completed",
    moderationStatus: "active",
    aorDate: "2026-04-12",
    securityCvStartDate: "2026-04-27",
    completedDate: "2026-05-12"
  }
];

describe("buildPublicAnalytics", () => {
  it("excludes hidden and deleted records from public aggregates", () => {
    const result = buildPublicAnalytics(
      [
        ...visibleCases,
        {
          ...visibleCases[0],
          id: "hidden-case",
          moderationStatus: "hidden"
        },
        {
          ...visibleCases[0],
          id: "deleted-case",
          moderationStatus: "deleted"
        }
      ],
      { minimumGroupSize: 3, today: "2026-05-12" }
    );

    expect(result.totalCases).toBe(3);
    expect(result.visibility.canShowStats).toBe(true);
  });

  it("suppresses stats when a filtered result is below the minimum group size", () => {
    const result = buildPublicAnalytics(visibleCases.slice(0, 2), {
      minimumGroupSize: 3,
      today: "2026-05-12"
    });

    expect(result.totalCases).toBe(2);
    expect(result.visibility).toEqual({
      canShowStats: false,
      reason: "minimum_group_size"
    });
    expect(result.applicationTypeCounts).toEqual({});
    expect(result.stageCounts).toEqual({});
    expect(result.medianDaysSinceAor).toBeNull();
  });

  it("computes grouped counts and median durations for visible records", () => {
    const result = buildPublicAnalytics(visibleCases, {
      minimumGroupSize: 3,
      today: "2026-05-12"
    });

    expect(result.applicationTypeCounts).toEqual({
      express_entry: 2,
      non_express_entry: 1
    });
    expect(result.stageCounts).toEqual({
      completed: 1,
      eligibility: 1,
      security_cv: 1
    });
    expect(result.medianDaysSinceAor).toBe(20);
    expect(result.medianDaysInSecurityCv).toBe(10);
    expect(result.medianCompletedDurationDays).toBe(30);
  });

  it("uses the average of the two middle values for even-sized medians", () => {
    const result = buildPublicAnalytics(
      [
        ...visibleCases,
        {
          id: "case-4",
          applicationType: "non_express_entry",
          currentStage: "security_cv",
          moderationStatus: "active",
          aorDate: "2026-05-10",
          securityCvStartDate: "2026-05-11",
          completedDate: null
        }
      ],
      { minimumGroupSize: 3, today: "2026-05-12" }
    );

    expect(result.medianDaysSinceAor).toBe(15);
  });
});
