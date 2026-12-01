"use client";


import React, { ReactNode, useState } from "react";
import { BsEye } from "react-icons/bs";
import { FiEyeOff } from "react-icons/fi";

interface CustomInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    labelClassName?: string;
    leftIcon?: ReactNode
}

export default function CustomInput({
    label,
    error,
    type,
    leftIcon,
    className,
    labelClassName,
    ...props
}: CustomInputProps) {
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";

    return (
        <label htmlFor={props.id} className="w-full flex flex-col gap-1">
            <span className={`font-bold text-sm text-[#64748B]  flex items-center gap-2 ${labelClassName || ''}`}>
                {leftIcon}
                {label}
                {props.required && <span className="text-red-500 ml-1">*</span>}
            </span>

            <div className="relative w-full">
                <input
                    className={`w-full  bg-white border border-[#E2E8F0] rounded-[12px]
          py-2.5 px-4 pr-10 text-base focus:ring-1 focus:ring-[#8b6a2b] outline-none ${className || ''}`}

                    type={isPassword ? (showPassword ? "text" : "password") : type}
                    {...props}
                />

                {/* Toggle button */}
                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500 cursor-pointer "
                    >
                        {showPassword ? <FiEyeOff size={16} /> : <BsEye size={16} />}
                    </button>
                )}
            </div>

            {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
        </label>
    );
}