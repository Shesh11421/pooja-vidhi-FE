"use client";

import Link from "next/link";
import { PoojaCard } from "@/components/PoojaCard";
import { useCatalog } from "@/context/CatalogContext";

export default function PoojasPage() {
  const { publishedPoojas, ready } = useCatalog();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold text-ink">
          All poojas
        </h1>
        <p className="mt-3 text-ink-soft">
          Select a ritual to see pandits who perform it and book a slot.
        </p>
      </header>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {!ready
          ? null
          : publishedPoojas.map((pooja) => (
              <PoojaCard key={pooja.id} pooja={pooja} />
            ))}
      </div>
      {ready && publishedPoojas.length === 0 && (
        <p className="mt-8 text-ink-soft">No published poojas yet.</p>
      )}
    </div>
  );
}
