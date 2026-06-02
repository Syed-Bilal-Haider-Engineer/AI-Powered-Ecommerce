"use client";

import { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "outline" | "danger" | "ghost";
type Size = "sm" | "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
  variant?: Variant;
  size?: Size;
};

const variantClasses: Record<Variant, string> = {
  primary: "bg-neutral-900 text-white hover:bg-black",
  outline: "border border-neutral-300 text-neutral-700 hover:bg-neutral-50",
  danger: "bg-red-50 text-red-600 hover:bg-red-100",
  ghost: "text-neutral-600 hover:bg-neutral-100",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-8 px-3 text-xs",
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-7 text-base",
};

export default function Button({
  children,
  loading,
  className = "",
  disabled,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2 rounded-xl font-semibold
        transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50
        ${variantClasses[variant]} ${sizeClasses[size]} ${className}
      `}
      {...props}
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}

export { Button };