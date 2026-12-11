import type { Metadata } from "next";
import { PoojaCard } from "@/components/PoojaCard";
import { getPublicPoojas } from "@/lib/public-data";

export const metadata: Metadata = {
  title: "Hindu Pooja Services",
  description:
    "Explore Hindu pooja services, learn about each ritual, and find pandits for your ceremony.",
  alternates: {
    canonical: "/poojas",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function PoojasPage() {
  const publishedPoojas = await getPublicPoojas();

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
        {publishedPoojas.map((pooja) => (
          <PoojaCard key={pooja.id} pooja={pooja} />
        ))}
      </div>
      {publishedPoojas.length === 0 && (
        <p className="mt-8 text-ink-soft">No published poojas yet.</p>
      )}
    </div>
  );
}
