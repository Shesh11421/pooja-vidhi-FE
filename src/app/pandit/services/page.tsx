"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PanditSubnav } from "@/components/PanditSubnav";
import { useAuth } from "@/context/AuthContext";
import { useCatalog } from "@/context/CatalogContext";
import { apiRequest } from "@/lib/api";

type ServiceRow = { name: string; price: number; active: boolean };

export default function PanditServicesPage() {
  const { user } = useAuth();
  const { publishedPoojas } = useCatalog();
  const [services, setServices] = useState<ServiceRow[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;
    apiRequest<{ specialties: string[] }>("/pandits/me")
      .then(({ specialties }) => {
        const names = specialties ?? [];
        if (!names.length) {
          setServices(
            publishedPoojas.slice(0, 4).map((p) => ({
              name: p.name,
              price: p.basePrice,
              active: true,
            }))
          );
          return;
        }
        setServices(
          names.map((name) => {
            const catalog = publishedPoojas.find((p) => p.name === name);
            return {
              name,
              price: catalog?.basePrice ?? 2500,
              active: true,
            };
          })
        );
      })
      .catch((requestError: unknown) => {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Could not load services"
        );
      });
  }, [user, publishedPoojas]);

  function toggle(name: string) {
    setServices((prev) =>
      prev.map((s) => (s.name === name ? { ...s, active: !s.active } : s))
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <header className="mb-8">
        <h1 className="font-display text-4xl font-semibold text-ink">
          My services
        </h1>
        <p className="mt-2 text-ink-soft">
          Listed from your catalog specialties. New rituals need an admin
          request.
        </p>
      </header>
      <PanditSubnav active="/pandit/services" />

      <div className="mt-6 flex flex-wrap gap-4">
        <Link
          href="/pandit/profile"
          className="text-sm font-semibold text-cinnabar hover:underline"
        >
          Edit specialties on profile →
        </Link>
        <Link
          href="/pandit/request-pooja"
          className="text-sm font-semibold text-cinnabar hover:underline"
        >
          Request a new pooja →
        </Link>
      </div>

      {error && <p className="mt-6 text-cinnabar">{error}</p>}
      <ul className="mt-6 divide-y divide-line border border-line bg-surface">
        {services.map((s) => (
          <li
            key={s.name}
            className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
          >
            <div>
              <p className="font-semibold text-ink">{s.name}</p>
              <p className="text-sm text-ink-soft">
                ₹{s.price.toLocaleString("en-IN")}
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggle(s.name)}
              className={`px-4 py-2 text-xs font-semibold ${
                s.active
                  ? "bg-leaf text-white"
                  : "border border-line text-ink-soft"
              }`}
            >
              {s.active ? "Listed" : "Hidden"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
