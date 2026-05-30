"use client";

import { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export default function Input({
  label,
  error,
  className = "",
  ...props
}: InputProps) {
  return (
    <div className="mb-5">
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
      </label>

      <input
        {...props}
        className={`
          w-full rounded-xl border border-gray-200
          bg-white px-4 py-3 text-sm text-gray-900
          outline-none transition-all
          placeholder:text-gray-400
          focus:border-neutral-400
          focus:ring-2 focus:ring-neutral-200
          ${error ? "border-red-400" : ""}
          ${className}
        `}
      />

      {error && (
        <p className="mt-2 text-xs font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}