import "server-only";

import { cache } from "react";
import type { CatalogPooja, Pandit } from "@/lib/types";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api"
).replace(/\/+$/, "");

async function fetchPublicData<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Could not load public data from ${path} (${response.status})`);
  }

  return (await response.json()) as T;
}

export const getPublicPoojas = cache(async () => {
  const poojas = await fetchPublicData<CatalogPooja[]>("/poojas");
  return poojas.filter((pooja) => pooja.published);
});

export const getPublicPandits = cache(() => fetchPublicData<Pandit[]>("/pandits"));

export const getPublicPooja = cache(async (slug: string) =>
  (await getPublicPoojas()).find((pooja) => pooja.slug === slug)
);

export const getPublicPandit = cache(async (id: string) =>
  (await getPublicPandits()).find((pandit) => pandit.id === id)
);
