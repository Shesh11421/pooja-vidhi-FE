"use client";

import { useState } from "react";
import Link from "next/link";
import { PanditSubnav } from "@/components/PanditSubnav";
import { useAuth } from "@/context/AuthContext";
import { useCatalog } from "@/context/CatalogContext";
import {
  DEFAULT_POOJA_IMAGE,
  POOJA_CATEGORIES,
} from "@/data/poojas";
import type { PoojaRequestInput } from "@/lib/types";

const emptyForm: PoojaRequestInput = {
  name: "",
  nameHi: "",
  duration: "1–2 hrs",
  basePrice: 2500,
  description: "",
  category: "Home",
  image: DEFAULT_POOJA_IMAGE,
};

export default function PanditRequestPoojaPage() {
  const { user } = useAuth();
  const { submitRequest, requestsForPandit, publishedPoojas } = useCatalog();
  const [form, setForm] = useState<PoojaRequestInput>(emptyForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const myRequests = user?.email ? requestsForPandit(user.email) : [];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!user?.email || !user.id) return;
    const name = form.name.trim();
    if (!name || !form.description.trim()) {
      setError("Name and description are required.");
      return;
    }
    const exists = publishedPoojas.some(
      (p) => p.name.toLowerCase() === name.toLowerCase()
    );
    if (exists) {
      setError(
        "This pooja is already in the catalog. Add it as a specialty on your profile."
      );
      return;
    }
    const alreadyPending = myRequests.some(
      (r) =>
        r.status === "pending" &&
        r.name.toLowerCase() === name.toLowerCase()
    );
    if (alreadyPending) {
      setError("You already have a pending request for this pooja.");
      return;
    }
    const res = await submitRequest(form);
    if (res.error) {
      setError(res.error);
      return;
    }
    setForm(emptyForm);
    setMessage("Request sent to admin. You’ll see the status below.");
    setTimeout(() => setMessage(""), 3000);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <header className="mb-8">
        <h1 className="font-display text-4xl font-semibold text-ink">
          Request a pooja
        </h1>
        <p className="mt-2 text-ink-soft">
          Can’t find a ritual in the catalog? Send a request — admin will add it
          or decline with a note.
        </p>
      </header>
      <PanditSubnav active="/pandit/request-pooja" />

      <form
        onSubmit={handleSubmit}
        className="mt-8 max-w-2xl space-y-4 border border-line bg-surface p-6 sm:p-8"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
              Pooja name (English)
            </label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
              placeholder="e.g. Kaal Sarp Dosh Puja"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
              Hindi name
            </label>
            <input
              value={form.nameHi}
              onChange={(e) => setForm({ ...form, nameHi: e.target.value })}
              className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
            >
              {POOJA_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
              Duration
            </label>
            <input
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
              className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
              Suggested price (₹)
            </label>
            <input
              type="number"
              min={0}
              value={form.basePrice}
              onChange={(e) =>
                setForm({ ...form, basePrice: Number(e.target.value) })
              }
              className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
            />
          </div>
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Why should this be added?
          </label>
          <textarea
            required
            rows={4}
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
            placeholder="Brief description of the ritual and when devotees need it."
          />
        </div>
        {error && <p className="text-sm font-medium text-cinnabar">{error}</p>}
        {message && (
          <p className="text-sm font-medium text-leaf animate-rise">{message}</p>
        )}
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="bg-cinnabar px-6 py-3 text-sm font-semibold text-white hover:bg-cinnabar-deep"
          >
            Send request to admin
          </button>
          <Link
            href="/pandit/profile"
            className="text-sm font-semibold text-ink-soft hover:text-ink"
          >
            Or pick from catalog on profile →
          </Link>
        </div>
      </form>

      <h2 className="mt-12 font-display text-xl font-semibold text-ink">
        My requests
      </h2>
      {myRequests.length === 0 ? (
        <p className="mt-4 text-sm text-ink-soft">No requests yet.</p>
      ) : (
        <ul className="mt-4 divide-y divide-line border border-line bg-surface">
          {myRequests.map((r) => (
            <li
              key={r.id}
              className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
            >
              <div>
                <p className="font-semibold text-ink">{r.name}</p>
                <p className="text-sm text-ink-soft">
                  {new Date(r.createdAt).toLocaleDateString("en-IN")}
                  {r.adminNote ? ` · Admin: ${r.adminNote}` : ""}
                </p>
              </div>
              <span
                className={`text-xs font-semibold uppercase tracking-wider ${
                  r.status === "approved"
                    ? "text-leaf"
                    : r.status === "rejected"
                      ? "text-cinnabar"
                      : "text-ink/50"
                }`}
              >
                {r.status}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
