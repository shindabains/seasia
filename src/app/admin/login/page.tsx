"use client"
import { useEffect, useState } from 'react';
import LoginForm from '../../components/admin/LoginForm';

export default function AdminLogin() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-sky-50 via-white to-blue-100">
      {/* Floating background orbs */}
      <div className="pointer-events-none absolute -top-10 -left-6 h-24 w-24 rounded-full bg-blue-200/40 blur-2 transition-transform duration-500 ease-out hover:scale-110 hover:-translate-y-1" />
      <div className="pointer-events-none absolute bottom-6 -right-10 h-28 w-28 rounded-full bg-sky-200/40 blur-2 transition-transform duration-500 ease-out hover:scale-110 hover:translate-y-1" />
      <div className="pointer-events-none absolute top-1/2 left-[-40px] h-20 w-20 rounded-full bg-blue-300/25 blur-[3px] transition-transform duration-500 ease-out hover:scale-110 hover:translate-x-1" />

      <div
        className={`relative z-10 w-full max-w-md bg-white/95 rounded-2xl border-2 border-blue-200/55 shadow-[0_18px_40px_rgba(15,23,42,0.08)] overflow-hidden transition-all duration-700 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
      >
        {/* Header - matches admin dashboards/stats theme */}
        <div className="bg-gradient-to-r from-blue-50 via-white to-purple-50 border-b border-gray-100 px-6 py-5">
          <div className="flex flex-col items-center text-center gap-2">
            <div className="h-1 w-1 rounded-full bg-blue-500 animate-pulse" />
            <h2 className="text-xl font-medium text-gray-900 tracking-tight">
              Admin <span className="text-blue-600">Login</span>
            </h2>
            <p className="text-gray-600 text-sm max-w-xs">
              Sign in to access <br /> your content, insights, and management tools.
            </p>
          </div>
        </div>

        {/* Content - glassy background similar to dashboard stat sections */}
        <div className="px-6 py-8 bg-gradient-to-b from-white to-gray-50/40">
          <div className="max-w-sm mx-auto w-full">
            <div className="rounded-lg border border-gray-100 bg-white/95 px-6 py-7 ">
              <LoginForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
