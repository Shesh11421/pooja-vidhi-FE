"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PanditSubnav } from "@/components/PanditSubnav";
import { BookingRow } from "@/components/BookingRow";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/api";
import type { Booking } from "@/lib/types";

export default function PanditDashboardPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [error, setError] = useState("");
  const shortName = user?.name?.replace(/^Pandit\s+/i, "") ?? "ji";

  useEffect(() => {
    if (!user) return;
    apiRequest<Booking[]>("/bookings?limit=5")
      .then(setBookings)
      .catch((requestError: unknown) => {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Could not load bookings"
        );
      });
  }, [user]);

  const pending = bookings.filter((b) => b.status === "pending").length;
  const confirmed = bookings.filter((b) => b.status === "confirmed").length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <header className="mb-8">
        <p className="text-sm font-medium text-leaf">Pandit portal</p>
        <h1 className="mt-1 font-display text-4xl font-semibold text-ink">
          Welcome, {shortName}
        </h1>
        <p className="mt-2 text-ink-soft">{user?.email}</p>
      </header>

      <PanditSubnav active="/pandit" />

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Pending requests", value: String(pending) },
          { label: "Upcoming", value: String(confirmed) },
          { label: "Total shown", value: String(bookings.length) },
        ].map((stat) => (
          <div key={stat.label} className="border border-line bg-surface p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink/50">
              {stat.label}
            </p>
            <p className="mt-2 font-display text-3xl font-semibold text-ink">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Recent bookings
        </h2>
        <Link
          href="/pandit/bookings"
          className="text-sm font-semibold text-cinnabar hover:underline"
        >
          View all →
        </Link>
      </div>
      <div className="mt-6 space-y-4">
        {error && <p className="text-sm text-cinnabar">{error}</p>}
        {bookings.length === 0 ? (
          <p className="text-sm text-ink-soft">No bookings yet.</p>
        ) : (
          bookings.slice(0, 2).map((b) => (
            <BookingRow key={b.id} booking={b} />
          ))
        )}
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="border border-line bg-surface p-6">
          <h2 className="font-display text-xl font-semibold text-ink">
            Your details
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-wider text-ink/50">
                Name
              </dt>
              <dd className="mt-0.5 text-ink">{user?.name}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-ink/50">
                Email
              </dt>
              <dd className="mt-0.5 text-ink">{user?.email}</dd>
            </div>
          </dl>
          <Link
            href="/pandit/profile"
            className="mt-5 inline-block text-sm font-semibold text-cinnabar hover:underline"
          >
            Edit full profile →
          </Link>
        </div>

        <div className="border border-line bg-ink p-8 text-mist">
          <h2 className="font-display text-xl font-semibold">Need a new pooja?</h2>
          <p className="mt-2 max-w-lg text-sm text-mist/75">
            If a ritual isn’t in the catalog, send a request. Admin can add it
            for everyone.
          </p>
          <Link
            href="/pandit/request-pooja"
            className="mt-5 inline-block bg-marigold px-5 py-2.5 text-sm font-semibold text-ink"
          >
            Request a pooja
          </Link>
        </div>
      </div>
    </div>
  );
}
