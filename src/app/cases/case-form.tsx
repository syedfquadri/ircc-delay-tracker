"use client";

import { useActionState } from "react";
import { createCaseAction, type CaseFormState } from "./actions";

const initialCaseFormState: CaseFormState = {
  status: "idle",
  message: "",
  fieldErrors: {}
};

export function CaseForm() {
  const [state, formAction, pending] = useActionState(
    createCaseAction,
    initialCaseFormState
  );

  return (
    <form action={formAction} className="form-grid">
      <div className="scope-callout span-2">
        <strong>Use this for delayed PR verification cases.</strong>
        <span>
          Submit when the case is around CV, additional verification, enhanced
          security, or related background/security review. This is not a general
          official processing-time calculator.
        </span>
      </div>

      <div className="field">
        <label htmlFor="applicationType">Application type</label>
        <select id="applicationType" name="applicationType" required>
          <option value="express_entry">Express Entry</option>
          <option value="non_express_entry">Non-Express Entry</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="stream">Stream/category</label>
        <input id="stream" name="stream" placeholder="CEC, PNP, QSW, family..." required />
        <FieldError field="stream" errors={state.fieldErrors} />
      </div>

      <div className="field">
        <label htmlFor="residenceType">Residence type</label>
        <select id="residenceType" name="residenceType" required>
          <option value="inland">Inland</option>
          <option value="outland">Outland</option>
          <option value="unknown">Unknown</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="aorDate">AOR date</label>
        <input id="aorDate" name="aorDate" type="date" required />
        <FieldError field="aorDate" errors={state.fieldErrors} />
      </div>

      <div className="field">
        <label htmlFor="currentStage">Current stage</label>
        <select id="currentStage" name="currentStage" required>
          <option value="security_cv">Security / CV</option>
          <option value="eligibility">Eligibility</option>
          <option value="biometrics">Biometrics</option>
          <option value="medical">Medical</option>
          <option value="portal_ppr">Portal / PPR</option>
          <option value="copr">COPR</option>
          <option value="completed">Completed</option>
          <option value="aor">AOR only</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="securityCvStatus">Security/CV status</label>
        <select id="securityCvStatus" name="securityCvStatus" required>
          <option value="enhanced_security">Enhanced security</option>
          <option value="additional_verification">Additional verification</option>
          <option value="cv_requested">CV requested</option>
          <option value="security_screening">Security screening</option>
          <option value="not_started">Not started</option>
          <option value="unknown">Unknown</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="securityCvStartDate">Security/CV start date</label>
        <input id="securityCvStartDate" name="securityCvStartDate" type="date" />
        <FieldError field="securityCvStartDate" errors={state.fieldErrors} />
      </div>

      <div className="field">
        <label htmlFor="lastIrccUpdateDate">Last IRCC update</label>
        <input id="lastIrccUpdateDate" name="lastIrccUpdateDate" type="date" />
      </div>

      <div className="field">
        <label htmlFor="countryOfResidence">Country of residence</label>
        <input id="countryOfResidence" name="countryOfResidence" />
      </div>

      <div className="field">
        <label htmlFor="visaOffice">Visa office</label>
        <input id="visaOffice" name="visaOffice" />
      </div>

      <div className="field">
        <label htmlFor="completedDate">Completed date</label>
        <input id="completedDate" name="completedDate" type="date" />
        <FieldError field="completedDate" errors={state.fieldErrors} />
      </div>

      <div className="field span-2">
        <label htmlFor="privateNote">Private note</label>
        <textarea
          id="privateNote"
          name="privateNote"
          placeholder="Visible only to you and admins. Do not include UCI, application number, passport details, DOB, address, or full legal name."
          rows={4}
        />
      </div>

      <div className="privacy-check span-2">
        <strong>Before submitting</strong>
        <ul>
          <li>Use dates and broad timeline details only.</li>
          <li>Do not enter UCI, application number, passport details, DOB, address, full legal name, or documents.</li>
          <li>Public pages show aggregate stats only, not your alias or row-level timeline.</li>
        </ul>
      </div>

      {state.message ? (
        <p className={state.status === "success" ? "form-success" : "form-error"}>
          {state.message}
        </p>
      ) : null}

      <button className="primary-button span-2" disabled={pending} type="submit">
        {pending ? "Saving..." : "Submit case"}
      </button>
    </form>
  );
}

function FieldError({
  field,
  errors
}: {
  field: string;
  errors: Record<string, string>;
}) {
  return errors[field] ? <span className="field-error">{errors[field]}</span> : null;
}
