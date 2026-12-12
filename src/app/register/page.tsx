"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { roleLabel } from "@/lib/auth";

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { register } = useAuth();
  const [role, setRole] = useState<"user" | "pandit">(
    searchParams.get("role") === "pandit" ? "pandit" : "user"
  );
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

    const params = new URLSearchParams({ email });
    if (result.message) params.set("message", result.message);
    if (result.details) params.set("details", result.details);
    router.push(`/verify-email?${params.toString()}`);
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
