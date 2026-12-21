"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaCheck } from "@/lib/icons";
import {
  EXTERNAL_CONTACT_API_URL,
  buildExternalContactPayload,
} from "../../components/contact-form-external";
import UsaEcommercePhoneInput, { isValidInternationalPhone } from "./UsaEcommercePhoneInput";
import "./usa-ecommerce-sections.css";

const PROJECT_TYPES = [
  "Custom Storefront / Headless App",
  "Marketplace Platform",
  "Magento / Shopify Custom Build",
  "D2C Commerce Platform",
  "Commerce Migration / Integration",
  "Other",
];

const BENEFITS = [
  "25+ years building custom, enterprise, headless, and AI-powered e-commerce platforms",
  "US entity in Emeryville, CA: California-law contracts, US business hours, named account lead",
  "CMMI Level 5 · 600+ clients · 100% source code ownership on handover",
  
];

export default function UsaEcommerceCta() {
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
      const response = await fetch("/api/usa-ecommerce", {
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

      router.push("/lp/ecommerce/usa/thankyou");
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
    <section id="get-started" className="usa-ecommerce-cta" style={{background:'#E4ECFB'}}>
      <div className="usa-ecommerce-cta-inner">
        <div className="usa-ecommerce-cta-copy">
          <h2 className="usa-ecommerce-cta-title">
            Ready to Build E-Commerce That Your Platform Can&apos;t Limit?
          </h2>
          <p className="usa-ecommerce-cta-body">
          Schedule 30 minutes with a senior commerce engineer. We’ll review your platform constraints, integration requirements, and growth goals, and give you a straight answer on what the right architecture is.
          </p>
          <p className="usa-ecommerce-cta-emphasis">
          No pitch deck. No handoff to sales. Just an engineer.
          </p>
          <ul className="usa-ecommerce-cta-points">
            {BENEFITS.map((point) => (
              <li key={point}>
                <GoldCheck />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="usa-ecommerce-cta-form">
          <h3 className="usa-ecommerce-cta-form-title">
            Tell Us What You&apos;re Building.
          </h3>
          <p className="usa-ecommerce-cta-form-lead">
            You&apos;ll hear back from an engineer within one business day.
          </p>

          {submitError && (
            <div className="usa-ecommerce-cta-error">{submitError}</div>
          )}

          <form onSubmit={handleSubmit} className="usa-ecommerce-cta-fields">
            <Field label="Full Name" error={fieldErrors.name}>
              <input
                id="usa-cta-name"
                name="name"
                type="text"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Mark Wilson"
                className="usa-ecommerce-cta-input"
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
                placeholder="e.g. mark@company.us"
                className="usa-ecommerce-cta-input"
              />
            </Field>

            <Field
              label="Phone Number"
              error={fieldErrors.phone}
            >
              <UsaEcommercePhoneInput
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

            <Field label="What are you building?" error={fieldErrors.projectType}>
              <div className="relative">
                <select
                  id="usa-cta-project-type"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="usa-ecommerce-cta-input usa-ecommerce-cta-select"
                >
                  {PROJECT_TYPES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <span className="usa-ecommerce-cta-select-caret" aria-hidden="true">
                  ▾
                </span>
              </div>
            </Field>

            <Field label="Brief Project Scope">
              <textarea
                id="usa-cta-message"
                name="message"
                rows={3}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your requirements, timeline and integrations..."
                className="usa-ecommerce-cta-input usa-ecommerce-cta-textarea"
              />
            </Field>

            <label className="usa-ecommerce-cta-check">
              <Checkbox checked={formData.nda} name="nda" onChange={handleChange} />
              <span>Sign an NDA before I share details</span>
            </label>

            <label className="usa-ecommerce-cta-check">
              <Checkbox
                checked={formData.smsConsent}
                name="smsConsent"
                onChange={handleChange}
              />
              <span>
                {`I’m fine receiving updates via SMS & WhatsApp`}
              </span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="usa-ecommerce-cta-submit"
            >
              {isSubmitting ? "Sending..." : "Book My Free Consultation"}
            </button>

            <p className="usa-ecommerce-cta-disclaimer">
              No spam. We use your details only to route your enquiry to the
              right engineer.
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
      <label htmlFor={htmlFor} className="usa-ecommerce-cta-label">
        {label}
      </label>
      {children}
      {error ? <p className="usa-ecommerce-cta-field-error">{error}</p> : null}
    </div>
  );
}

function Checkbox({ checked, name, onChange }) {
  return (
    <span className="usa-ecommerce-cta-checkbox">
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        className="usa-ecommerce-cta-checkbox-input"
      />
      <span
        className={`usa-ecommerce-cta-checkbox-box${checked ? " is-checked" : ""}`}
      >
        {checked ? <FaCheck className="h-2.5 w-2.5 text-[#1A1408]" /> : null}
      </span>
    </span>
  );
}

function GoldCheck() {
  return (
    <svg className="usa-ecommerce-cta-point-check" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="#6E97F2" />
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
