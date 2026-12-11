"use client";

import Link from "next/link";
import { AdminSubnav } from "@/components/AdminSubnav";
import { useAuth } from "@/context/AuthContext";
import { useCatalog } from "@/context/CatalogContext";
import { usePandits } from "@/context/PanditsContext";
import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import type { Booking } from "@/lib/types";

export default function AdminDashboardPage() {
  const { user, ready } = useAuth();
  const { catalog, pendingCount, error: catalogError } = useCatalog();
  const { pandits } = usePandits();
  const [bookingCount, setBookingCount] = useState(0);
  const [bookingError, setBookingError] = useState("");
  const available = pandits.filter((p) => p.available).length;

  useEffect(() => {
    if (!ready || user?.role !== "admin") return;
    apiRequest<Booking[]>("/bookings")
      .then((bookings) => setBookingCount(bookings.length))
      .catch((requestError: unknown) => {
        setBookingError(
          requestError instanceof Error
            ? requestError.message
            : "Could not load booking count"
        );
      });
  }, [ready, user]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <header className="mb-8">
        <p className="text-sm font-medium text-cinnabar">Admin console</p>
        <h1 className="mt-1 font-display text-4xl font-semibold text-ink">
          Welcome, {user?.name ?? "Admin"}
        </h1>
        <p className="mt-2 text-ink-soft">
          Platform control — poojas, pandits, and bookings.
        </p>
      </header>

      <AdminSubnav active="/admin" />

      {(catalogError || bookingError) && (
        <p className="mt-6 border border-cinnabar/30 bg-cinnabar/5 px-4 py-3 text-sm text-cinnabar">
          API error: {catalogError || bookingError}
        </p>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Poojas listed",
            value: String(catalog.length),
            href: "/admin/poojas",
          },
          {
            label: "Pending requests",
            value: String(pendingCount),
            href: "/admin/pooja-requests",
          },
          {
            label: "Available pandits",
            value: String(available),
            href: "/admin/pandits",
          },
          {
            label: "Bookings",
            value: String(bookingCount),
            href: "/admin/bookings",
          },
        ].map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="border border-line bg-surface p-5 transition hover:border-cinnabar/40"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-ink/50">
              {stat.label}
            </p>
            <p className="mt-2 font-display text-3xl font-semibold text-ink">
              {stat.value}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <section className="border border-line bg-surface p-6">
          <h2 className="font-display text-xl font-semibold text-ink">
            Quick actions
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link
                href="/admin/poojas"
                className="font-medium text-cinnabar hover:underline"
              >
                Add / edit pooja catalog →
              </Link>
            </li>
            <li>
              <Link
                href="/admin/pooja-requests"
                className="font-medium text-cinnabar hover:underline"
              >
                Review pandit pooja requests
                {pendingCount > 0 ? ` (${pendingCount})` : ""} →
              </Link>
            </li>
            <li>
              <Link
                href="/admin/pandits"
                className="font-medium text-cinnabar hover:underline"
              >
                Approve or suspend pandits →
              </Link>
            </li>
          </ul>
        </section>
        <section className="border border-line bg-ink p-6 text-mist">
          <h2 className="font-display text-xl font-semibold">Access control</h2>
          <p className="mt-3 text-sm leading-relaxed text-mist/75">
            Devotees and pandits register on the site. Grant admin access
            directly in MongoDB:{" "}
            <code className="text-marigold text-xs">
              {
                'db.users.updateOne({ email: "you@mail.com" }, { $set: { role: "admin" } })'
              }
            </code>
          </p>
        </section>
      </div>
    </div>
  );
}
