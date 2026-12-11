"use client";

import { useEffect, useState } from "react";
import { PanditSubnav } from "@/components/PanditSubnav";
import { BookingRow } from "@/components/BookingRow";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/api";
import type { Booking } from "@/lib/types";

export default function PanditBookingsPage() {
  const { user, ready } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!ready || user?.role !== "pandit") return;
    apiRequest<Booking[]>("/bookings")
      .then(setBookings)
      .catch((requestError: unknown) => {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Could not load bookings"
        );
      })
      .finally(() => setLoading(false));
  }, [ready, user]);

  async function setStatus(id: string, status: "confirmed" | "cancelled") {
    setError("");
    try {
      const updated = await apiRequest<Booking>(`/bookings/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setBookings((prev) =>
        prev.map((booking) => (booking.id === id ? updated : booking))
      );
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Could not update booking"
      );
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <header className="mb-8">
        <h1 className="font-display text-4xl font-semibold text-ink">
          Bookings
        </h1>
        <p className="mt-2 text-ink-soft">
          Accept or decline booking requests from devotees.
        </p>
      </header>
      <PanditSubnav active="/pandit/bookings" />

      {error && <p className="mt-4 text-cinnabar">{error}</p>}
      {loading ? (
        <p className="mt-8 text-ink-soft">Loading…</p>
      ) : bookings.length === 0 ? (
        <p className="mt-8 text-ink-soft">No bookings yet.</p>
      ) : (
        <div className="mt-8 space-y-4">
          {bookings.map((b) => (
            <div key={b.id} className="space-y-2">
              <BookingRow booking={b} />
              {b.status === "pending" && (
                <div className="flex gap-2 px-1">
                  <button
                    type="button"
                    onClick={() => void setStatus(b.id, "confirmed")}
                    className="bg-leaf px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Accept
                  </button>
                  <button
                    type="button"
                    onClick={() => void setStatus(b.id, "cancelled")}
                    className="border border-line px-3 py-1.5 text-xs font-semibold text-ink-soft"
                  >
                    Decline
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
