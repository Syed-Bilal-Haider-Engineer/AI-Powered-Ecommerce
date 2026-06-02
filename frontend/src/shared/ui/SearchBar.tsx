"use client";

import { Search, Loader2, X } from "lucide-react";
import Button from "./Button";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  isDebouncing?: boolean;
  actions?: React.ReactNode;
  className?: string;
}

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search…",
  isDebouncing = false,
  actions,
  className = "",
}: SearchBarProps) {
  return (
    <div
      className={`flex w-full items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm ${className}`}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 transition-colors focus-within:border-neutral-400 focus-within:bg-white">
        {isDebouncing ? (
          <Loader2 size={15} className="shrink-0 animate-spin text-neutral-400" aria-hidden="true" />
        ) : (
          <Search size={15} className="shrink-0 text-neutral-400" aria-hidden="true" />
        )}

        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className="min-w-0 flex-1 bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
        />

        {value && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onChange("")}
            aria-label="Clear search"
            className="shrink-0 !h-6 !px-1 text-neutral-400 hover:text-neutral-600"
          >
            <X size={13} />
          </Button>
        )}
      </div>

      {actions && (
        <div className="flex shrink-0 items-center gap-2">{actions}</div>
      )}
    </div>
  );
}