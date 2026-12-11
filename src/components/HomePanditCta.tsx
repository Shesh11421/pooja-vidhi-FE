"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export function HomePanditCta() {
  const { user } = useAuth();

  if (user?.role === "pandit" || user?.role === "admin") return null;

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Are you a pandit?
          </h2>
          <p className="mt-4 text-ink-soft leading-relaxed">
            List your poojas and cities, set your profile, and let devotees book
            you directly — no middleman calls.
          </p>
          <Link
            href="/register?role=pandit"
            className="mt-8 inline-block bg-ink px-6 py-3 text-sm font-semibold text-mist transition hover:bg-ink-soft"
          >
            Register as pandit
          </Link>
        </div>
        <div className="relative overflow-hidden border border-line bg-ink p-8 text-mist sm:p-10">
          <div className="animate-glow absolute -right-8 -top-8 h-32 w-32 rounded-full bg-marigold/40 blur-2xl" />
          <ol className="relative space-y-6">
            {[
              "Create your profile with specialties & languages",
              "List the poojas you perform",
              "Accept bookings and grow your seva",
            ].map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="font-display text-2xl font-bold text-marigold">
                  0{i + 1}
                </span>
                <span className="pt-1 text-sm leading-relaxed text-mist/85">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
