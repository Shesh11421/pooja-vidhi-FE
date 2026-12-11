"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/api";
import type { Pandit, Pooja } from "@/lib/types";

type Props = {
  pandit: Pandit;
  poojas: Pooja[];
  defaultPoojaSlug?: string;
  defaultName?: string;
};

export function BookingForm({
  pandit,
  poojas,
  defaultPoojaSlug,
  defaultName,
}: Props) {
  const router = useRouter();
  const { user } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    pooja: defaultPoojaSlug ?? poojas[0]?.slug ?? "",
    date: "",
    time: "09:00",
    name: defaultName ?? "",
    phone: "",
    address: "",
    notes: "",
  });

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!user) {
      router.push("/login?next=/book/" + pandit.id);
      return;
    }
    const selected = poojas.find((p) => p.slug === form.pooja);
    if (!selected) {
      setError("Choose a pooja from the catalog.");
      return;
    }

    setLoading(true);
    try {
      await apiRequest("/bookings", {
        method: "POST",
        body: JSON.stringify({
          panditId: pandit.id,
          poojaSlug: selected.slug,
          contactName: form.name.trim(),
          contactPhone: form.phone.trim(),
          date: form.date,
          time: form.time,
          address: form.address.trim(),
          notes: form.notes.trim(),
        }),
      });
      setSubmitted(true);
      setTimeout(() => router.push("/bookings"), 1600);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Could not create the booking"
      );
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="border border-leaf/30 bg-surface p-8 text-center animate-rise">
        <p className="font-display text-2xl font-semibold text-leaf">
          Booking requested
        </p>
        <p className="mt-2 text-sm text-ink-soft">
          {pandit.name} will confirm shortly. Redirecting to your bookings…
        </p>
      </div>
    );
  }

  const selected = poojas.find((p) => p.slug === form.pooja);
  const amount = selected?.basePrice ?? pandit.priceFrom;

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 border border-line bg-surface p-6 sm:p-8"
    >
      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
          Pooja
        </label>
        <select
          required
          value={form.pooja}
          onChange={(e) => update("pooja", e.target.value)}
          className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
        >
          {poojas.map((p) => (
            <option key={p.id} value={p.slug}>
              {p.name} — ₹{p.basePrice.toLocaleString("en-IN")}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Date
          </label>
          <input
            type="date"
            required
            value={form.date}
            onChange={(e) => update("date", e.target.value)}
            className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Time
          </label>
          <input
            type="time"
            required
            value={form.time}
            onChange={(e) => update("time", e.target.value)}
            className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Your name
          </label>
          <input
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Phone
          </label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
          Address
        </label>
        <textarea
          required
          rows={3}
          value={form.address}
          onChange={(e) => update("address", e.target.value)}
          className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
        />
      </div>

      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
          Notes (optional)
        </label>
        <textarea
          rows={2}
          value={form.notes}
          onChange={(e) => update("notes", e.target.value)}
          placeholder="Samagri needed, gotra, language preference…"
          className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
        />
      </div>

      {error && <p className="text-sm font-medium text-cinnabar">{error}</p>}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <p className="text-sm text-ink-soft">
          Estimated{" "}
          <span className="font-semibold text-ink">
            ₹{amount.toLocaleString("en-IN")}
          </span>
          <span className="ml-2 text-xs">(pay offline after pooja)</span>
        </p>
        <button
          type="submit"
          disabled={loading}
          className="bg-cinnabar px-6 py-3 text-sm font-semibold text-white transition hover:bg-cinnabar-deep disabled:opacity-60"
        >
          {loading ? "Saving…" : "Request booking"}
        </button>
      </div>
    </form>
  );
}
