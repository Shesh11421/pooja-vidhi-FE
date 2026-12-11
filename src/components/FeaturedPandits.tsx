"use client";

import Link from "next/link";
import { PanditCard } from "@/components/PanditCard";
import { usePandits } from "@/context/PanditsContext";

export function FeaturedPandits() {
  const { pandits, ready } = usePandits();
  const list = pandits.filter((p) => p.available).slice(0, 3);

  return (
    <section className="border-y border-line bg-surface/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Featured pandits
          </h2>
          <p className="mt-3 text-ink-soft">
            Reviewed and ready to perform your ceremony.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ready &&
            list.map((pandit) => (
              <PanditCard key={pandit.id} pandit={pandit} />
            ))}
        </div>
        <div className="mt-8">
          <Link
            href="/pandits"
            className="text-sm font-semibold text-cinnabar hover:underline"
          >
            Meet all pandits →
          </Link>
        </div>
      </div>
    </section>
  );
}
