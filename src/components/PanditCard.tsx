import Link from "next/link";
import type { Pandit } from "@/lib/types";

export function PanditCard({ pandit }: { pandit: Pandit }) {
  return (
    <Link
      href={`/pandits/${pandit.id}`}
      className="group flex flex-col border border-line bg-surface transition duration-300 hover:-translate-y-0.5 hover:border-marigold/50"
    >
      <div className="flex gap-4 p-5">
        <div
          className="h-20 w-20 shrink-0 bg-mist-deep bg-cover bg-center"
          style={{ backgroundImage: `url(${pandit.image})` }}
          role="img"
          aria-label={pandit.name}
        />
        <div className="min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-ink">
              {pandit.name}
            </h3>
            <span
              className={`shrink-0 text-xs font-medium ${
                pandit.available ? "text-leaf" : "text-ink-soft"
              }`}
            >
              {pandit.available ? "Available" : "Busy"}
            </span>
          </div>
          <p className="mt-1 text-sm text-ink-soft">
            {pandit.city} · {pandit.experienceYears} yrs
          </p>
          <p className="mt-2 text-sm text-ink">
            ★ {pandit.rating}{" "}
            <span className="text-ink-soft">({pandit.reviewCount})</span>
          </p>
        </div>
      </div>
      <div className="mt-auto border-t border-line px-5 py-3">
        <p className="truncate text-xs text-ink-soft">
          {pandit.specialties.join(" · ")}
        </p>
        <p className="mt-1 text-sm font-semibold text-cinnabar">
          From ₹{pandit.priceFrom.toLocaleString("en-IN")}
        </p>
      </div>
    </Link>
  );
}
