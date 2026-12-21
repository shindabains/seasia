"use client"
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Arrow } from "./icons/home";

export default function Contactus() {
    const [showContactButton, setShowContactButton] = useState(false);
    const pathname = usePathname();

  useEffect(() => {
    // Function to handle scroll events
    const handleScroll = () => {
      // Show button when scrolled more than 100px
      if (window.scrollY > 100) {
        setShowContactButton(true);
      } else {
        setShowContactButton(false);
      }
    };

    // Call handleScroll on mount to set initial state
    handleScroll();

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);

    // Clean up event listener on component unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (pathname === "/contact") {
    return null;
  }

  const isUsHealthcare =
    pathname === "/us/healthcare-software-development" ||
    pathname?.startsWith("/us/healthcare-software-development/") ||
    pathname === "/lp/healthcare/usa/thankyou" ||
    pathname === "/ae/healthcare-software-development" ||
    pathname?.startsWith("/ae/healthcare-software-development/") ||
    pathname === "/lp/healthcare/uae/thankyou" ||
    pathname === "/lp/ecommerce/uae/thankyou" ||
    pathname === "/lp/ecommerce/usa/thankyou";

  const isAeEcommerce =
    pathname === "/ae/ecommerce-development" ||
    pathname?.startsWith("/ae/ecommerce-development/");

  if (isUsHealthcare || isAeEcommerce) {
    return null;
  }

  const isUsEcommerce =
    pathname === "/us/ecommerce-development" ||
    pathname?.startsWith("/us/ecommerce-development/");

  return (
   <div className={`global-contact-us fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 md:hidden transition-all duration-500 ease-in-out ${showContactButton ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <Link
          href="/contact"
          className={`rounded-[50px] w-60 px-10 py-3 shadow-lg transition-all duration-300 flex items-center justify-center gap-2 ${
            isUsEcommerce
              ? "bg-[#2563EB] text-white hover:bg-[#1d4ed8]"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          <Arrow className="mr-2 text-white" />
          <span>Contact Us</span>
        </Link>
      </div>
  );
}
