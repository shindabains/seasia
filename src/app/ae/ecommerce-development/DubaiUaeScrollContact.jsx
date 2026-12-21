"use client";

import { useEffect, useState } from "react";
import { Arrow } from "@/app/components/icons/home";

const FORM_ID = "consultation-form";

export default function DubaiUaeScrollContact() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const challenge = document.getElementById("challenge");
    const cta = document.getElementById("get-started");
    if (!challenge || !cta) return;

    let challengeOnScreen = false;
    let passedChallenge = false;
    let ctaOnScreen = false;

    const sync = () => {
      setVisible((challengeOnScreen || passedChallenge) && !ctaOnScreen);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const { top, bottom } = entry.boundingClientRect;
          if (entry.target === challenge) {
            challengeOnScreen = entry.isIntersecting;
            passedChallenge = bottom <= 0;
            if (top >= window.innerHeight) passedChallenge = false;
          }
          if (entry.target === cta) {
            ctaOnScreen = entry.isIntersecting;
          }
        }
        sync();
      },
      { threshold: 0 },
    );

    observer.observe(challenge);
    observer.observe(cta);
    return () => observer.disconnect();
  }, []);

  const scrollToForm = () => {
    const form = document.getElementById(FORM_ID);
    if (!form) return;

    const header = document.querySelector(".dubai-uae-header");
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
        className="flex w-60 items-center justify-center gap-2 rounded-[50px] bg-[#F0B429] px-10 py-3 text-[#1A1408] shadow-lg transition-all duration-300 hover:bg-[#e0a520] [&_svg_path]:fill-[#1A1408]"
      >
        <Arrow className="mr-2" />
        <span>Contact Us</span>
      </button>
    </div>
  );
}
