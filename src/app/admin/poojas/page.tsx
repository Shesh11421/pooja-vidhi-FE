"use client";

import Link from "next/link";
import { useState } from "react";
import { AdminSubnav } from "@/components/AdminSubnav";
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
  basePrice: 2100,
  description: "",
  category: "Home",
  image: DEFAULT_POOJA_IMAGE,
};

export default function AdminPoojasPage() {
  const { catalog, addPooja, togglePublished, pendingCount } = useCatalog();
  const [form, setForm] = useState<PoojaRequestInput>(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.description.trim()) return;
    const res = await addPooja(form, true);
    if (res.error) {
      setMessage(res.error);
      return;
    }
    setForm(emptyForm);
    setShowForm(false);
    setMessage("Pooja added to catalog and published.");
    setTimeout(() => setMessage(""), 2500);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-semibold text-ink">
            Manage poojas
          </h1>
          <p className="mt-2 text-ink-soft">
            Add any ritual to the catalog, or publish / hide existing ones.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="bg-cinnabar px-5 py-2.5 text-sm font-semibold text-white hover:bg-cinnabar-deep"
        >
          {showForm ? "Cancel" : "Add pooja"}
        </button>
      </header>
      <AdminSubnav active="/admin/poojas" />

      {pendingCount > 0 && (
        <p className="mt-6 border border-marigold/40 bg-marigold/10 px-4 py-3 text-sm text-ink">
          {pendingCount} pandit request{pendingCount > 1 ? "s" : ""} waiting —{" "}
          <Link href="/admin/pooja-requests" className="font-semibold text-cinnabar hover:underline">
            review requests →
          </Link>
        </p>
      )}

      {message && (
        <p className="mt-4 text-sm font-medium text-leaf animate-rise">{message}</p>
      )}

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="mt-8 space-y-4 border border-line bg-surface p-6 sm:p-8"
        >
          <h2 className="font-display text-xl font-semibold text-ink">
            New pooja
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
                Name (English)
              </label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
                placeholder="Kaal Sarp Dosh Puja"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
                Name (Hindi)
              </label>
              <input
                value={form.nameHi}
                onChange={(e) => setForm({ ...form, nameHi: e.target.value })}
                className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
                placeholder="काल सर्प दोष पूजा"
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
                Base price (₹)
              </label>
              <input
                type="number"
                min={0}
                required
                value={form.basePrice}
                onChange={(e) =>
                  setForm({ ...form, basePrice: Number(e.target.value) })
                }
                className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
                Image URL
              </label>
              <input
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
              Description
            </label>
            <textarea
              required
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
            />
          </div>
          <button
            type="submit"
            className="bg-ink px-6 py-3 text-sm font-semibold text-mist"
          >
            Publish pooja
          </button>
        </form>
      )}

      <ul className="mt-8 divide-y divide-line border border-line bg-surface">
        {catalog.map((p) => (
          <li
            key={p.id}
            className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
          >
            <div>
              <p className="font-semibold text-ink">{p.name}</p>
              <p className="text-sm text-ink-soft">
                {p.category} · ₹{p.basePrice.toLocaleString("en-IN")} · {p.nameHi}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void togglePublished(p.id)}
              className={`px-4 py-2 text-xs font-semibold ${
                p.published
                  ? "bg-leaf text-white"
                  : "border border-line text-ink-soft"
              }`}
            >
              {p.published ? "Published" : "Hidden"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
