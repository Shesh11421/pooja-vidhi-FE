import type { Metadata } from "next";
import { PanditCard } from "@/components/PanditCard";
import { getPublicPandits } from "@/lib/public-data";

export const metadata: Metadata = {
  title: "Find a Pandit",
  description:
    "Browse experienced pandits by city and specialty, and find the right priest for your ceremony.",
  alternates: {
    canonical: "/pandits",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function PanditsPage() {
  const pandits = await getPublicPandits();
  const list = pandits.filter((p) => p.available);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold text-ink">
          Find a pandit
        </h1>
        <p className="mt-3 text-ink-soft">
          Verified priests ready to perform your ceremony — browse by city and
          specialty on each profile.
        </p>
      </header>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((pandit) => (
          <PanditCard key={pandit.id} pandit={pandit} />
        ))}
      </div>
    </div>
  );
}
