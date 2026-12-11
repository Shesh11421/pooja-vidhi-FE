"use client";

import { useEffect, useState } from "react";
import { BookingRow } from "@/components/BookingRow";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/api";
import type { Booking } from "@/lib/types";

export default function BookingsPage() {
  const { user, ready } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!ready || user?.role !== "user") return;
    apiRequest<Booking[]>("/bookings")
      .then(setBookings)
      .catch((requestError: unknown) => {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Could not load bookings"
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, [ready, user]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <header className="mb-8">
        <h1 className="font-display text-4xl font-semibold text-ink">
          My bookings
        </h1>
        <p className="mt-2 text-ink-soft">
          Requests you placed with pandits. Payment is offline after the pooja.
        </p>
      </header>
      {loading ? (
        <p className="text-ink-soft">Loading…</p>
      ) : error ? (
        <p className="text-cinnabar">{error}</p>
      ) : bookings.length === 0 ? (
        <p className="text-ink-soft">No bookings yet.</p>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <BookingRow key={b.id} booking={b} />
          ))}
        </div>
      )}
    </div>
  );
}
