"use client";

import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { useRef, useState, useEffect } from "react";
import { usePhoneInputFlagAlt } from "@/hooks/usePhoneInputFlagAlt";
import { FaCheck } from "@/lib/icons";
import { usePathname } from "next/navigation";
import {
  EXTERNAL_CONTACT_API_URL,
  buildExternalContactPayload,
} from "./contact-form-external";
import "react-international-phone/style.css";
type ReCAPTCHAHandle = {
  getValue: () => string | null;
  reset: () => void;
};

const PhoneInput = dynamic(
  () => import("react-international-phone").then((m) => m.PhoneInput),
  {
    ssr: false,
    loading: () => (
      <div className="w-full border-b py-2 text-sm text-gray-400">Loading…</div>
    ),
  },
);
const ReCAPTCHA = dynamic(() => import("react-google-recaptcha"), { ssr: false });

interface ContactFormProps {
  theme?: "light" | "dark";
  singleColumn?: boolean;
}


// Country code type for PhoneInput
type CountryIso2 =
  | "us"
  | "gb"
  | "ca"
  | "au"
  | "in"
  | "de"
  | "fr"
  | "jp"
  | "cn"
  | "br"
  | "mx"
  | "es"
  | "it"
  | "nl"
  | "be"
  | "ch"
  | "at"
  | "se"
  | "no"
  | "dk"
  | "fi"
  | "pl"
  | "ru"
  | "ua"
  | "tr"
  | "sa"
  | "ae"
  | "sg"
  | "my"
  | "th"
  | "id"
  | "ph"
  | "vn"
  | "kr"
  | "za"
  | "ng"
  | "eg"
  | "ke"
  | "ar"
  | "cl"
  | "co"
  | "pe"
  | "nz"
  | "ie"
  | "pt"
  | "cz"
  | "hu"
  | "ro"
  | "gr"
  | "il"
  | "pk"
  | "bd"
  | "lk"
  | "np"
  | string;

const ContactForm = ({
  theme = "light",
  singleColumn = false,
}: ContactFormProps) => {
  const isDark = theme === "dark";
  const isDev = process.env.NODE_ENV !== "production";
  const pathname = usePathname();
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    budget: "",
    message: "",
    nda: false,
    smsConsent: false,
  });
  const [files, setFiles] = useState<File[]>([]);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [shouldLoadCaptcha, setShouldLoadCaptcha] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});
  const [touchedFields, setTouchedFields] = useState<{
    [key: string]: boolean;
  }>({});
  const [isBudgetOpen, setIsBudgetOpen] = useState(false);
  // Always render the phone input immediately with a safe default.
  // We'll refine it with IP geolocation in the background.
  const [detectedCountry, setDetectedCountry] = useState<CountryIso2>("in");
  const [selectedPhoneCountry, setSelectedPhoneCountry] =
    useState<CountryIso2>("in"); // current country in phone input (for formatting)
  const [sourcePage, setSourcePage] = useState<string>("");
  const formRef = useRef<HTMLFormElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const recaptchaRef = useRef<ReCAPTCHAHandle | null>(null);
  const budgetDropdownRef = useRef<HTMLDivElement | null>(null);
  const phoneInputContainerRef = useRef<HTMLDivElement | null>(null);
  usePhoneInputFlagAlt(phoneInputContainerRef, [
    detectedCountry,
    selectedPhoneCountry,
    formData.phone,
  ]);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const captchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;



  const inputTextColor = isDark ? "!text-white" : "!text-gray-900";
  const borderColor = isDark ? "border-gray-600" : "border-gray-300";
  const focusBorder = isDark ? "focus:border-blue-500" : "focus:border-blue-600";
  const placeholderColor = isDark ? "placeholder-gray-400" : "placeholder-gray-500";
  const autofillTextFix = isDark
    ? "[&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff] [&:-webkit-autofill]:[caret-color:#ffffff]"
    : "";
  const inputFieldStyle: React.CSSProperties | undefined = isDark
    ? { color: "#ffffff", caretColor: "#ffffff" }
    : undefined;


  // Track source page for attribution - captures the last non-contact page visited
  useEffect(() => {
    // Get the stored source page from sessionStorage
    const storedSourcePage = sessionStorage.getItem("contact_source_page");
    if (storedSourcePage) {
      setSourcePage(storedSourcePage);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ignoredRoutes = [
      "/testing"
    ];

    // -----------------------------
    // 1. SOURCE TRACKING (BLOG + PAGES)
    // -----------------------------
    const isAdminRoute = Boolean(pathname && pathname.includes("/admin"));

    if (pathname && !ignoredRoutes.includes(pathname) && !isAdminRoute) {
      const trackedSource = window.location.href;
      sessionStorage.setItem("contact_source_page", trackedSource);
      setSourcePage(trackedSource);
    }

    // -----------------------------
    // 2. COUNTRY DETECTION
    // -----------------------------
    const detectCountry = async () => {
      const apis = [
        {
          url: "https://ipapi.co/json/",
          parseCountry: (d: { country_code?: string }) => d.country_code,
        },
        {
          url: "https://ipwho.is/",
          parseCountry: (d: { country_code?: string }) => d.country_code,
        },
        {
          url: "https://www.cloudflare.com/cdn-cgi/trace",
          parseCountry: (text: string) => {
            const match = text.match(/loc=([A-Z]{2})/);
            return match ? match[1] : null;
          },
          isText: true,
        },
      ];

      for (const api of apis) {
        try {
          const res = await fetch(api.url);
          if (!res.ok) continue;

          let countryCode: string | null = null;

          if (api.isText) {
            const text = await res.text();
            countryCode = api.parseCountry(text);
          } else {
            const data = await res.json();
            countryCode = api.parseCountry(data);
          }

          if (countryCode) {
            const code = countryCode.toLowerCase() as CountryIso2;

            setDetectedCountry(code);
            setSelectedPhoneCountry(code);
            return;
          }
        } catch {
          // ignore and try next API
        }
      }
    };

    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(() => void detectCountry(), {
        timeout: 5000,
      });
    } else {
      timeoutId = setTimeout(() => void detectCountry(), 1500);
    }

    return () => {
      if (idleId) window.cancelIdleCallback(idleId);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [pathname]);

  useEffect(() => {
    if (!captchaSiteKey || shouldLoadCaptcha) return;

    const form = formRef.current;
    if (!form) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoadCaptcha(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShouldLoadCaptcha(true);
        observer.disconnect();
      },
      { rootMargin: "1200px 0px" },
    );

    observer.observe(form);
    return () => observer.disconnect();
  }, [captchaSiteKey, shouldLoadCaptcha]);


  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name } = e.target;

    let value: string | boolean = e.target.value;

    if (e.target instanceof HTMLInputElement && e.target.type === "checkbox") {
      value = e.target.checked;
    } else {
      value = e.target.value;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (submitError) setSubmitError(null);

    setTouchedFields((prev) => ({
      ...prev,
      [name]: true,
    }));

    // ✅ validate with correct type handling
    const error = validateField(name, String(value ?? ""), false) as string | undefined;

    setFieldErrors((prev) => ({
      ...prev,
      [name]: error || "",
    }));
  };

  const handlePhoneChange = (
    phone: string,
    meta?: { country?: { iso2: CountryIso2 }; inputValue?: string },
  ) => {
    setFormData((prev) => ({
      ...prev,
      phone: phone,
    }));

    if (meta?.country?.iso2) {
      setSelectedPhoneCountry(meta.country.iso2);
    }

    if (submitError) setSubmitError(null);

    // Mark phone field as touched
    setTouchedFields((prev) => ({ ...prev, phone: true }));

    // inline validation for phone (only if touched)
    const err = validateField("phone", phone, false);
    setFieldErrors((prev) => ({ ...prev, phone: err || "" }));
  };

  const validateField = (
    name: string,
    value: string,
    forceValidation = false,
  ): string | undefined => {
    // Only validate if field is touched or validation is forced (for form submission)
    if (!forceValidation && !touchedFields[name]) {
      return undefined;
    }

    switch (name) {
      case "name":
        return value.trim().length < 2
          ? "Name must be at least 2 characters"
          : undefined;
      case "email": {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return !emailRegex.test(value)
          ? "Please enter a valid email address"
          : undefined;
      }
      case "phone": {
        const cleaned = value.replace(/[\s\-\(\)]/g, "");
        const digitsOnly = cleaned.replace(/\D/g, "");

        if (!cleaned || digitsOnly.length < 10) {
          return "Phone number is required";
        }

        const phoneRegex = /^\+[1-9]\d{1,14}$/;
        return !phoneRegex.test(cleaned)
          ? "Please enter a valid international phone number"
          : undefined;
      }
      case "budget":
        return undefined; // Optional field
      case "message":
        return value.trim().length < 10
          ? "Message must be at least 10 characters"
          : undefined;
      default:
        return undefined;
    }
  };

  const removeFile = (indexToRemove: number) => {
    setFiles((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  const formatFileSize = (bytes: number) => {
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(2)} MB`;
  };

  const handleFiles = (selectedFiles: FileList) => {
    const validFiles: File[] = [];
    const errors: string[] = [];

    Array.from(selectedFiles).forEach((file) => {
      const fileSizeInMB = file.size / (1024 * 1024);

      if (fileSizeInMB > 2) {
        errors.push(`${file.name}: File size must be less than 2MB`);
      } else {
        validFiles.push(file);
      }
    });

    if (errors.length > 0) {
      setSubmitError(errors.join(", "));
    } else {
      setSubmitError(null);
    }

    if (validFiles.length > 0) {
      setFiles((prev) => [...prev, ...validFiles]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
      e.dataTransfer.clearData();
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  // Close budget dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        budgetDropdownRef.current &&
        !budgetDropdownRef.current.contains(event.target as Node)
      ) {
        setIsBudgetOpen(false);
      }
    };

    if (isBudgetOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isBudgetOpen]);

  const budgetOptions = [
    "Less than 5k USD",
    "5K - 10K USD",
    "10K - 50K USD",
    "50K - 100K USD",
    "More than 100K USD",
    "Need Help",
  ];

  const handleBudgetSelect = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      budget: value,
    }));
    setIsBudgetOpen(false);

    if (submitError) setSubmitError(null);
    setTouchedFields((prev) => ({ ...prev, budget: true }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    // Only require reCAPTCHA verification if it's configured
    if (captchaSiteKey && !captchaVerified) {
      setShouldLoadCaptcha(true);
      setSubmitError("Please verify that you are not a robot.");
      return;
    }

    // Basic + per-field validation (force validation for form submission)
    const errors: { [k: string]: string } = {};
    (["name", "email", "phone", "message"] as const).forEach((key) => {
      const err = validateField(
        key,
        String(formData[key as keyof typeof formData] ?? ""),
        true,
      );
      if (err) errors[key] = err;
    });
    if (!formData.name.trim()) errors.name = errors.name || "Name is required";
    if (!formData.email.trim())
      errors.email = errors.email || "Email is required";
    if (!formData.phone.trim())
      errors.phone = errors.phone || "Phone number is required";
    if (!formData.message.trim())
      errors.message = errors.message || "Message is required";

    setTouchedFields((prev) => ({
      ...prev,
      name: true,
      email: true,
      phone: true,
      message: true,
    }));
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setSubmitError("Please fix the highlighted fields.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Create FormData object for file uploads
      const submitData = new FormData();

      // Split name into first and last name for API compatibility
      const nameParts = formData.name.trim().split(" ");
      const firstName = nameParts[0];
      const lastName = nameParts.slice(1).join(" ") || "."; // Use '.' if no last name provided to satisfy potential backend requirement

      // Add form fields
      submitData.append("firstName", firstName);
      submitData.append("lastName", lastName);
      submitData.append("email", formData.email.trim());
      submitData.append("phone", formData.phone.trim());
      submitData.append("message", formData.message.trim());
      submitData.append("budget", formData.budget.trim());
      submitData.append("smsConsent", formData.smsConsent.toString());
      submitData.append("nda", formData.nda.toString());

      // Full URL of the page where the form is submitted (avoids stale sessionStorage /
      // SourcePageTracker overwriting with short path segments).
      const path =
        typeof window !== "undefined" ? window.location.pathname : "";
      const submissionSourcePage =
        path.includes("/admin") || path === "/testing" || path.startsWith("/testing/")
          ? ""
          : typeof window !== "undefined"
            ? window.location.href
            : sourcePage;
      if (submissionSourcePage) {
        submitData.append("sourcePage", submissionSourcePage);
      }

      // Add files
      files.forEach((file) => {
        submitData.append("files", file);
      });

      // Add reCAPTCHA token if available
      if (captchaToken) {
        submitData.append("recaptchaToken", captchaToken);
      } else {
        setSubmitError("Please complete reCAPTCHA verification.");
        setIsSubmitting(false);
        return;
      }

      // Submit to API
      const response = await fetch("/api/contact", {
        method: "POST",
        body: submitData,
      });

      const result = await response.json();

      if (response.ok) {
        const externalResponse = await fetch(EXTERNAL_CONTACT_API_URL, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify(buildExternalContactPayload(formData)),
        });

        if (!externalResponse.ok) {
          let externalErrorMessage =
            "Failed to submit form. Please try again.";

          try {
            const externalResult = await externalResponse.json();
            externalErrorMessage =
              externalResult?.error ||
              externalResult?.message ||
              externalErrorMessage;
          } catch {
            // Keep the generic message when the external API does not return JSON.
          }

          setSubmitError(externalErrorMessage);
          return;
        }

        // Reset form before redirecting to thank you page
        setFormData({
          name: "",
          email: "",
          phone: "",
          budget: "",
          message: "",
          nda: false,
          smsConsent: false,
        });
        setFiles([]);
        setCaptchaVerified(false);
        setSubmitError(null);
        setFieldErrors({});
        setTouchedFields({});

        // Clear the source page tracking after successful submission
        sessionStorage.removeItem("contact_source_page");

        // Reset reCAPTCHA
        if (recaptchaRef.current) {
          recaptchaRef.current.reset();
        }

        // Redirect to thank you page on success
        router.push("/thankyou");
        return;
      } else {
        // Handle specific error types
        if (response.status === 413) {
          setSubmitError(
            "File size too large. Please ensure all files are less than 2MB.",
          );
        } else if (
          response.status === 400 &&
          result.message?.includes("file size")
        ) {
          setSubmitError(
            result.message ||
            "File size validation failed. Please check your files.",
          );
        } else {
          setSubmitError(
            result.error ||
            result.message ||
            "Failed to submit form. Please try again.",
          );
        }
      }
    } catch (error) {
      if (isDev) {
        console.error("Form submission error:", error);
      }
      setSubmitError(
        "An error occurred while submitting the form. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Backdrop overlay when dropdown is open */}
      {isBudgetOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/0"
          onClick={() => setIsBudgetOpen(false)}
          aria-hidden="true"
        />
      )}

      {submitError && (
        <div
          className={`mb-6 p-4 rounded-md ${isDark ? "bg-red-900/30 border border-red-700 text-red-300" : "bg-red-100 border border-red-400 text-red-700"}`}
        >
          <p className="font-medium">Error:</p>
          <p>{submitError}</p>
        </div>
      )}

      {/* Form */}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        onFocusCapture={() => setShouldLoadCaptcha(true)}
        onPointerEnter={() => setShouldLoadCaptcha(true)}
        className={`${!singleColumn ? "grid grid-cols-1 md:grid-cols-2" : "space-y-4"} gap-x-8 gap-y-8 ${isDark ? "contact-form--dark" : ""}`}
      >
        {/* Inputs */}
        <div>
          <label
            htmlFor="name"
            className={`block text-sm font-semibold mb-1 ${isDark ? "text-gray-200" : "text-gray-700"}`}
          >
            Your Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleInputChange}
            style={inputFieldStyle}
            className={`w-full border-b py-2 text-sm bg-transparent focus:outline-none transition-colors
    ${inputTextColor} ${placeholderColor} ${autofillTextFix}
    ${fieldErrors.name ? "border-red-500 focus:border-red-400" : `${borderColor} ${focusBorder}`}
  `}
            placeholder="Enter Your Name"
            required
          />
          {fieldErrors.name && (
            <p className="mt-1 text-xs text-red-500 font-medium">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className={`block text-sm font-semibold mb-1 ${isDark ? "text-gray-200" : "text-gray-700"}`}
          >
            Phone Number
          </label>
          <div ref={phoneInputContainerRef}>
          <PhoneInput
          required={true}
            defaultCountry={(detectedCountry || "in") as CountryIso2}
            className="required-phone-input"
            value={formData.phone}
            onChange={handlePhoneChange}
            disableFormatting={((selectedPhoneCountry || detectedCountry || "in") as CountryIso2) === "in"}
            inputStyle={{
              width: "100%",
              border: "none",
              borderBottom: fieldErrors.phone
                ? "1px solid #ef4444"
                : isDark
                  ? "1px solid #4b5563"
                  : "1px solid #d1d5db",
              padding: "8px 0",
              fontSize: "14px",
              outline: "none",
              backgroundColor: "transparent",
              transition: "border-color 0.2s",
              color: isDark ? "#ffffff" : "#111827",
            }}
            countrySelectorStyleProps={{
              buttonStyle: {
                border: "none",
                borderBottom: fieldErrors.phone
                  ? "1px solid #ef4444"
                  : isDark
                    ? "1px solid #4b5563"
                    : "1px solid #d1d5db",
                padding: "8px 0",
                backgroundColor: "transparent",
                transition: "border-color 0.2s",
                color: isDark ? "#ffffff" : "#111827",
              },
            }}
            placeholder="Enter Phone Number"
          />
          </div>
          {fieldErrors.phone && (
            <p className="mt-1 text-xs text-red-500 font-medium">
              {fieldErrors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className={`block text-sm  font-semibold mb-1 ${isDark ? "text-gray-200" : "text-gray-700"}`}
          >
            Your Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            style={inputFieldStyle}
            className={`w-full border-b py-2 text-sm bg-transparent focus:outline-none transition-colors
    ${inputTextColor} ${placeholderColor} ${autofillTextFix}
    ${fieldErrors.email ? "border-red-500 focus:border-red-400" : `${borderColor} ${focusBorder}`}
  `}
            placeholder="Enter Your Email Here"
            required
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-red-500 font-medium">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="budget"
            className={`block text-sm font-semibold mb-1 ${isDark ? "text-gray-200" : "text-gray-700"}`}
          >
            Budget Idea
          </label>
          <div className="relative" ref={budgetDropdownRef}>
            {/* Custom Dropdown Button */}
            <button
              type="button"
              onClick={() => setIsBudgetOpen(!isBudgetOpen)}
              className={`w-full border-b py-2 pr-10 text-left text-sm transition-all duration-200 focus:outline-none bg-transparent flex items-center justify-between group ${
                isDark
                  ? `border-gray-600 ${isBudgetOpen ? "border-blue-500" : "focus:border-blue-500"} ${formData.budget ? "text-white" : "text-gray-400"}`
                  : `border-gray-300 ${isBudgetOpen ? "border-blue-600" : "focus:border-blue-600"} ${formData.budget ? "text-gray-900" : "text-gray-500"}`
              }`}
            >
              <span className="truncate">
                {formData.budget || "Select Your Budget Range"}
              </span>
              <div
                className={`absolute right-0 top-1/2 -translate-y-1/2 transition-transform duration-200 ${isBudgetOpen ? "rotate-180" : ""} ${isDark ? "text-gray-300" : "text-gray-700"}`}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </button>

            {/* Dropdown Menu */}
            {isBudgetOpen && (
              <div
                className={`absolute z-50 w-full mt-2 rounded-xl shadow-2xl border overflow-hidden backdrop-blur-sm transition-all duration-300 ease-out ${isDark
                  ? "bg-gray-800/95 border-gray-700/50 shadow-gray-900/60"
                  : "bg-white/95 border-gray-200/50 shadow-gray-900/20"
                  }`}
                style={{
                  animation: "fadeInDown 0.2s ease-out",
                }}
              >
                <div className="py-2 max-h-64 overflow-y-auto custom-scrollbar">
                  {budgetOptions.map((option, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleBudgetSelect(option)}
                      className={`w-full px-4 py-3 text-left text-sm sm:text-base transition-all duration-200 flex items-center justify-between group relative ${isDark
                        ? `hover:bg-gray-700/60 ${formData.budget === option ? "bg-blue-600/20 text-blue-400 font-medium" : "text-gray-200 hover:text-gray-100"}`
                        : `hover:bg-blue-50/80 ${formData.budget === option ? "bg-blue-50 text-blue-600 font-medium" : "text-gray-900 hover:text-gray-800"}`
                        }`}
                      style={{
                        animationDelay: `${index * 0.02}s`,
                      }}
                    >
                      <span className="flex-1 transition-colors duration-200">
                        {option}
                      </span>
                      {formData.budget === option && (
                        <FaCheck
                          className={`ml-2 w-4 h-4 transition-all duration-200 animate-in fade-in zoom-in ${isDark ? "text-blue-400" : "text-blue-600"}`}
                        />
                      )}
                      {formData.budget !== option && (
                        <div
                          className={`ml-2 w-4 h-4 rounded-full border-2 transition-all duration-200 ${isDark
                            ? "border-gray-600 group-hover:border-blue-500/50"
                            : "border-gray-300 group-hover:border-blue-400/50"
                            }`}
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="message"
            className={`block text-sm  font-semibold mb-1 ${isDark ? "text-gray-200" : "text-gray-700"}`}
          >
            Describe Your Project
          </label>
          <textarea
            id="message"
            name="message"
            data-allow-copy-paste="false"
            value={formData.message}
            onChange={handleInputChange}
            rows={1}
            style={inputFieldStyle}
            className={`w-full border-b py-2 text-sm sm:text-base resize-none bg-transparent focus:outline-none transition-colors
    ${inputTextColor} ${placeholderColor} ${autofillTextFix}
    ${fieldErrors.message ? "border-red-500 focus:border-red-400" : `${borderColor} ${focusBorder}`}
  `}
            placeholder="Enter Your Message Here"
            required
          />
          {fieldErrors.message && (
            <p className="mt-1 text-xs text-red-500 font-medium">
              {fieldErrors.message}
            </p>
          )}
        </div>

        {/* Drag and drop file upload */}
        <div className="md:col-span-2 mt-4">
          <div
            className={`border-2 border-dashed rounded-lg p-4 flex flex-col justify-center items-center text-center cursor-pointer transition-colors duration-200 group ${isDark
              ? "border-gray-700 hover:bg-gray-800/50"
              : "border-gray-200 hover:bg-gray-50"
              }`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={handleClick}
          >
            <p
              className={`font-medium !text-sm  ${isDark ? "text-gray-200" : "text-gray-900"}`}
            >
              Upload via drag & drop or browse
            </p>
            <p
              className={`!text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              File Size Must Be Less Than 2MB
            </p>
            <input
              type="file"
              multiple
              ref={fileInputRef}
              onChange={(e) => e.target.files && handleFiles(e.target.files)}
              className="hidden"
            />
          </div>

          {files.length > 0 && (
            <div className="mt-4">
              <h4
                className={`text-sm font-medium mb-2 ${isDark ? "text-gray-200" : "text-gray-700"}`}
              >
                Uploaded Files:
              </h4>
              <ul className="space-y-2">
                {files.map((file, idx) => (
                  <li
                    key={idx}
                    className={`flex items-center justify-between p-2 rounded text-sm border ${isDark
                      ? "bg-gray-800/50 border-gray-700"
                      : "bg-gray-50 border-gray-100"
                      }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`text-xs uppercase px-1.5 py-0.5 rounded ${isDark
                          ? "text-gray-400 bg-gray-700"
                          : "text-gray-500 bg-gray-200"
                          }`}
                      >
                        {file.name.split(".").pop()}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`!text-sm font-medium  ${isDark ? "text-gray-500" : "text-gray-400"}`}
                        >
                          {file.name}
                        </p>
                        <p
                          className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
                        >
                          {formatFileSize(file.size)}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile(idx);
                      }}
                      className={`ml-2 transition-colors ${isDark ? "text-gray-500 hover:text-red-400" : "text-gray-400 hover:text-red-500"}`}
                      title="Remove file"
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Checkboxes & Captcha */}
        <div className="md:col-span-2 flex flex-col gap-6 mt-2 checkboxCaptcha">
          <div className="space-y-3">
            <label className="flex items-start gap-3 cursor-pointer group">
              <div
                className={`mt-0.5 w-5 h-5 border rounded flex items-center justify-center transition-colors duration-200 ${formData.nda
                  ? "bg-blue-600 border-blue-600"
                  : isDark
                    ? "bg-gray-800 border-gray-600 group-hover:border-blue-500"
                    : "bg-white border-gray-300 group-hover:border-blue-400"
                  }`}
              >
                {formData.nda && <FaCheck className="text-white w-3 h-3" />}
              </div>
              <input
                type="checkbox"
                name="nda"
                checked={formData.nda}
                onChange={handleInputChange}
                className="hidden"
              />
              <span
                className={`text-sm select-none ${isDark ? "text-gray-300" : "text-gray-600"}`}
              >
                I wish to protect my business idea by signing an NDA
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer group">
              <div
                className={`mt-0.5 w-5 h-5 border rounded flex items-center justify-center transition-colors duration-200 ${formData.smsConsent
                  ? "bg-blue-600 border-blue-600"
                  : isDark
                    ? "bg-gray-800 border-gray-600 group-hover:border-blue-500"
                    : "bg-white border-gray-300 group-hover:border-blue-400"
                  }`}
              >
                {formData.smsConsent && (
                  <FaCheck className="text-white w-3 h-3" />
                )}
              </div>
              <input
                type="checkbox"
                name="smsConsent"
                checked={formData.smsConsent}
                onChange={handleInputChange}
                className="hidden"
              />
              <span
                className={`text-sm select-none ${isDark ? "text-gray-300" : "text-gray-600"}`}
              >
                I agree to receive SMS and WhatsApp
              </span>
            </label>
          </div>
          <div className="w-full md:w-auto">
            {captchaSiteKey ? (
              <div>
                {shouldLoadCaptcha ? (
                  <ReCAPTCHA
                    sitekey={captchaSiteKey}
                    onChange={(token) => {
                      setCaptchaVerified(!!token);
                      setCaptchaToken(token);
                    }}
                  />
                ) : (
                  <div className="min-h-[78px]" aria-hidden="true" />
                )}
              </div>
            ) : (
              <div
                className={`px-4 py-3 rounded text-sm italic border flex items-center gap-2 ${isDark
                  ? "bg-gray-800/50 text-gray-400 border-gray-700"
                  : "bg-gray-100 text-gray-500 border-gray-200"
                  }`}
              >
                <div
                  className={`w-2 h-2 rounded-full border-2 ${isDark ? "border-gray-500" : "border-gray-400"}`}
                ></div>
                I'm not a robot (Dev Mode)
              </div>
            )}
          </div>
        </div>

        <div className="md:col-span-2 mt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-3  w-fit px-12  cursor-pointer rounded-full transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center min-w-[160px] cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Sending...
              </>
            ) : (
              "Send Now"
            )}
          </button>
        </div>
      </form>
    </>
  );
};

export default ContactForm;
