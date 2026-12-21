"use client";

import { useEffect, useState } from "react";
import { Arrow } from "@/app/components/icons/home";

const FORM_ID = "consultation-form";

export default function UsaHealthcareScrollContact() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const capability = document.getElementById("capabilities");
    const cta = document.getElementById("get-started");
    if (!capability || !cta) return;

    let capabilityOnScreen = false;
    let passedCapability = false;
    let ctaOnScreen = false;

    const sync = () => {
      setVisible((capabilityOnScreen || passedCapability) && !ctaOnScreen);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const { top, bottom } = entry.boundingClientRect;
          if (entry.target === capability) {
            capabilityOnScreen = entry.isIntersecting;
            passedCapability = bottom <= 0;
            if (top >= window.innerHeight) passedCapability = false;
          }
          if (entry.target === cta) {
            ctaOnScreen = entry.isIntersecting;
          }
        }
        sync();
      },
      { threshold: 0 },
    );

    observer.observe(capability);
    observer.observe(cta);
    return () => observer.disconnect();
  }, []);

  const scrollToForm = () => {
    const form = document.getElementById(FORM_ID);
    if (!form) return;

    const header = document.querySelector(".usa-healthcare-header");
    const headerHeight = header?.getBoundingClientRect().height ?? 0;
    const top = form.getBoundingClientRect().top + window.scrollY - headerHeight - 12;

    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  return (
    <div
      className={`fixed bottom-6 left-1/2 z-50 w-max -translate-x-1/2 transition-all duration-500 ease-in-out md:hidden ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-10 opacity-0"
      }`}
    >
      <button
        type="button"
        onClick={scrollToForm}
        className="flex w-60 items-center justify-center gap-2 rounded-[50px] bg-[#0d9488] px-10 py-3 text-white shadow-lg transition-all duration-300 hover:bg-[#0b7d73]"
      >
        <Arrow className="mr-2 text-white" />
        <span>Contact Us</span>
      </button>
    </div>
  );
}
