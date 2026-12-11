"use client";

import { PanditCard } from "@/components/PanditCard";
import { usePandits } from "@/context/PanditsContext";

export default function PanditsPage() {
  const { pandits, ready, error } = usePandits();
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
      {!ready ? (
        <p className="mt-12 text-ink-soft">Loading…</p>
      ) : error ? (
        <p className="mt-12 text-cinnabar">{error}</p>
      ) : (
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((pandit) => (
            <PanditCard key={pandit.id} pandit={pandit} />
          ))}
        </div>
      )}
    </div>
  );
}
