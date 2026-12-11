"use client";

import { BookingForm } from "@/components/BookingForm";
import { useAuth } from "@/context/AuthContext";
import { useCatalog } from "@/context/CatalogContext";
import { usePandits } from "@/context/PanditsContext";
import { use, useMemo } from "react";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ panditId: string }>;
  searchParams: Promise<{ pooja?: string }>;
};

export default function BookPage({ params, searchParams }: Props) {
  const { panditId } = use(params);
  const { pooja: poojaSlug } = use(searchParams);
  const { getById, ready: panditsReady } = usePandits();
  const { publishedPoojas, ready: catalogReady } = useCatalog();
  const { user } = useAuth();
  const pandit = getById(panditId);

  if (!panditsReady || !catalogReady) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 text-ink-soft sm:px-6">
        Loading…
      </div>
    );
  }

  if (!pandit) notFound();

  const relevant = publishedPoojas.filter((p) =>
    pandit.specialties.some(
      (s) => s.toLowerCase() === p.name.toLowerCase()
    )
  );
  const options = relevant.length ? relevant : publishedPoojas;

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <header>
        <p className="text-sm font-medium text-cinnabar">Booking</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Book {pandit.name}
        </h1>
        <p className="mt-2 text-ink-soft">
          {pandit.city} · ★ {pandit.rating}
        </p>
      </header>
      <div className="mt-10">
        <BookingForm
          pandit={pandit}
          poojas={options}
          defaultPoojaSlug={poojaSlug}
          defaultName={user?.name}
        />
      </div>
    </div>
  );
}
