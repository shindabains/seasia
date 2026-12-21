"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaCheck } from "@/lib/icons";
import {
  EXTERNAL_CONTACT_API_URL,
  buildExternalContactPayload,
} from "../../components/contact-form-external";
import DubaiUaePhoneInput, { isValidInternationalPhone } from "./DubaiUaePhoneInput";
import "./dubai-uae-sections.css";

const PROJECT_TYPES = [
  "Custom Storefront / Headless App",
  "Marketplace Platform",
  "Magento / Shopify Custom Build",
  "D2C Commerce Platform",
  "Commerce Migration / Integration",
  "Other",
];

const BENEFITS = [
  "25+ years building custom, enterprise, headless, and AI-powered commerce platforms.",
  "CMMI Level 5 process, milestone billing, 100% source code ownership on handover.",
  "A dedicated team on Gulf Standard Time, Sunday to Thursday — same engineers start to finish.",
  
];

export default function DubaiUaeCta() {
  const router = useRouter();
  const isDev = process.env.NODE_ENV !== "production";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: PROJECT_TYPES[0],
    message: "",
    nda: true,
    smsConsent: true,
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
      errors.projectType = "Please select what you are building";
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
      const response = await fetch("/api/dubai-uae", {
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
              `What they're building: ${formData.projectType}`,
              composedMessage || "No project brief provided.",
            ].join("\n\n"),
          }),
        ),
      }).catch((error) => {
        if (isDev) console.error("Dubai CTA external CRM error:", error);
      });

      router.push("/lp/ecommerce/uae/thankyou");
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
    <section id="get-started" className="dubai-uae-cta">
      <div className="dubai-uae-cta-inner">
        <div className="dubai-uae-cta-copy">
          <h2 className="dubai-uae-cta-title">
            Ready to Build E-Commerce That Your Platform Can&apos;t Limit?
          </h2>
          <p className="dubai-uae-cta-body">
            Book a free consultation with a Seasia engineer. We&apos;ll review
            your current platform constraints, integration goals, and the kind
            of build that actually fits how you sell in the UAE.
          </p>
          <p className="dubai-uae-cta-emphasis">
            No pitch deck. No handoff to sales. Just an engineer.
          </p>
          <ul className="dubai-uae-cta-points">
            {BENEFITS.map((point) => (
              <li key={point}>
                <GoldCheck />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="dubai-uae-cta-form">
          <h3 className="dubai-uae-cta-form-title">
            Tell Us What You&apos;re Building.
          </h3>
          <p className="dubai-uae-cta-form-lead">
            You&apos;ll hear back from an engineer within one business day.
          </p>

          {submitError && (
            <div className="dubai-uae-cta-error">{submitError}</div>
          )}

          <form onSubmit={handleSubmit} className="dubai-uae-cta-fields">
            <Field label="Full Name *" error={fieldErrors.name}>
              <input
                id="dubai-cta-name"
                name="name"
                type="text"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Salim Al Mansoori"
                className="dubai-uae-cta-input"
              />
            </Field>

            <Field label="Work Email *" error={fieldErrors.email}>
              <input
                id="dubai-cta-email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. salim@company.ae"
                className="dubai-uae-cta-input"
              />
            </Field>

            <Field
              label="Phone Number * (UAE +971 default)"
              error={fieldErrors.phone}
            >
              <DubaiUaePhoneInput
                id="dubai-cta-phone"
                value={formData.phone}
                variant="light"
                onChange={(phone) => {
                  setFormData((prev) => ({ ...prev, phone }));
                  setSubmitError(null);
                  setFieldErrors((prev) => ({ ...prev, phone: "" }));
                }}
              />
            </Field>

            <Field label="What are you building?" error={fieldErrors.projectType}>
              <div className="relative">
                <select
                  id="dubai-cta-project-type"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="dubai-uae-cta-input dubai-uae-cta-select"
                >
                  {PROJECT_TYPES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <span className="dubai-uae-cta-select-caret" aria-hidden="true">
                  ▾
                </span>
              </div>
            </Field>

            <Field label="Project brief (optional)">
              <textarea
                id="dubai-cta-message"
                name="message"
                rows={3}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your requirements, timeline and integrations..."
                className="dubai-uae-cta-input dubai-uae-cta-textarea"
              />
            </Field>

            <label className="dubai-uae-cta-check">
              <Checkbox checked={formData.nda} name="nda" onChange={handleChange} />
              <span>We require a mutual NDA before deep-diving into architecture.</span>
            </label>

            <label className="dubai-uae-cta-check">
              <Checkbox
                checked={formData.smsConsent}
                name="smsConsent"
                onChange={handleChange}
              />
              <span>
                {`Get project status & schedule updates on SMS / WhatsApp.`}
              </span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="dubai-uae-cta-submit"
            >
              {isSubmitting ? "Sending..." : "Book My Free Consultation"}
            </button>

            <div className="dubai-uae-ip-line !text-sm text-center text-[#6B7280]">
              &ldquo;We hand over your complete source code on project completion. Your IP.
              <br />
              Always.&rdquo;
            </div>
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
      <label htmlFor={htmlFor} className="dubai-uae-cta-label">
        {label}
      </label>
      {children}
      {error ? <p className="dubai-uae-cta-field-error">{error}</p> : null}
    </div>
  );
}

function Checkbox({ checked, name, onChange }) {
  return (
    <span className="dubai-uae-cta-checkbox">
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        className="dubai-uae-cta-checkbox-input"
      />
      <span
        className={`dubai-uae-cta-checkbox-box${checked ? " is-checked" : ""}`}
      >
        {checked ? <FaCheck className="h-2.5 w-2.5 text-[#1A1408]" /> : null}
      </span>
    </span>
  );
}

function GoldCheck() {
  return (
    <svg className="dubai-uae-cta-point-check" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="#E8B44A" />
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
