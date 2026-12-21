"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaCheck } from "@/lib/icons";
import {
  EXTERNAL_CONTACT_API_URL,
  buildExternalContactPayload,
} from "../../components/contact-form-external";
import UsaHealthcarePhoneInput, { isValidInternationalPhone } from "./UsaHealthcarePhoneInput";
import "./usa-healthcare-hero.css";

const PROJECT_TYPES = [
  "EHR/EMR Integration",
  "Custom EHR & EMR Development",
  "Telehealth & Virtual Care",
  "Medical & Patient Mobile Apps",
  "Remote Patient Monitoring (RPM) & IoT",
  "AI-Assisted Clinical Tools",
  "Wellness & Behavioral Health",
  "Other",
];

const STATS = [
  { num: "25", unit: "+ Years", label: "Engineering enterprise-grade software" },
  { num: "2500", unit: "+", label: "Scaled solutions delivered worldwide" },
  { num: "600", unit: "+ Clients", label: "Across 20+ Countries" },
  { num: "100", unit: "% IP", label: "Source code ownership from sprint one" },
];

const inputClass =
  "usa-healthcare-field-input w-full rounded-[0.7rem] border-0 bg-[#173632] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#0d9488]/70";

export default function UsaHealthcareHero() {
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
      errors.projectType = "Please select a target";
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
      const response = await fetch("/api/usa-healthcare", {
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
          formLocation: "hero",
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
              composedMessage,
            ].join("\n\n"),
          }),
        ),
      }).catch((error) => {
        if (isDev) console.error("Dubai hero external CRM error:", error);
      });

      router.push("/lp/healthcare/usa/thankyou");
    } catch (error) {
      if (isDev) {
        console.error("Dubai hero form error:", error);
      }
      setSubmitError("An error occurred while submitting the form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/images/usa-ecom/usa-healthcare-banner.webp"
        alt="Clinical laboratory interior"
        fill
        priority
        sizes="100vw"
        className="object-cover object-right"
      />
      <div className="usa-healthcare-hero-overlay absolute inset-0" />

      <div className="relative z-10 flex min-h-[calc(100vh-76px)] flex-col">
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 items-start px-5 py-8 sm:px-8 lg:px-12">
          <div className="usa-healthcare-hero-row">
          <div className="usa-healthcare-hero-copy text-white">
            

            <h1 className="mt-4 text-white">
            Healthcare Software{" "}
              <span className=" font-normal block">That's Compliant Before Your First Sprint Review.</span>
            </h1>

            <div className="usa-healthcare-hero-lead-desktop">
             
              <p className="mt-3 max-w-[640px] text-white/70">
                {`Most offshore teams discover HIPAA, HL7, and EHR complexity partway through your build and you absorb the cost in delayed sprints, redesigned databases, and compliance retrofits. We have been building clinical software for 25 years. That learning curve is behind us. What that means for your project: it ships.  `}
              </p>
            </div>
            <p className="usa-healthcare-hero-lead-mobile mt-4 max-w-[640px] text-white/75">
              Most offshore teams discover HIPAA, HL7, and EHR complexity partway
              through your build and you absorb the cost in delayed sprints,
              redesigned databases, and compliance retrofits. We have been building
              clinical software for 25 years. That learning curve is behind us. What
              that means for your project: it ships.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#consultation-form"
                className="usa-healthcare-cta-primary"
                style={{
                  display: "inline-flex",
                  borderRadius: 9999,
                  background: "#0d9488",
                  padding: "12px 24px",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#FFFFFF",
                  textDecoration: "none",
                }}
              >
                Book 30-Minute Consultation 
              </a>
             
            </div>
          </div>

          <div id="consultation-form" className="usa-healthcare-hero-form">
            <h2 className="usa-healthcare-form-title">
              Tell Us About Your Healthcare Project:
            </h2>
            <p className="usa-healthcare-form-lead">
              Review your project scope, goals, and timeline with a healthcare tech specialist.
            </p>

            {submitError && (
              <div className="mt-4 rounded-md border border-red-500/40 bg-red-950/40 px-3 py-2 text-sm text-red-200">
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="usa-healthcare-form-fields">
              <div className="usa-healthcare-form-row">
                <Field label="Full Name *" error={fieldErrors.name}>
                  <input
                    id="usa-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Michael Anderson"
                    className={inputClass}
                  />
                </Field>

                <Field label="Email *" error={fieldErrors.email}>
                  <input
                    id="usa-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. Michael@company.com"
                    className={inputClass}
                  />
                </Field>
              </div>

              <Field label="Phone Number *" error={fieldErrors.phone}>
                <UsaHealthcarePhoneInput
                  id="usa-phone"
                  value={formData.phone}
                  variant="dark"
                  onChange={(phone) => {
                    setFormData((prev) => ({ ...prev, phone }));
                    setSubmitError(null);
                    setFieldErrors((prev) => ({ ...prev, phone: "" }));
                  }}
                />
              </Field>

              <Field label="Target *" error={fieldErrors.projectType}>
                <div className="relative">
                  <select
                    id="usa-project-type"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className={`${inputClass} appearance-none pr-10`}
                  >
                    {PROJECT_TYPES.map((option) => (
                      <option key={option} value={option} className="bg-[#052c27] text-white">
                        {option}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-white/70">
                    ▾
                  </span>
                </div>
              </Field>

              <Field label="Project brief">
                <textarea
                  id="usa-message"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="E.g. We need a HIPAA-compliant telehealth platform with Epic integration, launching in Q3..."
                  className={`${inputClass} resize-none`}
                />
              </Field>

              <label className="usa-healthcare-form-check">
                <Checkbox checked={formData.nda} name="nda" onChange={handleChange} />
                <span>I&apos;d like to sign an NDA before sharing project details</span>
              </label>

              <label className="usa-healthcare-form-check">
                <Checkbox
                  checked={formData.smsConsent}
                  name="smsConsent"
                  onChange={handleChange}
                />
                <span>I agree to receive project updates via WhatsApp</span>
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className="usa-healthcare-submit"
              >
                {isSubmitting ? "Sending..." : "Schedule 30-Minute Call →"}
              </button>

              <p className="usa-healthcare-form-note">
                “We sign a Business Associate Agreement (BAA) before development starts. All project data is treated as confidential under NDA.”
              </p>
            </form>
          </div>
        </div>
        </div>

        <div className="usa-healthcare-stats" aria-label="Company highlights">
          <div className="usa-healthcare-stats-inner">                                 
            {STATS.map((stat) => (
              <div key={stat.label} className="usa-healthcare-stat">
                <p className="usa-healthcare-stat-value">
                  <span className="usa-healthcare-stat-num">{stat.num}</span>
                  <span className="usa-healthcare-stat-unit">{stat.unit}</span>
                </p>
                <p className="usa-healthcare-stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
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
      <label htmlFor={htmlFor} className="usa-healthcare-field-label">
        {label}
      </label>
      {children}
      {error ? <p className="mt-1 text-xs text-red-400">{error}</p> : null}
    </div>
  );
}

function Checkbox({ checked, name, onChange }) {
  return (
    <span className="relative mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center">
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        className="peer absolute inset-0 z-10 cursor-pointer opacity-0"
      />
      <span
        className={`flex h-4 w-4 items-center justify-center rounded-[3px] border ${
          checked
            ? "border-[#0d9488] bg-[#0d9488]"
            : "border-white/45 bg-transparent"
        }`}
      >
        {checked ? <FaCheck className="h-2.5 w-2.5 text-white" /> : null}
      </span>
    </span>
  );
}
