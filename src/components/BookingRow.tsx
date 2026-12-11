import type { Booking } from "@/lib/types";

const statusClass: Record<Booking["status"], string> = {
  pending: "status-pending",
  confirmed: "status-confirmed",
  completed: "status-completed",
  cancelled: "status-cancelled",
};

export function BookingRow({ booking }: { booking: Booking }) {
  return (
    <article className="border border-line bg-surface p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold text-ink">
            {booking.poojaName}
          </h3>
          <p className="mt-1 text-sm text-ink-soft">{booking.panditName}</p>
        </div>
        <span
          className={`px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${statusClass[booking.status]}`}
        >
          {booking.status}
        </span>
      </div>
      <dl className="mt-4 grid gap-2 text-sm text-ink-soft sm:grid-cols-2">
        <div>
          <dt className="text-xs uppercase tracking-wider text-ink/50">When</dt>
          <dd className="mt-0.5 text-ink">
            {booking.date} · {booking.time}
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wider text-ink/50">
            Amount
          </dt>
          <dd className="mt-0.5 font-semibold text-ink">
            ₹{booking.amount.toLocaleString("en-IN")}
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-xs uppercase tracking-wider text-ink/50">
            Address
          </dt>
          <dd className="mt-0.5 text-ink">{booking.address}</dd>
        </div>
      </dl>
    </article>
  );
}
