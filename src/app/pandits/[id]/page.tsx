"use client";

import Link from "next/link";
import { use } from "react";
import { notFound } from "next/navigation";
import { usePandits } from "@/context/PanditsContext";

type Props = { params: Promise<{ id: string }> };

export default function PanditDetailPage({ params }: Props) {
  const { id } = use(params);
  const { getById, ready } = usePandits();
  const pandit = getById(id);

  if (!ready) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-24 text-ink-soft">Loading…</div>
    );
  }
  if (!pandit) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div
          className="aspect-[4/5] bg-mist-deep bg-cover bg-center"
          style={{ backgroundImage: `url(${pandit.image})` }}
          role="img"
          aria-label={pandit.name}
        />
        <div>
          <p className="text-sm font-medium text-leaf">{pandit.city}</p>
          <h1 className="mt-1 font-display text-4xl font-semibold text-ink">
            {pandit.name}
          </h1>
          <p className="mt-2 text-ink-soft">
            ★ {pandit.rating} · {pandit.reviewCount} reviews ·{" "}
            {pandit.experienceYears} yrs
          </p>
          <p className="mt-6 leading-relaxed text-ink-soft">{pandit.bio}</p>
          <p className="mt-4 text-sm text-ink">
            Languages: {pandit.languages.join(", ")}
          </p>
          <p className="mt-2 text-sm text-ink">
            Specialties: {pandit.specialties.join(" · ")}
          </p>
          <p className="mt-6 text-sm font-semibold text-cinnabar">
            From ₹{pandit.priceFrom.toLocaleString("en-IN")}
          </p>
          <Link
            href={`/book/${pandit.id}`}
            className="mt-8 inline-block bg-cinnabar px-6 py-3 text-sm font-semibold text-white hover:bg-cinnabar-deep"
          >
            Book this pandit
          </Link>
        </div>
      </div>
    </div>
  );
}
