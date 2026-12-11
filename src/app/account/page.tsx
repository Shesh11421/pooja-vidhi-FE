"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { roleLabel } from "@/lib/auth";

export default function AccountPage() {
  const { user, ready } = useAuth();

  if (!ready) {
    return (
      <div className="py-24 text-center text-ink-soft">Loading…</div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <p className="text-ink-soft">Please log in to view your profile.</p>
        <Link
          href="/login?next=/account"
          className="mt-4 inline-block font-semibold text-cinnabar"
        >
          Login
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-14 sm:px-6">
      <h1 className="font-display text-4xl font-semibold text-ink">
        My profile
      </h1>
      <p className="mt-2 text-ink-soft">Your account details on Pooja Vidhi.</p>

      <div className="mt-8 space-y-4 border border-line bg-surface p-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Name
          </p>
          <p className="mt-1 text-ink">{user.name}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Email
          </p>
          <p className="mt-1 text-ink">{user.email}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Role
          </p>
          <p className="mt-1 text-ink">{roleLabel(user.role)}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-4">
        <Link
          href="/change-password"
          className="text-sm font-semibold text-cinnabar hover:underline"
        >
          Change password →
        </Link>
        {user.role === "user" && (
          <Link
            href="/bookings"
            className="text-sm font-semibold text-cinnabar hover:underline"
          >
            My bookings →
          </Link>
        )}
      </div>
    </div>
  );
}
