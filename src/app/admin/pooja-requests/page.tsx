"use client";

import { useState } from "react";
import { AdminSubnav } from "@/components/AdminSubnav";
import { useCatalog } from "@/context/CatalogContext";

export default function AdminPoojaRequestsPage() {
  const { requests, approveRequest, rejectRequest, pendingCount } =
    useCatalog();
  const [note, setNote] = useState<Record<string, string>>({});
  const [flash, setFlash] = useState("");

  async function onApprove(id: string) {
    const res = await approveRequest(id);
    setFlash(
      res.error
        ? res.error
        : "Request approved — pooja added to catalog."
    );
    setTimeout(() => setFlash(""), 2500);
  }

  async function onReject(id: string) {
    const res = await rejectRequest(id, note[id]);
    setFlash(res.error ? res.error : "Request rejected.");
    setTimeout(() => setFlash(""), 2500);
  }

  const pending = requests.filter((r) => r.status === "pending");
  const history = requests.filter((r) => r.status !== "pending");

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <header className="mb-8">
        <h1 className="font-display text-4xl font-semibold text-ink">
          Pooja requests
        </h1>
        <p className="mt-2 text-ink-soft">
          Pandits ask to add a new ritual — approve to publish, or reject with a
          note.
        </p>
      </header>
      <AdminSubnav active="/admin/pooja-requests" />

      {flash && (
        <p className="mt-4 text-sm font-medium text-leaf animate-rise">{flash}</p>
      )}

      <h2 className="mt-8 font-display text-xl font-semibold text-ink">
        Pending ({pendingCount})
      </h2>
      {pending.length === 0 ? (
        <p className="mt-4 text-sm text-ink-soft">No pending requests.</p>
      ) : (
        <ul className="mt-4 space-y-4">
          {pending.map((r) => (
            <li key={r.id} className="border border-line bg-surface p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-semibold text-ink">
                    {r.name}
                  </p>
                  <p className="text-sm text-ink-soft">{r.nameHi}</p>
                  <p className="mt-2 text-sm text-ink-soft">
                    {r.category} · {r.duration} · ₹
                    {r.basePrice.toLocaleString("en-IN")}
                  </p>
                </div>
                <p className="text-xs text-ink/50">
                  From {r.requestedByName}
                  <br />
                  {r.requestedByEmail}
                </p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {r.description}
              </p>
              <input
                value={note[r.id] ?? ""}
                onChange={(e) =>
                  setNote((prev) => ({ ...prev, [r.id]: e.target.value }))
                }
                placeholder="Optional note if rejecting"
                className="mt-4 w-full max-w-md border border-line bg-mist px-3 py-2 text-sm outline-none focus:border-cinnabar"
              />
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onApprove(r.id)}
                  className="bg-leaf px-4 py-2 text-sm font-semibold text-white"
                >
                  Approve & publish
                </button>
                <button
                  type="button"
                  onClick={() => onReject(r.id)}
                  className="border border-line px-4 py-2 text-sm font-semibold text-ink-soft"
                >
                  Reject
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {history.length > 0 && (
        <>
          <h2 className="mt-12 font-display text-xl font-semibold text-ink">
            History
          </h2>
          <ul className="mt-4 divide-y divide-line border border-line bg-surface">
            {history.map((r) => (
              <li
                key={r.id}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
              >
                <div>
                  <p className="font-semibold text-ink">{r.name}</p>
                  <p className="text-sm text-ink-soft">
                    {r.requestedByName} ·{" "}
                    {new Date(r.createdAt).toLocaleDateString("en-IN")}
                    {r.adminNote ? ` · ${r.adminNote}` : ""}
                  </p>
                </div>
                <span
                  className={`text-xs font-semibold uppercase tracking-wider ${
                    r.status === "approved" ? "text-leaf" : "text-cinnabar"
                  }`}
                >
                  {r.status}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
