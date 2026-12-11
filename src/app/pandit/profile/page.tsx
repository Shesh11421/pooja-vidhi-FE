"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { PanditSubnav } from "@/components/PanditSubnav";
import { useAuth } from "@/context/AuthContext";
import { useCatalog } from "@/context/CatalogContext";
import { usePandits } from "@/context/PanditsContext";
import { apiRequest } from "@/lib/api";
import type { Pandit } from "@/lib/types";

export default function PanditProfilePage() {
  const { user, refreshProfile } = useAuth();
  const { publishedPoojas } = useCatalog();
  const { updateOwnProfile, refresh } = usePandits();
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [profile, setProfile] = useState({
    name: "",
    city: "",
    languages: "Hindi, Sanskrit",
    bio: "",
    experience: 0,
    specialties: [] as string[],
  });

  useEffect(() => {
    if (!user) return;
    apiRequest<Pandit>("/pandits/me")
      .then((data) => {
        setProfile({
          name: data.name,
          city: data.city,
          languages: data.languages.join(", "),
          bio: data.bio,
          experience: data.experienceYears,
          specialties: data.specialties,
        });
      })
      .catch((requestError: unknown) => {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Could not load profile"
        );
      });
  }, [user]);

  const catalogNames = useMemo(
    () => publishedPoojas.map((p) => p.name),
    [publishedPoojas]
  );

  function toggleSpecialty(name: string) {
    setProfile((prev) => {
      const has = prev.specialties.includes(name);
      return {
        ...prev,
        specialties: has
          ? prev.specialties.filter((s) => s !== name)
          : [...prev.specialties, name],
      };
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!user) return;
    setError("");
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || user.name);
    const city = String(data.get("city") || "");
    const languages = String(data.get("languages") || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const bio = String(data.get("bio") || "");
    const experience = Number(data.get("experience") || 0);

    const res = await updateOwnProfile({
      name,
      city,
      languages,
      bio,
      experienceYears: experience,
      specialties: profile.specialties.filter((s) => catalogNames.includes(s)),
    });

    if (res.error) {
      setError(res.error);
      return;
    }

    try {
      await refreshProfile();
      await refresh();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Profile was saved but could not be refreshed"
      );
      return;
    }
    setProfile((p) => ({
      ...p,
      name,
      city,
      languages: languages.join(", "),
      bio,
      experience,
    }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <header className="mb-8">
        <h1 className="font-display text-4xl font-semibold text-ink">
          My details
        </h1>
        <p className="mt-2 text-ink-soft">
          Choose specialties from the catalog. To add a new ritual, request
          admin approval.
        </p>
      </header>
      <PanditSubnav active="/pandit/profile" />

      <form
        onSubmit={handleSubmit}
        className="mt-8 max-w-2xl space-y-5 border border-line bg-surface p-6 sm:p-8"
      >
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Display name
          </label>
          <input
            name="name"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            required
            className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Email
          </label>
          <input
            value={user?.email ?? ""}
            disabled
            className="mt-1.5 w-full border border-line bg-surface px-3 py-2.5 text-sm text-ink-soft"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            City
          </label>
          <input
            name="city"
            value={profile.city}
            onChange={(e) => setProfile({ ...profile, city: e.target.value })}
            className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Languages (comma separated)
          </label>
          <input
            name="languages"
            value={profile.languages}
            onChange={(e) =>
              setProfile({ ...profile, languages: e.target.value })
            }
            className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Bio
          </label>
          <textarea
            name="bio"
            rows={4}
            value={profile.bio}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
            className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Experience (years)
          </label>
          <input
            name="experience"
            type="number"
            value={profile.experience}
            onChange={(e) =>
              setProfile({ ...profile, experience: Number(e.target.value) })
            }
            min={0}
            className="mt-1.5 w-full border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-cinnabar"
          />
        </div>

        <div className="border-t border-line pt-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            My specialties
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {catalogNames.map((name) => {
              const selected = profile.specialties.includes(name);
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => toggleSpecialty(name)}
                  className={`border px-3 py-1.5 text-sm transition ${
                    selected
                      ? "border-cinnabar bg-cinnabar text-white"
                      : "border-line bg-mist text-ink hover:border-cinnabar/40"
                  }`}
                >
                  {name}
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            Need a pooja that isn’t listed?{" "}
            <Link
              href="/pandit/request-pooja"
              className="font-semibold text-cinnabar hover:underline"
            >
              Request admin to add it →
            </Link>
          </p>
        </div>

        {error && <p className="text-sm font-medium text-cinnabar">{error}</p>}

        <div className="flex items-center gap-4">
          <button
            type="submit"
            className="bg-cinnabar px-6 py-3 text-sm font-semibold text-white hover:bg-cinnabar-deep"
          >
            Save profile
          </button>
          {saved && (
            <span className="text-sm font-medium text-leaf animate-rise">
              Saved
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
