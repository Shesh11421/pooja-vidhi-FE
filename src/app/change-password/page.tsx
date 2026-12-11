"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function ChangePasswordPage() {
  const router = useRouter();
  const { user, ready, changePassword } = useAuth();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!ready) return;
    if (!user) router.replace("/login?next=/change-password");
  }, [ready, user, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (next.length < 8) {
      setError("New password must be at least 8 characters.");
      return;
    }
    if (next !== confirm) {
      setError("New passwords do not match.");
      return;
    }
    setLoading(true);
    const result = await changePassword(current, next);
    setLoading(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    setSuccess("Password changed successfully.");
    setCurrent("");
    setNext("");
    setConfirm("");
  }

  if (!ready || !user) {
    return (
      <div className="py-24 text-center text-ink-soft">Loading…</div>
    );
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink">
        Change password
      </h1>
      <p className="mt-2 text-sm text-ink-soft">
        Signed in as <span className="font-medium text-ink">{user.email}</span>
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Current password
          </label>
          <input
            type="password"
            required
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
            className="mt-1.5 w-full border border-line bg-surface px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            New password
          </label>
          <input
            type="password"
            required
            minLength={8}
            value={next}
            onChange={(e) => setNext(e.target.value)}
            className="mt-1.5 w-full border border-line bg-surface px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Confirm new password
          </label>
          <input
            type="password"
            required
            minLength={8}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="mt-1.5 w-full border border-line bg-surface px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
          />
        </div>
        {error && <p className="text-sm font-medium text-cinnabar">{error}</p>}
        {success && <p className="text-sm font-medium text-leaf">{success}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-cinnabar py-3 text-sm font-semibold text-white hover:bg-cinnabar-deep disabled:opacity-60"
        >
          {loading ? "Updating…" : "Update password"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-soft">
        <Link href="/" className="font-semibold text-cinnabar">
          Back home
        </Link>
      </p>
    </div>
  );
}
