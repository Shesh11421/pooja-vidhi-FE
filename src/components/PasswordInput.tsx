"use client";

import { useState } from "react";

type PasswordInputProps = {
  name: string;
  label?: string;
  autoComplete?: string;
  minLength?: number;
  required?: boolean;
};

export default function PasswordInput({
  name,
  label,
  autoComplete,
  minLength,
  required = true,
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div>
      {label && (
        <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
          {label}
        </label>
      )}
      <div className="relative mt-1.5">
        <input
          name={name}
          type={showPassword ? "text" : "password"}
          required={required}
          minLength={minLength}
          autoComplete={autoComplete}
          className="w-full border border-line bg-surface px-3 py-2.5 pr-11 text-sm outline-none focus:border-cinnabar"
        />
        <button
          type="button"
          onClick={() => setShowPassword((visible) => !visible)}
          className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-ink-soft/70 hover:text-cinnabar focus-visible:outline-none"
          aria-label={showPassword ? "Hide password" : "Show password"}
          aria-pressed={showPassword}
        >
          {showPassword ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
            >
              <path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z" />
              <circle cx="12" cy="12" r="2.5" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
            >
              <path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z" />
              <circle cx="12" cy="12" r="2.5" />
              <path d="M4 4l16 16" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
