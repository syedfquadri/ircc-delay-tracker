"use client";

import { useActionState } from "react";
import type { I18nDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/locales";
import { createCaseAction, type CaseFormState } from "./actions";

const initialCaseFormState: CaseFormState = {
  status: "idle",
  message: "",
  fieldErrors: {}
};

export function CaseForm({
  dictionary,
  locale
}: {
  dictionary: I18nDictionary;
  locale: Locale;
}) {
  const [state, formAction, pending] = useActionState(
    createCaseAction,
    initialCaseFormState
  );

  return (
    <form action={formAction} className="form-grid">
      <input name="locale" type="hidden" value={locale} />

      <div className="scope-callout span-2">
        <strong>{dictionary.caseForm.scopeTitle}</strong>
        <span>{dictionary.caseForm.scopeDescription}</span>
      </div>

      <div className="field">
        <label htmlFor="applicationType">
          {dictionary.common.labels.applicationType}
        </label>
        <select id="applicationType" name="applicationType" required>
          <option value="express_entry">
            {dictionary.enums.applicationType.express_entry}
          </option>
          <option value="non_express_entry">
            {dictionary.enums.applicationType.non_express_entry}
          </option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="stream">{dictionary.common.labels.stream}</label>
        <input
          id="stream"
          name="stream"
          placeholder={dictionary.caseForm.streamPlaceholder}
          required
        />
        <FieldError field="stream" errors={state.fieldErrors} />
      </div>

      <div className="field">
        <label htmlFor="residenceType">
          {dictionary.common.labels.residenceType}
        </label>
        <select id="residenceType" name="residenceType" required>
          <option value="inland">{dictionary.enums.residenceType.inland}</option>
          <option value="outland">{dictionary.enums.residenceType.outland}</option>
          <option value="unknown">{dictionary.enums.residenceType.unknown}</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="aorDate">{dictionary.common.labels.aorDate}</label>
        <input id="aorDate" name="aorDate" type="date" required />
        <FieldError field="aorDate" errors={state.fieldErrors} />
      </div>

      <div className="field">
        <label htmlFor="currentStage">
          {dictionary.common.labels.currentStage}
        </label>
        <select id="currentStage" name="currentStage" required>
          <option value="security_cv">{dictionary.enums.stage.security_cv}</option>
          <option value="eligibility">{dictionary.enums.stage.eligibility}</option>
          <option value="biometrics">{dictionary.enums.stage.biometrics}</option>
          <option value="medical">{dictionary.enums.stage.medical}</option>
          <option value="portal_ppr">{dictionary.enums.stage.portal_ppr}</option>
          <option value="copr">{dictionary.enums.stage.copr}</option>
          <option value="completed">{dictionary.enums.stage.completed}</option>
          <option value="aor">{dictionary.enums.stage.aor}</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="securityCvStatus">
          {dictionary.common.labels.securityCvStatus}
        </label>
        <select id="securityCvStatus" name="securityCvStatus" required>
          <option value="enhanced_security">
            {dictionary.enums.securityCvStatus.enhanced_security}
          </option>
          <option value="additional_verification">
            {dictionary.enums.securityCvStatus.additional_verification}
          </option>
          <option value="cv_requested">
            {dictionary.enums.securityCvStatus.cv_requested}
          </option>
          <option value="security_screening">
            {dictionary.enums.securityCvStatus.security_screening}
          </option>
          <option value="not_started">
            {dictionary.enums.securityCvStatus.not_started}
          </option>
          <option value="unknown">
            {dictionary.enums.securityCvStatus.unknown}
          </option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="securityCvStartDate">
          {dictionary.common.labels.securityCvStartDate}
        </label>
        <input id="securityCvStartDate" name="securityCvStartDate" type="date" />
        <FieldError field="securityCvStartDate" errors={state.fieldErrors} />
      </div>

      <div className="field">
        <label htmlFor="lastIrccUpdateDate">
          {dictionary.common.labels.lastIrccUpdateDate}
        </label>
        <input id="lastIrccUpdateDate" name="lastIrccUpdateDate" type="date" />
      </div>

      <div className="field">
        <label htmlFor="countryOfResidence">
          {dictionary.common.labels.countryOfResidence}
        </label>
        <input id="countryOfResidence" name="countryOfResidence" />
      </div>

      <div className="field">
        <label htmlFor="visaOffice">{dictionary.common.labels.visaOffice}</label>
        <input id="visaOffice" name="visaOffice" />
      </div>

      <div className="field">
        <label htmlFor="completedDate">
          {dictionary.common.labels.completedDate}
        </label>
        <input id="completedDate" name="completedDate" type="date" />
        <FieldError field="completedDate" errors={state.fieldErrors} />
      </div>

      <div className="field span-2">
        <label htmlFor="privateNote">
          {dictionary.common.labels.privateNote}
        </label>
        <textarea
          id="privateNote"
          name="privateNote"
          placeholder={dictionary.caseForm.privateNotePlaceholder}
          rows={4}
        />
      </div>

      <div className="privacy-check span-2">
        <strong>{dictionary.caseForm.beforeSubmitting}</strong>
        <ul>
          {dictionary.caseForm.privacyItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      {state.message ? (
        <p className={state.status === "success" ? "form-success" : "form-error"}>
          {state.message}
        </p>
      ) : null}

      <button className="primary-button span-2" disabled={pending} type="submit">
        {pending ? dictionary.caseForm.saving : dictionary.caseForm.submit}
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
