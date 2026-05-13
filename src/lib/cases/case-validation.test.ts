import { describe, expect, it } from "vitest";
import { validateCaseInput } from "./case-validation";

const validBaseInput = {
  applicationType: "express_entry",
  stream: "CEC",
  residenceType: "inland",
  countryOfResidence: "Canada",
  visaOffice: "Ottawa",
  aorDate: "2025-07-10",
  currentStage: "security_cv",
  securityCvStatus: "enhanced_security",
  securityCvStartDate: "2025-09-01",
  lastIrccUpdateDate: "2025-12-15",
  privateNote: "Only visible to me and admins."
};

describe("validateCaseInput", () => {
  it("accepts a minimal valid Express Entry case", () => {
    const result = validateCaseInput(validBaseInput);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.applicationType).toBe("express_entry");
      expect(result.data.currentStage).toBe("security_cv");
    }
  });

  it("accepts a minimal valid non-Express Entry case", () => {
    const result = validateCaseInput({
      ...validBaseInput,
      applicationType: "non_express_entry",
      stream: "PNP non-Express Entry"
    });

    expect(result.success).toBe(true);
  });

  it("rejects sensitive identifiers even when other fields are valid", () => {
    const result = validateCaseInput({
      ...validBaseInput,
      uci: "1234-5678",
      applicationNumber: "E123456789",
      passportNumber: "AA000000"
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.map((error) => error.code)).toContain("sensitive_field");
      expect(result.errors.map((error) => error.field)).toEqual(
        expect.arrayContaining(["uci", "applicationNumber", "passportNumber"])
      );
    }
  });

  it("rejects future milestone dates", () => {
    const result = validateCaseInput({
      ...validBaseInput,
      aorDate: "2999-01-01"
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors).toContainEqual(
        expect.objectContaining({ field: "aorDate", code: "future_date" })
      );
    }
  });

  it("rejects completed dates before AOR", () => {
    const result = validateCaseInput({
      ...validBaseInput,
      completedDate: "2025-07-01"
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors).toContainEqual(
        expect.objectContaining({
          field: "completedDate",
          code: "date_before_aor"
        })
      );
    }
  });

  it("rejects security/CV start dates before AOR", () => {
    const result = validateCaseInput({
      ...validBaseInput,
      securityCvStartDate: "2025-07-01"
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors).toContainEqual(
        expect.objectContaining({
          field: "securityCvStartDate",
          code: "date_before_aor"
        })
      );
    }
  });

  it("trims optional text fields and converts blank optional dates to null", () => {
    const result = validateCaseInput({
      ...validBaseInput,
      stream: "  CEC  ",
      medicalDate: ""
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.stream).toBe("CEC");
      expect(result.data.medicalDate).toBeNull();
    }
  });
});
