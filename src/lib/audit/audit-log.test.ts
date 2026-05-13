import { describe, expect, it } from "vitest";
import { buildAuditMetadata } from "./audit-log";

describe("buildAuditMetadata", () => {
  it("records changed fields without leaking sensitive identifiers", () => {
    const metadata = buildAuditMetadata(
      {
        currentStage: "eligibility",
        privateNote: "old note",
        uci: "1234-5678"
      },
      {
        currentStage: "security_cv",
        privateNote: "new note",
        uci: "9999-0000",
        applicationNumber: "E123456789"
      }
    );

    expect(metadata.changedFields).toEqual(["currentStage", "privateNote"]);
    expect(metadata.before).toEqual({
      currentStage: "eligibility",
      privateNote: "[redacted]"
    });
    expect(metadata.after).toEqual({
      currentStage: "security_cv",
      privateNote: "[redacted]"
    });
  });

  it("omits unchanged fields from audit metadata", () => {
    const metadata = buildAuditMetadata(
      { currentStage: "security_cv", stream: "CEC" },
      { currentStage: "security_cv", stream: "CEC" }
    );

    expect(metadata.changedFields).toEqual([]);
    expect(metadata.before).toEqual({});
    expect(metadata.after).toEqual({});
  });
});
