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
import UsaEcommercePhoneInput, { isValidInternationalPhone } from "./UsaEcommercePhoneInput";
import "./usa-ecommerce-hero.css";

const PROJECT_TYPES = [
  "Custom Storefront / Headless App",
  "Marketplace Platform",
  "Magento / Shopify Custom Build",
  "D2C Commerce Platform",
  "Commerce Migration / Integration",
  "Other",
];

const STATS = [
  { num: "25", unit: "+Years", label: "Engineering enterprise software" },
  { num: "600", unit: "+Clients", label: "Across 20+ countries" },
  { num: "100", unit: "+", label: "Custom e-commerce platforms delivered" },
  { num: "CMMI", unit: "L5", label: "Certified delivery process" },
];

const inputClass =
  "w-full rounded-lg border-0 bg-[#2A3142] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/70";

export default function UsaEcommerceHero() {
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
    if (formData.message.trim().length < 10) {
      errors.message = "Please share a short project scope";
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
              `What they're building: ${formData.projectType}`,
              composedMessage,
            ].join("\n\n"),
          }),
        ),
      }).catch((error) => {
        if (isDev) console.error("Dubai hero external CRM error:", error);
      });

      router.push("/lp/ecommerce/usa/thankyou");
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
        src="/images/usa-ecom/usa-ecom-img1.webp"
        alt="USA city skyline at night"
        fill
        priority
        sizes="100vw"
        className="object-cover object-right"
      />
      <div className="absolute inset-0 bg-black/20" />

      <div className="relative z-10 flex min-h-[calc(100vh-76px)] flex-col">
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 items-start px-5 py-8 sm:px-8 lg:px-12">
          <div className="usa-ecommerce-hero-row">
          <div className="usa-ecommerce-hero-copy text-white">
           

            <h1 className="mt-4 text-white">
              Custom E-Commerce Development -{" "}
              <span className="usa-ecommerce-accent">USA</span>
            </h1>

            <div className="usa-ecommerce-hero-lead-desktop">
              <p className="mt-4 max-w-[620px] text-white/80">
                Custom e-commerce development for U.S. brands that have outgrown the
                template.
              </p>
              <p className="mt-3 max-w-[640px] text-white/70">
                {`When your business logic outpaces what a theme or plugin can handle, you need an engineering team that writes code, not one that configures settings. We build custom e-commerce platforms, headless storefronts, and AI-powered commerce experiences for D2C brands, retailers, startups, and the agencies that serve them.`}
              </p>
            </div>
            <p className="usa-ecommerce-hero-lead-mobile mt-4 max-w-[640px] text-white/75">
              Custom e-commerce development for U.S. brands that have outgrown the
              template. We build custom platforms, headless storefronts, and
              AI-powered commerce experiences for D2C brands, retailers, startups,
              and the agencies that serve them.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#consultation-form"
                className="usa-ecommerce-cta-primary"
                style={{
                  display: "inline-flex",
                  borderRadius: 9999,
                  background: "#2563EB",
                  padding: "12px 24px",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#FFFFFF",
                  textDecoration: "none",
                }}
              >
                Book My Free Consultation
              </a>
             
            </div>
          </div>

          <div id="consultation-form" className="usa-ecommerce-hero-form">
            <h2 className="usa-ecommerce-form-title">
              Tell Us What You&apos;re Building. We&apos;ll Tell You If We&apos;re
              the Right Fit.
            </h2>
            <p className="mt-1 text-white/60">
            You'll hear from an engineer within one US business day.
            </p>

            {submitError && (
              <div className="mt-4 rounded-md border border-red-500/40 bg-red-950/40 px-3 py-2 text-sm text-red-200">
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="usa-ecommerce-form-fields">
              <div className="usa-ecommerce-form-row">
                <Field label="Full Name *" error={fieldErrors.name}>
                  <input
                    id="usa-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. John Smith"
                    className={inputClass}
                  />
                </Field>

                <Field label="Work Email *" error={fieldErrors.email}>
                  <input
                    id="usa-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. john@company.com"
                    className={inputClass}
                  />
                </Field>
              </div>

              <Field label="Phone Number *" error={fieldErrors.phone}>
                <UsaEcommercePhoneInput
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

              <Field label="What are you building?" error={fieldErrors.projectType}>
                <div className="relative">
                  <select
                    id="usa-project-type"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className={`${inputClass} appearance-none pr-10`}
                  >
                    {PROJECT_TYPES.map((option) => (
                      <option key={option} value={option} className="bg-[#1b2230] text-white">
                        {option}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-white/50">
                    ▾
                  </span>
                </div>
              </Field>

              <Field label="Brief Project Scope" error={fieldErrors.message}>
                <textarea
                  id="usa-message"
                  name="message"
                  rows={2}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your requirements, timeline and integrations..."
                  className={`${inputClass} resize-none`}
                />
              </Field>

              <label className="flex cursor-pointer items-start gap-2.5">
                <Checkbox checked={formData.nda} name="nda" onChange={handleChange} />
                <span className="text-[12px] leading-snug text-white/75">
                Sign an NDA before I share details
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-2.5">
                <Checkbox
                  checked={formData.smsConsent}
                  name="smsConsent"
                  onChange={handleChange}
                />
                <span className="text-[12px] leading-snug text-white/75">
                  {`I’m fine receiving updates via SMS & WhatsApp`}
                </span>
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className="usa-ecommerce-submit"
                style={{
                  marginTop: 4,
                  width: "100%",
                  border: 0,
                  cursor: "pointer",
                  borderRadius: 9999,
                  background: "#2563EB",
                  padding: "12px 16px",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#FFFFFF",
                }}
              >
                {isSubmitting ? "Sending..." : "Book My Free Consultation →"}
              </button>
            </form>
          </div>
        </div>
        </div>

        <div className="usa-ecommerce-stats" aria-label="Company highlights">
          <div className="usa-ecommerce-stats-inner">
            {STATS.map((stat) => (
              <div key={stat.label} className="usa-ecommerce-stat">
                <p className="usa-ecommerce-stat-value">
                  {stat.prefix ? (
                    <span className="usa-ecommerce-stat-unit">{stat.prefix} </span>
                  ) : null}
                  <span className="usa-ecommerce-stat-num">{stat.num}</span>
                  {stat.unit ? (
                    <>
                      {" "}
                      <span className="usa-ecommerce-stat-unit">{stat.unit}</span>
                    </>
                  ) : null}
                </p>
                <p className="usa-ecommerce-stat-label">{stat.label}</p>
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
      <label htmlFor={htmlFor} className="mb-1.5 block text-[12px] font-medium text-white">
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
            ? "border-[#2563EB] bg-[#2563EB]"
            : "border-white/35 bg-transparent"
        }`}
      >
        {checked ? <FaCheck className="h-2.5 w-2.5 text-white" /> : null}
      </span>
    </span>
  );
}
