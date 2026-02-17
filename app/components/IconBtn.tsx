"use client"
import React from "react";

export default function IconBtn({
    children,
    active = false,
    disabled = false,
    onClick,
}: {
    children: React.ReactNode;
    active?: boolean;
    disabled?: boolean;
    onClick?: () => void;
}) {
    return (
        <button
            onClick={disabled ? undefined : onClick}
            disabled={disabled}
            className={`
                w-8 h-8 border rounded-[3px]
                flex items-center justify-center text-xs transition
                ${active
                    ? "bg-blue-900 text-white border-blue-900"
                    : "border-gray-300"
                }
                ${!disabled && !active ? "hover:bg-gray-100" : ""}
                ${disabled ? "opacity-50 cursor-not-allowed" : ""}
            `}
        >
            {children}
        </button>
    );
}
