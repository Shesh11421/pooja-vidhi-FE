"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import PasswordInput from "@/components/PasswordInput";
import { useAuth } from "@/context/AuthContext";

export default function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { resetPassword } = useAuth();
  const token = searchParams.get("token");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleReset(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const data = new FormData(e.currentTarget);
    const newPassword = String(data.get("newPassword") || "");
    const confirmPassword = String(data.get("confirmPassword") || "");

    if (!token) {
      setError("This password reset link is missing its token.");
      return;
    }
    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    const result = await resetPassword(token, newPassword);
    setLoading(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    setSuccess(true);
  }

  if (success) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16 sm:px-6">
        <h1 className="font-display text-3xl font-semibold text-ink">
          Password reset successful
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          Your new password has been saved. You can now log in.
        </p>
        <button
          type="button"
          onClick={() => router.push("/login?reset=1")}
          className="mt-8 bg-cinnabar py-3 text-sm font-semibold text-white hover:bg-cinnabar-deep"
        >
          Go to login
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink">
        Reset password
      </h1>
      <p className="mt-2 text-sm text-ink-soft">
        Enter and confirm your new password.
      </p>
      {!token && (
        <p className="mt-4 text-sm font-medium text-cinnabar">
          This password reset link is missing its token.
        </p>
      )}

      <form onSubmit={handleReset} className="mt-8 space-y-4">
        <PasswordInput
          name="newPassword"
          label="New password"
          autoComplete="new-password"
          minLength={8}
        />
        <PasswordInput
          name="confirmPassword"
          label="Confirm password"
          autoComplete="new-password"
          minLength={8}
        />
        {error && <p className="text-sm font-medium text-cinnabar">{error}</p>}
        <button
          type="submit"
          disabled={loading || !token}
          className="w-full bg-cinnabar py-3 text-sm font-semibold text-white hover:bg-cinnabar-deep disabled:opacity-60"
        >
          {loading ? "Resetting…" : "Reset password"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-soft">
        <Link href="/login" className="font-semibold text-cinnabar">
          Back to login
        </Link>
      </p>
    </div>
  );
}
