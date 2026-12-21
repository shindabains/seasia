"use client";

import { useState, useEffect, useRef } from "react";
import { usePhoneInputFlagAlt } from "@/hooks/usePhoneInputFlagAlt";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import "react-international-phone/style.css";
import "react-country-state-city/dist/react-country-state-city.css";

type Country = {
  code: string;
  label: string;
};

// Supported country ISO2 codes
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

type FormDataType = {
  company: string;
  website: string;
  country: string;
  industry: string;
  partnership: string;
  contact: string;
  email: string;
  countryCode: string;
  phone: string;
  message: string;
};

const PhoneInput = dynamic(
  () => import("react-international-phone").then((m) => m.PhoneInput),
  { ssr: false }
);

const CountrySelect = dynamic(
  () => import("react-country-state-city").then((mod) => mod.CountrySelect),
  { ssr: false }
);

export default function PartnershipFormSection({
  countryList = [],
  theme = "light",
}: {
  countryList?: Country[];
  theme?: "light" | "dark";
}) {
  const router = useRouter();

  const isDark = theme === "dark";

  const [formData, setFormData] = useState<FormDataType>({
    company: "",
    website: "",
    country: "",
    industry: "",
    partnership: "",
    contact: "",
    email: "",
    countryCode: "IN",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<FormDataType>>({});
  const [loading, setLoading] = useState(false);

  // Phone states
  const [isCountryReady, setIsCountryReady] = useState(false);
  const [detectedCountry, setDetectedCountry] = useState<CountryIso2>("in");
  const [selectedPhoneCountry, setSelectedPhoneCountry] =
    useState<CountryIso2>("in");
  const phoneInputContainerRef = useRef<HTMLDivElement | null>(null);
  usePhoneInputFlagAlt(phoneInputContainerRef, [
    detectedCountry,
    selectedPhoneCountry,
    formData.phone,
    isCountryReady,
  ]);

  useEffect(() => {
    // Default to India
    setDetectedCountry("in");
    setSelectedPhoneCountry("in");
    setIsCountryReady(true);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));

    if (errors[id as keyof FormDataType]) {
      setErrors((prev) => ({
        ...prev,
        [id]: "",
      }));
    }
  };

  const handlePhoneChange = (phone: string, meta: { country: { iso2: string } }) => {
    const cleanPhone = phone.replace(/\D/g, "");

    setFormData((prev) => ({
      ...prev,
      phone: cleanPhone,
      countryCode: meta.country.iso2.toUpperCase(),
    }));

    setSelectedPhoneCountry(meta.country.iso2);

    if (errors.phone) {
      setErrors((prev) => ({
        ...prev,
        phone: "",
      }));
    }
  };

  const validate = () => {
    const newErrors: Partial<FormDataType> = {};

    if (!formData.company.trim()) {
      newErrors.company = "Company name is required";
    }

    if (!formData.website.trim()) {
      newErrors.website = "Website is required";
    } else if (!/^https?:\/\/.+\..+/.test(formData.website)) {
      newErrors.website = "Enter valid URL (https://...)";
    }

    if (!formData.country.trim()) {
      newErrors.country = "Country is required";
    }

    if (!formData.industry.trim()) {
      newErrors.industry = "Industry is required";
    }

    if (!formData.partnership) {
      newErrors.partnership = "Select partnership type";
    }

    if (!formData.contact.trim()) {
      newErrors.contact = "Contact name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required";
    } else if (!/^\d{7,15}$/.test(formData.phone)) {
      newErrors.phone = "Invalid phone number";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);

    try {
      const res = await fetch("/api/partnership", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Submission failed");
      }

      setFormData({
        company: "",
        website: "",
        country: "",
        industry: "",
        partnership: "",
        contact: "",
        email: "",
        countryCode: "IN",
        phone: "",
        message: "",
      });

      setSelectedPhoneCountry(detectedCountry);

      router.push("/thankyou");
    } catch (error: any) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="container mx-auto bg-white/40 backdrop-blur-xl shadow-xl -mt-10 py-16 px-4 md:px-0"
      style={{
        boxShadow: "0px 4px 24px 0px #0000000F",
        background: "#FFFFFF66",
        backdropFilter: "blur(30px)",
      }}
    >
      <form onSubmit={handleSubmit} className="px-6 md:px-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-1">
          Apply to Become a Seasia Partner
        </h2>

        <p className="mb-10 text-gray-700">
          We help enterprises innovate faster and smarter with tailored software
          solutions.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <InputField
            id="company"
            label="Company Name"
            value={formData.company}
            onChange={handleChange}
            error={errors.company}
          />

          <InputField
            id="website"
            label="Website URL"
            value={formData.website}
            onChange={handleChange}
            error={errors.website}
          />

          <div className="w-full">
            <label className="font-medium block mb-2">Country</label>

            <CountrySelect
  containerClassName="w-full !border-0 !shadow-none !bg-transparent"
  inputClassName="!w-full !border-0 !border-none !outline-none !ring-0 !shadow-none !bg-transparent !rounded-none !px-0 !py-0 !m-0 focus:!border-0 focus:!border-none focus:!outline-none focus:!ring-0 focus:!shadow-none"
  placeHolder="Select Country"
  onChange={(country: any) => {
    setFormData((prev) => ({
      ...prev,
      country: country?.name || '',
    }));

    if (errors.country) {
      setErrors((prev) => ({
        ...prev,
        country: '',
      }));
    }
  }}
/>

            {errors.country && (
              <p className="text-red-500 text-sm mt-1">{errors.country}</p>
            )}
          </div>

          <InputField
            id="industry"
            label="Industry"
            value={formData.industry}
            onChange={handleChange}
            error={errors.industry}
          />

          <div>
            <label className="font-medium">Type Of Partnership</label>
            <select
              id="partnership"
              value={formData.partnership}
              onChange={handleChange}
              className="mt-3 w-full border-b border-gray-400 py-1 bg-transparent outline-none"
            >
              <option value="">Select</option>
              <option value="technology-partner">Technology Partner</option>
              <option value="implementation-partner">Implementation Partner</option>
              <option value="referral-partner">Referral Partner</option>
              <option value="innovation-partner">Innovation Partner</option>
              <option value="cloud-infrastructure-partner">Cloud Infrastructure Partner</option>
              <option value="saas-partner">SaaS Partner</option>
              <option value="other">Other</option>
            </select>
            {errors.partnership && (
              <p className="text-red-500 text-sm mt-1">{errors.partnership}</p>
            )}
          </div>

          <InputField
            id="contact"
            label="Contact Person Name"
            value={formData.contact}
            onChange={handleChange}
            error={errors.contact}
          />

          <InputField
            id="email"
            label="Email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
          />

          {/* Phone Field */}
          <div>
            <label
              htmlFor="phone"
              className={`block text font-medium mb-2 ${isDark ? "text-gray-200" : "text-gray-700"
                }`}
            >
              Phone Number
            </label>

            {isCountryReady ? (
              <div ref={phoneInputContainerRef}>
              <PhoneInput
                key={detectedCountry}
                defaultCountry={detectedCountry}
                value={formData.phone}
                onChange={handlePhoneChange}
                disableFormatting={
                  (selectedPhoneCountry ?? detectedCountry) === "in"
                }
                inputStyle={{
                  width: "100%",
                  border: "none",
                  borderBottom: errors.phone
                    ? "1px solid #ef4444"
                    : isDark
                      ? "1px solid #4b5563"
                      : "1px solid #d1d5db",
                  padding: "16px 16px",
                  fontSize: "16px",
                  outline: "none",
                  backgroundColor: "transparent",
                  transition: "border-color 0.2s",
                  color: isDark ? "#e5e7eb" : "#111827",
                }}
                countrySelectorStyleProps={{
                  buttonStyle: {
                    border: "none",
                    borderBottom: errors.phone
                      ? "1px solid #ef4444"
                      : isDark
                        ? "1px solid #4b5563"
                        : "1px solid #d1d5db",
                    padding: "16px 16px",
                    backgroundColor: "transparent",
                    color: isDark ? "#e5e7eb" : "#111827",
                  },
                }}
                placeholder="Enter Phone Number"
              />
              </div>
            ) : (
              <div
                className={`w-full border-b py-2 text-sm animate-pulse ${isDark
                  ? "border-gray-600 text-gray-500"
                  : "border-gray-300 text-gray-400"
                  }`}
              >
                Loading...
              </div>
            )}

            {errors.phone && (
              <p className="mt-1 text-xs text-red-500 font-medium">
                {errors.phone}
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="font-medium">Message</label>
            <textarea
              id="message"
              value={formData.message}
              onChange={handleChange}
              rows={3}
              className="mt-3 w-full border-b border-gray-400 py-3 outline-none resize-none"
            />
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">{errors.message}</p>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-10 px-8 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50 transition"
        >
          {loading ? "Submitting..." : "Submit Application"}
        </button>
      </form>
    </section>
  );
}

function InputField({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => void;
  error?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="font-medium">{label}</label>
      <input
        id={id}
        value={value}
        onChange={onChange}
        type={type}
        className=" w-full border-b border-gray-400 py-2 outline-none bg-transparent"
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}