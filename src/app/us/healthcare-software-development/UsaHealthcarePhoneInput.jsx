"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { usePhoneInputFlagAlt } from "@/hooks/usePhoneInputFlagAlt";
import "./usa-healthcare-phone.css";

const PhoneInput = dynamic(
  () => import("react-international-phone").then((module) => module.PhoneInput),
  { ssr: false },
);

export function isValidInternationalPhone(value) {
  const cleaned = String(value || "").replace(/[\s\-()]/g, "");
  const digitsOnly = cleaned.replace(/\D/g, "");
  if (!cleaned || digitsOnly.length < 10) return false;
  return /^\+[1-9]\d{1,14}$/.test(cleaned);
}

export default function UsaHealthcarePhoneInput({ id, value, onChange, variant = "dark" }) {
  const [selectedPhoneCountry, setSelectedPhoneCountry] = useState("us");
  const phoneInputContainerRef = useRef(null);
  const isDark = variant === "dark";

  usePhoneInputFlagAlt(phoneInputContainerRef, [selectedPhoneCountry, value]);

  const handlePhoneChange = (phone, meta) => {
    if (meta?.country?.iso2) {
      setSelectedPhoneCountry(meta.country.iso2);
    }
    onChange(phone);
  };

  const openCountryListFromDialCode = (event) => {
    const preview = event.target.closest?.(
      ".react-international-phone-dial-code-preview",
    );
    if (!preview) return;
    phoneInputContainerRef.current
      ?.querySelector(".react-international-phone-country-selector-button")
      ?.click();
  };

  return (
    <div
      ref={phoneInputContainerRef}
      className={`usa-healthcare-phone ${isDark ? "usa-healthcare-phone--dark" : "usa-healthcare-phone--light"}`}
      onClick={openCountryListFromDialCode}
    >
      <PhoneInput
        inputProps={{ id, name: "phone", autoComplete: "tel" }}
        defaultCountry="us"
        preferredCountries={["us", "ae", "sa", "in", "gb"]}
        value={value}
        onChange={handlePhoneChange}
        disableDialCodeAndPrefix
        showDisabledDialCodeAndPrefix
        disableFormatting={selectedPhoneCountry === "in"}
        placeholder="(555) 000-0000"
        inputStyle={{
          width: "100%",
          border: "none",
          backgroundColor: "transparent",
          color: isDark ? "#ffffff" : "#1a140c",
          fontSize: "14px",
          outline: "none",
        }}
        countrySelectorStyleProps={{
          buttonStyle: {
            border: "none",
            backgroundColor: "transparent",
            color: isDark ? "#ffffff" : "#1a140c",
            boxShadow: "none",
            outline: "none",
          },
          dropdownStyleProps: {
            style: {
              zIndex: 40,
              color: "#1a140c",
              backgroundColor: "#ffffff",
            },
          },
        }}
        dialCodePreviewStyleProps={{
          style: {
            border: isDark ? "none" : undefined,
            boxShadow: "none",
            outline: "none",
            backgroundColor: isDark ? "#173632" : undefined,
            color: isDark ? "#ffffff" : undefined,
          },
        }}
      />
    </div>
  );
}
