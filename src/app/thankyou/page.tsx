'use client';

import { useEffect } from 'react';
import Link from 'next/link';
// @ts-ignore - icons.jsx is a valid module
import * as Icons from '../components/icons';
import * as style from '../components/primitives/common';

export default function ThankYouPage() {
  useEffect(() => {
    // Scroll to top when page loads
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Main Thank You Section */}
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20 sm:py-32 px-4 sm:px-0 flex-1">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            {/* Success Icon */}
            <div className="mb-8 flex justify-center">
              <div className="relative">
                {/* Animated checkmark circle */}
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-[#4284F4] via-[#337BFF] to-[#1fd8d8] flex items-center justify-center shadow-lg animate-pulse">
                  <svg
                    className="w-12 h-12 sm:w-16 sm:h-16 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                {/* Glow effect */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#4284F4] via-[#337BFF] to-[#1fd8d8] opacity-30 blur-xl animate-pulse"></div>
              </div>
            </div>

            {/* Thank You Heading */}
            <h1 className={`${style.gradientText.base} mb-6 text-[40px] sm:text-[52px] 2xl:text-[72px] font-black leading-tight`}>
              Thank You!
            </h1>

            {/* Success Message */}
            <div className="mb-8 space-y-4">
              <p className="text-xl sm:text-2xl text-gray-700 font-medium">
                Your message has been received successfully.
              </p>
              <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
                Our team will review your inquiry and get back to you within 24-48 hours.
                We're excited to help bring your vision to life!
              </p>
            </div>

            {/* What Happens Next Section */}
            <div className="mt-12 mb-10 bg-white/40 backdrop-blur-[15px] shadow-sm rounded-lg p-8 sm:p-10 border border-gray-200/50">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                What Happens Next?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div className="flex flex-col items-center md:items-start">
                  <div className="w-12 h-12 rounded-full bg-[#337BFF] text-white flex items-center justify-center font-bold text-xl mb-4">
                    1
                  </div>
                  <h4 className="font-bold text-lg mb-2 text-gray-900">Review</h4>
                  <p className="text-gray-600 text-sm">
                    Our team reviews your project requirements and files
                  </p>
                </div>
                <div className="flex flex-col items-center md:items-start">
                  <div className="w-12 h-12 rounded-full bg-[#337BFF] text-white flex items-center justify-center font-bold text-xl mb-4">
                    2
                  </div>
                  <h4 className="font-bold text-lg mb-2 text-gray-900">Connect</h4>
                  <p className="text-gray-600 text-sm">
                    We'll reach out via email or phone to discuss your project
                  </p>
                </div>
                <div className="flex flex-col items-center md:items-start">
                  <div className="w-12 h-12 rounded-full bg-[#337BFF] text-white flex items-center justify-center font-bold text-xl mb-4">
                    3
                  </div>
                  <h4 className="font-bold text-lg mb-2 text-gray-900">Proposal</h4>
                  <p className="text-gray-600 text-sm">
                    Receive a customized proposal tailored to your needs
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10">
              <Link
                href="/"
                className="btn bg-white text-black btn-outline hover:bg-[#337BFF] hover:text-white transition-all duration-300 flex items-center gap-2 px-8 py-4 rounded-full text-lg font-medium shadow-lg hover:shadow-xl"
              >
                <span>Back to Home</span>
                <Icons.BtnArrow className="text-primary group-hover:text-white" />
              </Link>
              <Link
                href="/contact"
                className="btn bg-[#337BFF] text-white hover:bg-[#2563eb] transition-all duration-300 flex items-center gap-2 px-8 py-4 rounded-full text-lg font-medium shadow-lg hover:shadow-xl"
              >
                <span>Contact Us Again</span>
                <Icons.BtnArrow className="text-white" />
              </Link>
            </div>

            {/* Additional Info */}
            <div className="mt-12 pt-8 border-t border-gray-300">
              <p className="text-gray-600 mb-4">
                Need immediate assistance?
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-sm">
                <a
                  href="tel:+917973257640"
                  className="text-[#337BFF] hover:text-[#2563eb] font-medium flex items-center gap-2 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +91-79-732-57640
                </a>
                <span className="hidden sm:inline text-gray-400">|</span>
                <a
                  href="mailto:info@seasiainfotech.com"
                  className="text-[#337BFF] hover:text-[#2563eb] font-medium flex items-center gap-2 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  info@seasiainfotech.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

