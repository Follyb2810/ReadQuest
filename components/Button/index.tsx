"use client";

import React, { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "danger" | "danger-outline";

type Size = "sm" | "md" | "lg";

interface ButtonProps {
  children?: ReactNode;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  variant?: Variant;
  size?: Size;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
}

export default function AppButton({
  children,
  icon,
  iconPosition = "left",
  loading = false,
  disabled = false,
  fullWidth = false,
  variant = "primary",
  size = "md",
  onClick,
  type = "button",
  className,
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const isIconOnly = !!icon && !children;

  const sizeStyles: Record<Size, string> = {
    sm: isIconOnly ? "h-10 w-10" : "h-10 px-4 text-sm",
    md: isIconOnly ? "h-[52px] w-[52px]" : "h-[52px] px-6 text-base",
    lg: isIconOnly ? "h-[60px] w-[60px]" : "h-[60px] px-8 text-lg",
  };

  const variantStyles: Record<Variant, string> = {
    primary: isDisabled
      ? "bg-mba-235 border-mba-240 text-white"
      : "bg-mba-100 border-mba-140 text-white hover:bg-mba-105",

    secondary: isDisabled
      ? "bg-gray-200 border-gray-300 text-gray-400"
      : "bg-white border-gray-300 text-black hover:bg-gray-100",

    danger: isDisabled
      ? "bg-red-300 border-red-300 text-white"
      : "bg-red-600 border-red-600 text-white hover:bg-red-700",

    "danger-outline": isDisabled
      ? "bg-red-50 border-red-200 text-red-300"
      : "bg-white border-red-600 text-red-600 hover:bg-red-50",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={cn(
        "inline-flex items-center justify-center gap-2",
        "rounded-[30px]",
        "border",
        "font-medium",
        "transition-all duration-200",

        !isIconOnly && fullWidth ? "w-full" : "w-fit",

        sizeStyles[size],
        variantStyles[variant],

        isDisabled ? "cursor-not-allowed opacity-80" : "cursor-pointer",
        className,
      )}
    >
      {loading ? (
        <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
          <circle
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
            className="opacity-25"
          />

          <path
            fill="currentColor"
            className="opacity-75"
            d="M4 12a8 8 0 018-8V0C5.3 0 0 5.3 0 12h4z"
          />
        </svg>
      ) : (
        <>
          {icon && iconPosition === "left" && icon}

          {children && <span>{children}</span>}

          {icon && iconPosition === "right" && icon}
        </>
      )}
    </button>
  );
}
