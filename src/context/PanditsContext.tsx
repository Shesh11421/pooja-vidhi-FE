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
import { apiRequest } from "@/lib/api";
import type { Pandit } from "@/lib/types";

type PanditProfilePatch = Partial<{
  name: string;
  city: string;
  languages: string[];
  bio: string;
  experienceYears: number;
  specialties: string[];
}>;

type PanditsContextValue = {
  ready: boolean;
  pandits: Pandit[];
  error: string | null;
  refresh: () => Promise<void>;
  getById: (id: string) => Pandit | undefined;
  getForPooja: (poojaName: string) => Pandit[];
  toggleApproved: (
    id: string,
    approved: boolean
  ) => Promise<{ error?: string }>;
  updateOwnProfile: (
    patch: PanditProfilePatch
  ) => Promise<{ error?: string }>;
};

const PanditsContext = createContext<PanditsContextValue | null>(null);

function messageOf(error: unknown) {
  return error instanceof Error ? error.message : "The request failed";
}

export function PanditsProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [pandits, setPandits] = useState<Pandit[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const path = user?.role === "admin" ? "/pandits/admin" : "/pandits";
      setPandits(await apiRequest<Pandit[]>(path));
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

  const getById = useCallback(
    (id: string) => pandits.find((pandit) => pandit.id === id),
    [pandits]
  );
  const getForPooja = useCallback(
    (poojaName: string) =>
      pandits.filter((pandit) =>
        pandit.specialties.some(
          (specialty) => specialty.toLowerCase() === poojaName.toLowerCase()
        )
      ),
    [pandits]
  );

  const toggleApproved = useCallback(
    async (id: string, approved: boolean) => {
      try {
        await apiRequest<Pandit>(`/pandits/${id}/approval`, {
          method: "PATCH",
          body: JSON.stringify({ approved }),
        });
        await refresh();
        return {};
      } catch (requestError) {
        return { error: messageOf(requestError) };
      }
    },
    [refresh]
  );

  const updateOwnProfile = useCallback(
    async (patch: PanditProfilePatch) => {
      try {
        await apiRequest<Pandit>("/pandits/me", {
          method: "PATCH",
          body: JSON.stringify(patch),
        });
        await refresh();
        return {};
      } catch (requestError) {
        return { error: messageOf(requestError) };
      }
    },
    [refresh]
  );

  const value = useMemo(
    () => ({
      ready,
      pandits,
      error,
      refresh,
      getById,
      getForPooja,
      toggleApproved,
      updateOwnProfile,
    }),
    [
      ready,
      pandits,
      error,
      refresh,
      getById,
      getForPooja,
      toggleApproved,
      updateOwnProfile,
    ]
  );

  return (
    <PanditsContext.Provider value={value}>{children}</PanditsContext.Provider>
  );
}

export function usePandits() {
  const context = useContext(PanditsContext);
  if (!context) throw new Error("usePandits must be used within PanditsProvider");
  return context;
}
