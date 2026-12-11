"use client";

import Link from "next/link";
import { PoojaCard } from "@/components/PoojaCard";
import { useCatalog } from "@/context/CatalogContext";

export function PopularPoojas() {
  const { publishedPoojas, ready } = useCatalog();
  const list = publishedPoojas.slice(0, 6);

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="max-w-xl">
        <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          Popular poojas
        </h2>
        <p className="mt-3 text-ink-soft">
          From griha pravesh to satyanarayan — find the vidhi you need.
        </p>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ready &&
          list.map((pooja) => <PoojaCard key={pooja.id} pooja={pooja} />)}
      </div>
      <div className="mt-8">
        <Link
          href="/poojas"
          className="text-sm font-semibold text-cinnabar hover:underline"
        >
          View all poojas →
        </Link>
      </div>
    </section>
  );
}
