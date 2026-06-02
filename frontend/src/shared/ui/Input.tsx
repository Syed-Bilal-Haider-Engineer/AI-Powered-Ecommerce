"use client";

import { InputHTMLAttributes, forwardRef } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className="mb-5">
        {label && (
          <label className="mb-2 block text-sm font-semibold text-neutral-700">
            {label}
          </label>
        )}
        <input
          ref={ref}
          {...props}
          className={`
            w-full rounded-xl border border-neutral-200 bg-white px-4 py-3
            text-sm text-neutral-900 outline-none transition-all
            placeholder:text-neutral-400 focus:border-neutral-400
            focus:ring-2 focus:ring-neutral-100
            ${error ? "border-red-400 focus:border-red-400" : ""}
            ${className}
          `}
        />
        {error && (
          <p className="mt-1.5 text-xs font-medium text-red-500">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;