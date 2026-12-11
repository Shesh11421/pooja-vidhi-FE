"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { ROLE_HOME } from "@/lib/auth";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();
  const [error, setError] = useState(searchParams.get("error") ?? "");
  const [loading, setLoading] = useState(false);
  const resetDone = searchParams.get("reset") === "1";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "");
    const password = String(data.get("password") || "");
    const result = await login(email, password);
    setLoading(false);
    if (result.error) {
      setError(result.error);
      return;
    }

    const next = searchParams.get("next");
    if (next?.startsWith("/")) {
      router.push(next);
      return;
    }
    router.push(ROLE_HOME[result.user?.role ?? "user"]);
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink">Login</h1>
      <p className="mt-2 text-sm text-ink-soft">
        Sign in with your email and password.
      </p>

      {resetDone && (
        <p className="mt-4 border border-leaf/30 bg-leaf/10 px-3 py-2.5 text-sm font-medium text-leaf">
          Password updated. Log in with your new password.
        </p>
      )}

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Email
          </label>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="mt-1.5 w-full border border-line bg-surface px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
          />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-semibold text-cinnabar hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="mt-1.5 w-full border border-line bg-surface px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
          />
        </div>
        {error && <p className="text-sm font-medium text-cinnabar">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-cinnabar py-3 text-sm font-semibold text-white hover:bg-cinnabar-deep disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Login"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-soft">
        New here?{" "}
        <Link href="/register" className="font-semibold text-cinnabar">
          Create account
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center text-ink-soft">Loading…</div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
