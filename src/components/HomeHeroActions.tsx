"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export function HomeHeroActions() {
  const { user, ready } = useAuth();

  if (!ready) return <div className="mt-8 h-11" />;

  if (user?.role === "pandit") {
    return (
      <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
        <Link
          href="/pandit"
          className="bg-marigold px-6 py-3 text-sm font-semibold text-ink transition hover:bg-marigold-soft"
        >
          Open dashboard
        </Link>
        <Link
          href="/pandit/profile"
          className="border border-mist/40 px-6 py-3 text-sm font-semibold text-mist transition hover:bg-mist/10"
        >
          My details
        </Link>
      </div>
    );
  }

  if (user?.role === "admin") {
    return (
      <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
        <Link
          href="/admin"
          className="bg-marigold px-6 py-3 text-sm font-semibold text-ink transition hover:bg-marigold-soft"
        >
          Admin console
        </Link>
        <Link
          href="/admin/bookings"
          className="border border-mist/40 px-6 py-3 text-sm font-semibold text-mist transition hover:bg-mist/10"
        >
          All bookings
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
      <Link
        href="/poojas"
        className="bg-marigold px-6 py-3 text-sm font-semibold text-ink transition hover:bg-marigold-soft"
      >
        Browse poojas
      </Link>
      <Link
        href={user ? "/bookings" : "/register?role=pandit"}
        className="border border-mist/40 px-6 py-3 text-sm font-semibold text-mist transition hover:bg-mist/10"
      >
        {user ? "My bookings" : "Join as pandit"}
      </Link>
    </div>
  );
}
