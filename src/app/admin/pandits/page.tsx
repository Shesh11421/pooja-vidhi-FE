"use client";

import { useState } from "react";
import { AdminSubnav } from "@/components/AdminSubnav";
import { usePandits } from "@/context/PanditsContext";

export default function AdminPanditsPage() {
  const { pandits, ready, toggleApproved } = usePandits();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function toggle(id: string, currentlyApproved: boolean) {
    setError("");
    setBusy(id);
    const result = await toggleApproved(id, !currentlyApproved);
    setBusy(null);
    if (result.error) setError(result.error);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <header className="mb-8">
        <h1 className="font-display text-4xl font-semibold text-ink">
          Manage pandits
        </h1>
        <p className="mt-2 text-ink-soft">
          Approve listings and control who appears in search.
        </p>
      </header>
      <AdminSubnav active="/admin/pandits" />

      {error && <p className="mt-4 text-cinnabar">{error}</p>}
      {!ready ? (
        <p className="mt-8 text-ink-soft">Loading…</p>
      ) : (
        <ul className="mt-8 divide-y divide-line border border-line bg-surface">
          {pandits.map((p) => (
            <li
              key={p.id}
              className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
            >
              <div>
                <p className="font-semibold text-ink">{p.name}</p>
                <p className="text-sm text-ink-soft">
                  {p.city} · ★ {p.rating} ·{" "}
                  {p.available ? "Available" : "Unavailable"}
                </p>
              </div>
              <button
                type="button"
                disabled={busy === p.id}
                onClick={() => void toggle(p.id, p.available)}
                className={`px-4 py-2 text-xs font-semibold disabled:opacity-50 ${
                  p.available
                    ? "bg-leaf text-white"
                    : "border border-line text-ink-soft"
                }`}
              >
                {p.available ? "Approved" : "Suspended"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
