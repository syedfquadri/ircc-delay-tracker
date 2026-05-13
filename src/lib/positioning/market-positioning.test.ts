import { describe, expect, it } from "vitest";
import { getMarketPositioning } from "./market-positioning";

describe("getMarketPositioning", () => {
  it("positions the product around delayed PR verification cases", () => {
    const positioning = getMarketPositioning();

    expect(positioning.headline).toContain("PR verification");
    expect(positioning.primaryAudience).toContain("CV");
    expect(positioning.primaryAudience).toContain("PNP");
    expect(positioning.primaryAudience).toContain("enhanced security");
  });

  it("differentiates from broad official processing-time trackers", () => {
    const positioning = getMarketPositioning();
    const combinedPoints = positioning.differentiators.join(" ").toLowerCase();

    expect(combinedPoints).toContain("self-reported");
    expect(combinedPoints).toContain("aggregate");
    expect(combinedPoints).toContain("login-gated");
    expect(combinedPoints).toContain("not official processing-time tables");
    expect(combinedPoints).toContain("moderation");
  });

  it("keeps public promises privacy-first", () => {
    const positioning = getMarketPositioning();

    expect(positioning.publicPromises).toEqual(
      expect.arrayContaining([
        "Public pages stay aggregate-only; member timelines are login-gated",
        "Minimum-count thresholds before filtered stats appear",
        "No UCI, application number, passport details, DOB, address, or documents"
      ])
    );
  });
});
