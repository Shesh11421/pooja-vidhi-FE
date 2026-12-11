"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useAuth } from "@/context/AuthContext";
import { DEFAULT_POOJA_IMAGE } from "@/data/poojas";
import { apiRequest } from "@/lib/api";
import type {
  CatalogPooja,
  Pooja,
  PoojaRequest,
  PoojaRequestInput,
} from "@/lib/types";

type CatalogContextValue = {
  ready: boolean;
  catalog: CatalogPooja[];
  publishedPoojas: Pooja[];
  requests: PoojaRequest[];
  pendingCount: number;
  error: string | null;
  refresh: () => Promise<void>;
  getBySlug: (slug: string) => CatalogPooja | undefined;
  addPooja: (
    input: PoojaRequestInput,
    published?: boolean
  ) => Promise<{ error?: string }>;
  togglePublished: (id: string) => Promise<{ error?: string }>;
  submitRequest: (input: PoojaRequestInput) => Promise<{ error?: string }>;
  approveRequest: (id: string) => Promise<{ error?: string }>;
  rejectRequest: (
    id: string,
    adminNote?: string
  ) => Promise<{ error?: string }>;
  requestsForPandit: (email: string) => PoojaRequest[];
};

const CatalogContext = createContext<CatalogContextValue | null>(null);

function messageOf(error: unknown) {
  return error instanceof Error ? error.message : "The request failed";
}

export function CatalogProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [catalog, setCatalog] = useState<CatalogPooja[]>([]);
  const [requests, setRequests] = useState<PoojaRequest[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const poojaPath =
        user?.role === "admin" ? "/poojas/admin" : "/poojas";
      const requestPromise =
        user?.role === "admin" || user?.role === "pandit"
          ? apiRequest<PoojaRequest[]>("/pooja-requests")
          : Promise.resolve([]);
      const [poojas, nextRequests] = await Promise.all([
        apiRequest<CatalogPooja[]>(poojaPath),
        requestPromise,
      ]);
      setCatalog(poojas);
      setRequests(nextRequests);
      setError(null);
    } catch (requestError) {
      setError(messageOf(requestError));
    } finally {
      setReady(true);
    }
  }, [user]);

  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (active) void refresh();
    });
    return () => {
      active = false;
    };
  }, [refresh]);

  const publishedPoojas = useMemo(
    () => catalog.filter((pooja) => pooja.published),
    [catalog]
  );
  const pendingCount = useMemo(
    () => requests.filter((request) => request.status === "pending").length,
    [requests]
  );
  const getBySlug = useCallback(
    (slug: string) => catalog.find((pooja) => pooja.slug === slug),
    [catalog]
  );

  const addPooja = useCallback(
    async (input: PoojaRequestInput, published = true) => {
      try {
        await apiRequest<CatalogPooja>("/poojas", {
          method: "POST",
          body: JSON.stringify({
            ...input,
            name: input.name.trim(),
            nameHi: input.nameHi.trim() || input.name.trim(),
            duration: input.duration.trim() || "1–2 hrs",
            basePrice: Number(input.basePrice) || 0,
            description: input.description.trim(),
            category: input.category.trim() || "Home",
            image: input.image.trim() || DEFAULT_POOJA_IMAGE,
            published,
          }),
        });
        await refresh();
        return {};
      } catch (requestError) {
        return { error: messageOf(requestError) };
      }
    },
    [refresh]
  );

  const togglePublished = useCallback(
    async (id: string) => {
      const current = catalog.find((pooja) => pooja.id === id);
      if (!current) return { error: "Pooja not found" };

      try {
        await apiRequest<CatalogPooja>(`/poojas/${id}`, {
          method: "PATCH",
          body: JSON.stringify({ published: !current.published }),
        });
        await refresh();
        return {};
      } catch (requestError) {
        return { error: messageOf(requestError) };
      }
    },
    [catalog, refresh]
  );

  const submitRequest = useCallback(
    async (input: PoojaRequestInput) => {
      try {
        await apiRequest<PoojaRequest>("/pooja-requests", {
          method: "POST",
          body: JSON.stringify({
            ...input,
            name: input.name.trim(),
            nameHi: input.nameHi.trim() || input.name.trim(),
            duration: input.duration.trim() || "1–2 hrs",
            basePrice: Number(input.basePrice) || 0,
            description: input.description.trim(),
            category: input.category.trim() || "Home",
            image: input.image.trim() || DEFAULT_POOJA_IMAGE,
          }),
        });
        await refresh();
        return {};
      } catch (requestError) {
        return { error: messageOf(requestError) };
      }
    },
    [refresh]
  );

  const approveRequest = useCallback(
    async (id: string) => {
      try {
        await apiRequest<PoojaRequest>(`/pooja-requests/${id}/review`, {
          method: "PATCH",
          body: JSON.stringify({ status: "approved" }),
        });
        await refresh();
        return {};
      } catch (requestError) {
        return { error: messageOf(requestError) };
      }
    },
    [refresh]
  );

  const rejectRequest = useCallback(
    async (id: string, adminNote?: string) => {
      try {
        await apiRequest<PoojaRequest>(`/pooja-requests/${id}/review`, {
          method: "PATCH",
          body: JSON.stringify({ status: "rejected", adminNote }),
        });
        await refresh();
        return {};
      } catch (requestError) {
        return { error: messageOf(requestError) };
      }
    },
    [refresh]
  );

  const requestsForPandit = useCallback(
    (email: string) =>
      requests.filter(
        (request) =>
          request.requestedByEmail.toLowerCase() === email.toLowerCase()
      ),
    [requests]
  );

  const value = useMemo(
    () => ({
      ready,
      catalog,
      publishedPoojas,
      requests,
      pendingCount,
      error,
      refresh,
      getBySlug,
      addPooja,
      togglePublished,
      submitRequest,
      approveRequest,
      rejectRequest,
      requestsForPandit,
    }),
    [
      ready,
      catalog,
      publishedPoojas,
      requests,
      pendingCount,
      error,
      refresh,
      getBySlug,
      addPooja,
      togglePublished,
      submitRequest,
      approveRequest,
      rejectRequest,
      requestsForPandit,
    ]
  );

  return (
    <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
  );
}

export function useCatalog() {
  const context = useContext(CatalogContext);
  if (!context) throw new Error("useCatalog must be used within CatalogProvider");
  return context;
}
