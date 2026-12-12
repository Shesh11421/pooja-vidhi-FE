"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { roleLabel } from "@/lib/auth";

function RegisterForm() {
  const searchParams = useSearchParams();
  const { register } = useAuth();
  const [role, setRole] = useState<"user" | "pandit">(
    searchParams.get("role") === "pandit" ? "pandit" : "user"
  );
  const [registeredEmail, setRegisteredEmail] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [successDetails, setSuccessDetails] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "").trim();
    const result = await register({
      name: String(data.get("name") || ""),
      email,
      password: String(data.get("password") || ""),
      phone: String(data.get("phone") || ""),
      role,
      city: String(data.get("city") || ""),
    });
    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    setRegisteredEmail(email);
    setSuccessMessage(result.message || "Check Your Email");
    setSuccessDetails(
      result.details ||
        `We've sent a verification link to "${email}". Please check your inbox and click the link to verify your account.`
    );
  }

  if (registeredEmail) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col justify-center px-4 py-16 sm:px-6">
        <section
          aria-labelledby="check-email-title"
          className="border border-line bg-surface px-6 py-10 text-center shadow-sm sm:px-10"
        >
          <div
            aria-hidden="true"
            className="mx-auto flex size-16 items-center justify-center rounded-full bg-marigold/15 text-cinnabar"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="size-8"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5v10.5H3.75zM4.5 7.5 12 13l7.5-5.5"
              />
            </svg>
          </div>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-cinnabar">
            One last step
          </p>
          <h1
            id="check-email-title"
            className="mt-2 font-display text-3xl font-semibold text-ink"
          >
            {successMessage}
          </h1>
          <p className="mt-4 break-words text-sm leading-6 text-ink-soft">
            {successDetails}
          </p>
          <button
            type="button"
            onClick={() => setRegisteredEmail("")}
            className="mt-8 text-sm font-semibold text-cinnabar hover:underline"
          >
            Use a different email
          </button>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink">
        Create account
      </h1>
      <p className="mt-2 text-sm text-ink-soft">
        Your account will be ready as soon as you sign up.
      </p>

      <div className="mt-8 flex border border-line">
        {(["user", "pandit"] as const).map((nextRole) => (
          <button
            key={nextRole}
            type="button"
            onClick={() => setRole(nextRole)}
            className={`flex-1 py-2.5 text-sm font-semibold transition ${
              role === nextRole
                ? "bg-ink text-mist"
                : "bg-surface text-ink-soft hover:text-ink"
            }`}
          >
            {roleLabel(nextRole)}
          </button>
        ))}
      </div>

      <form onSubmit={handleRegister} className="mt-6 space-y-4">
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Full name
          </label>
          <input
            name="name"
            required
            className="mt-1.5 w-full border border-line bg-surface px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Phone
          </label>
          <input
            name="phone"
            type="tel"
            required
            className="mt-1.5 w-full border border-line bg-surface px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Email
          </label>
          <input
            name="email"
            type="email"
            required
            className="mt-1.5 w-full border border-line bg-surface px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
          />
        </div>
        {role === "pandit" && (
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
              City
            </label>
            <input
              name="city"
              required
              className="mt-1.5 w-full border border-line bg-surface px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
            />
          </div>
        )}
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Password
          </label>
          <input
            name="password"
            type="password"
            required
            minLength={8}
            className="mt-1.5 w-full border border-line bg-surface px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
          />
        </div>
        {error && <p className="text-sm font-medium text-cinnabar">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-cinnabar py-3 text-sm font-semibold text-white hover:bg-cinnabar-deep disabled:opacity-60"
        >
          {loading ? "Creating…" : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-soft">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-cinnabar">
          Login
        </Link>
      </p>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={<div className="py-24 text-center text-ink-soft">Loading…</div>}
    >
      <RegisterForm />
    </Suspense>
  );
}
