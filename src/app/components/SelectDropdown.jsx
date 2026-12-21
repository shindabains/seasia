"use client";

import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

export default function SelectDropdown({
    label,
    options = [],
    value,
    onChange,
    open,
    setOpen,
    className = "",
}) {
    const dropdownRef = useRef(null);

    // CLOSE WHEN CLICKING OUTSIDE
    useEffect(() => {
        function handleClickOutside(e) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setOpen(false);
            }
        }

        if (open) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [open, setOpen]);

    return (
        <div ref={dropdownRef} className={`relative ${className}`}>
            {/* Trigger */}
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                className="flex items-center justify-between gap-2 py-1.5 min-w-[100px]
                rounded-md border border-white px-3 text-sm text-white"
            >
                <span className="truncate">{value || label}</span>
                <ChevronDown
                    className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
                />
            </button>

            {/* Dropdown menu */}
            {open && (
                <ul className="absolute left-0 top-full mt-2 w-full rounded-xl bg-white shadow-lg z-[9999] max-h-[400px] overflow-y-auto">
                    {options.map((option) => (
                        <li key={option}>
                            <button
                                type="button"
                                onClick={() => {
                                    onChange(option);
                                    setOpen(false);
                                }}
                                className={`w-full text-left px-4 py-2 text-sm transition-colors
                                ${
                                    value === option
                                        ? "bg-blue-500 text-white font-medium"
                                        : "text-gray-700 hover:bg-gray-100"
                                }`}
                            >
                                {option}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
