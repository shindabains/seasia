"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaCheck } from "@/lib/icons";
import {
  EXTERNAL_CONTACT_API_URL,
  buildExternalContactPayload,
} from "../../components/contact-form-external";
import AeHealthcarePhoneInput, { isValidInternationalPhone } from "./AeHealthcarePhoneInput";
import "./ae-healthcare-sections.css";
import "./ae-healthcare-cta-light.css";

const PROJECT_TYPES = [
  "NABIDH / Malaffi / Riayati Connectivity",
  "EHR/EMR Integration",
  "Custom EHR & EMR Development",
  "Telehealth & Virtual Care",
  "Clinical AI",
  "Medical & Patient Mobile Apps",
  "Remote Patient Monitoring (RPM) & IoT",
  "Wellness & Behavioral Health",
  "Other",
];

const BENEFITS = [
  "NABIDH, Malaffi, and Riayati-ready architecture from sprint one.",
  "ULocal Dubai entity: your working hours, local accountability.AE",
  "CMMI Level 5 · ISO 27001 · 25+ years enterprise engineering experience.",
  "100% intellectual property and source code ownership.",
];

export default function AeHealthcareCta() {
  const router = useRouter();
  const isDev = process.env.NODE_ENV !== "production";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: PROJECT_TYPES[0],
    message: "",
    nda: false,
    smsConsent: false,
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errors = {};
    if (formData.name.trim().length < 2) {
      errors.name = "Name must be at least 2 characters";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = "Please enter a valid work email";
    }
    if (!isValidInternationalPhone(formData.phone)) {
      errors.phone = "Please enter a valid phone number";
    }
    if (!formData.projectType) {
      errors.projectType = "Please select a target focus";
    }
    return errors;
  };

  const handleChange = (event) => {
    const { name, type, checked, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setSubmitError(null);
    setFieldErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setSubmitError("Please fix the highlighted fields.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const composedMessage = formData.message.trim();

    try {
      const response = await fetch("/api/ae-healthcare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          projectType: formData.projectType,
          message: composedMessage,
          nda: formData.nda,
          smsConsent: formData.smsConsent,
          formLocation: "cta",
          sourcePage: typeof window !== "undefined" ? window.location.href : "",
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        setSubmitError(
          result.error || result.message || "Failed to submit form. Please try again.",
        );
        return;
      }

      fetch(EXTERNAL_CONTACT_API_URL, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          buildExternalContactPayload({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            message: [
              `Target: ${formData.projectType}`,
              composedMessage || "No project brief provided.",
            ].join("\n\n"),
          }),
        ),
      }).catch((error) => {
        if (isDev) console.error("Dubai CTA external CRM error:", error);
      });

      router.push("/lp/healthcare/uae/thankyou");
    } catch (error) {
      if (isDev) {
        console.error("Dubai CTA form error:", error);
      }
      setSubmitError("An error occurred while submitting the form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="get-started" className="ae-healthcare-cta" style={{background:'#F3F6FB'}}>
      <div className="ae-healthcare-cta-inner">
        <div className="ae-healthcare-cta-copy">
          <h2 className="ae-healthcare-cta-title">
            Ready to Build Healthcare Software That Clears UAE Licensing on the First Try?
          </h2>
          <p className="ae-healthcare-cta-body">
          Schedule a 30-minute consultation with a senior healthcare solutions specialist. We will evaluate your clinical workflows, HIE integration criteria, and regulatory timeline to provide a clear, realistic engineering roadmap.
          </p>
          {/* <p className="ae-healthcare-cta-emphasis">
           No pitch deck. No handoff to sales. Just an engineer.
          </p> */}
          <ul className="ae-healthcare-cta-points">
            {BENEFITS.map((point) => (
              <li key={point}>
                <GoldCheck />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="ae-healthcare-cta-form">
          <h3 className="ae-healthcare-form-title">
          Tell Us About Your Healthcare Software Project:
          </h3>
          <p className="ae-healthcare-form-lead">
          Connect directly with a senior healthcare solutions specialist within one UAE business day.
          </p>

          {submitError && (
            <div className="ae-healthcare-cta-error">{submitError}</div>
          )}

          <form onSubmit={handleSubmit} className="ae-healthcare-form-fields">
            <div className="ae-healthcare-form-row">
              <Field label="Full Name *" error={fieldErrors.name}>
                <input
                  id="usa-cta-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Salim Al Mansoori"
                  className="ae-healthcare-cta-input"
                />
              </Field>

              <Field label="Work Email *" error={fieldErrors.email}>
                <input
                  id="usa-cta-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. salim@company.ae"
                  className="ae-healthcare-cta-input"
                />
              </Field>
            </div>

            <Field label="Phone Number *" error={fieldErrors.phone}>
              <AeHealthcarePhoneInput
                id="usa-cta-phone"
                value={formData.phone}
                variant="light"
                onChange={(phone) => {
                  setFormData((prev) => ({ ...prev, phone }));
                  setSubmitError(null);
                  setFieldErrors((prev) => ({ ...prev, phone: "" }));
                }}
              />
            </Field>

            <Field label="How Can We Help?" error={fieldErrors.projectType}>
              <div className="relative">
                <select
                  id="usa-cta-project-type"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="ae-healthcare-cta-input ae-healthcare-cta-select"
                >
                  {PROJECT_TYPES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <span className="ae-healthcare-cta-select-caret" aria-hidden="true">
                  ▾
                </span>
              </div>
            </Field>

            <Field label="Brief Project Summary">
              <textarea
                id="usa-cta-message"
                name="message"
                rows={3}
                value={formData.message}
                onChange={handleChange}
                placeholder="E.g. We need a HIPAA-compliant telehealth platform with Epic integration, launching in Q3..."
                className="ae-healthcare-cta-input ae-healthcare-cta-textarea"
              />
            </Field>

            <label className="ae-healthcare-form-check">
              <Checkbox checked={formData.nda} name="nda" onChange={handleChange} />
              <span>I&apos;d like to sign an NDA before sharing project details</span>
            </label>

            <label className="ae-healthcare-form-check">
              <Checkbox
                checked={formData.smsConsent}
                name="smsConsent"
                onChange={handleChange}
              />
              <span>I agree to receive project updates via SMS &amp; WhatsApp</span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="ae-healthcare-cta-submit"
            >
              {isSubmitting ? "Sending..." : "Schedule 30-Minute Call →"}
            </button>

            <p className="ae-healthcare-form-note">
            Your project data is handled confidentially under NDA, with security and UAE health-data requirements built into the architecture.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, error, children }) {
  const child = Array.isArray(children) ? children[0] : children;
  const htmlFor = child?.props?.id;

  return (
    <div>
      <label htmlFor={htmlFor} className="ae-healthcare-field-label">
        {label}
      </label>
      {children}
      {error ? <p className="ae-healthcare-cta-field-error">{error}</p> : null}
    </div>
  );
}

function Checkbox({ checked, name, onChange }) {
  return (
    <span className="ae-healthcare-cta-checkbox">
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        className="ae-healthcare-cta-checkbox-input"
      />
      <span
        className={`ae-healthcare-cta-checkbox-box${checked ? " is-checked" : ""}`}
      >
        {checked ? <FaCheck className="h-2.5 w-2.5 text-white" /> : null}
      </span>
    </span>
  );
}

function GoldCheck() {
  return (
    <svg className="ae-healthcare-cta-point-check" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="#2F6BFF" />
      <path
        d="M5.8 10.3l2.6 2.5 5.8-6"
        fill="none"
        stroke="#fff"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
