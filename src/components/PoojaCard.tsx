import Link from "next/link";
import type { Pooja } from "@/lib/types";

export function PoojaCard({ pooja }: { pooja: Pooja }) {
  return (
    <Link
      href={`/poojas/${pooja.slug}`}
      className="group block border border-line bg-surface transition duration-300 hover:-translate-y-0.5 hover:border-cinnabar/40"
    >
      <div
        className="aspect-[16/10] bg-mist-deep bg-cover bg-center transition duration-500 group-hover:brightness-95"
        style={{ backgroundImage: `url(${pooja.image})` }}
        role="img"
        aria-label={pooja.name}
      />
      <div className="p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-leaf">
          {pooja.category} · {pooja.duration}
        </p>
        <h3 className="mt-2 font-display text-xl font-semibold text-ink">
          {pooja.name}
        </h3>
        <p className="mt-1 text-sm text-ink-soft">{pooja.nameHi}</p>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink-soft">
          {pooja.description}
        </p>
        <p className="mt-4 text-sm font-semibold text-cinnabar">
          From ₹{pooja.basePrice.toLocaleString("en-IN")}
        </p>
      </div>
    </Link>
  );
}
