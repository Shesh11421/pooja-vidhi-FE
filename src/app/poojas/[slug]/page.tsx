"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PanditCard } from "@/components/PanditCard";
import { useCatalog } from "@/context/CatalogContext";
import { usePandits } from "@/context/PanditsContext";

type Props = { params: Promise<{ slug: string }> };

export default function PoojaDetailPage({ params }: Props) {
  const { slug } = use(params);
  const { getBySlug, ready } = useCatalog();
  const { getForPooja, pandits, ready: panditsReady } = usePandits();
  const found = ready ? getBySlug(slug) : undefined;
  const pooja = ready ? (found?.published ? found : null) : undefined;

  if (!ready || !panditsReady || pooja === undefined) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-24 text-ink-soft">Loading…</div>
    );
  }
  if (!pooja) notFound();

  const matched = getForPooja(pooja.name);
  const list = matched.length
    ? matched
    : pandits.filter((p) => p.available);

  return (
    <div>
      <section
        className="relative min-h-[42vh] bg-cover bg-center text-mist"
        style={{
          backgroundImage: `linear-gradient(120deg, rgba(28,20,16,0.75), rgba(28,20,16,0.4)), url(${pooja.image})`,
        }}
      >
        <div className="mx-auto flex min-h-[42vh] max-w-6xl flex-col justify-end px-4 pb-12 sm:px-6">
          <p className="text-sm font-medium uppercase tracking-wider text-marigold">
            {pooja.category} · {pooja.duration}
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">
            {pooja.name}
          </h1>
          <p className="mt-1 text-lg text-mist/80">{pooja.nameHi}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">
              About this pooja
            </h2>
            <p className="mt-4 max-w-prose leading-relaxed text-ink-soft">
              {pooja.description}
            </p>
            <p className="mt-6 text-sm font-semibold text-cinnabar">
              Starting from ₹{pooja.basePrice.toLocaleString("en-IN")}
            </p>
          </div>
          <aside className="border border-line bg-surface p-6 self-start">
            <p className="font-display text-lg font-semibold text-ink">
              Ready to book?
            </p>
            <p className="mt-2 text-sm text-ink-soft">
              Choose a pandit below, or browse everyone available.
            </p>
            <Link
              href="/pandits"
              className="mt-5 inline-block bg-ink px-5 py-2.5 text-sm font-semibold text-mist"
            >
              Browse pandits
            </Link>
          </aside>
        </div>

        <h2 className="mt-16 font-display text-2xl font-semibold text-ink">
          Pandits for {pooja.name}
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((pandit) => (
            <PanditCard key={pandit.id} pandit={pandit} />
          ))}
        </div>
      </div>
    </div>
  );
}
