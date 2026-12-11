"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { roleLabel } from "@/lib/auth";

function profileHref(role: string) {
  if (role === "pandit") return "/pandit/profile";
  if (role === "admin") return "/admin";
  return "/account";
}

function initialsFromName(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
}

function avatarTone(role: string) {
  if (role === "admin") return "bg-cinnabar text-white";
  if (role === "pandit") return "bg-leaf text-white";
  return "bg-ink text-mist";
}

export function UserMenu() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const initials = useMemo(
    () => (user ? initialsFromName(user.name) : "U"),
    [user]
  );

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!user) return null;

  const profile = profileHref(user.role);
  const tone = avatarTone(user.role);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`group flex items-center gap-2 rounded-full py-1 pl-1 pr-2 transition ${
          open ? "bg-mist-deep/70" : "hover:bg-mist-deep/50"
        }`}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Account menu"
      >
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-full font-display text-sm font-semibold tracking-wide ring-2 ring-white/80 shadow-sm ${tone}`}
        >
          {initials}
        </span>
        <span className="hidden max-w-[120px] truncate text-sm font-medium text-ink md:inline">
          {user.name.split(/\s+/)[0]}
        </span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 20 20"
          className={`mr-0.5 shrink-0 text-ink-soft transition duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden
        >
          <path
            d="M6 8l4 4 4-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-xl border border-line bg-surface shadow-[0_12px_40px_rgba(28,20,16,0.12)] animate-fade-slide"
        >
          <div className="flex items-center gap-3 bg-mist/80 px-4 py-3">
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-base font-semibold ${tone}`}
            >
              {initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">
                {user.name}
              </p>
              <p className="truncate text-xs text-ink-soft">{user.email}</p>
              <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-ink/45">
                {roleLabel(user.role)}
              </p>
            </div>
          </div>

          <div className="py-1.5">
            <Link
              href={profile}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 text-sm text-ink-soft transition hover:bg-mist hover:text-ink"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-mist-deep text-ink-soft">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.7" />
                  <path
                    d="M5 19c1.5-3 4-4.5 7-4.5S17.5 16 19 19"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              My profile
            </Link>
            <Link
              href="/change-password"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 text-sm text-ink-soft transition hover:bg-mist hover:text-ink"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-mist-deep text-ink-soft">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <rect
                    x="5"
                    y="10"
                    width="14"
                    height="10"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />
                  <path
                    d="M8 10V7a4 4 0 018 0v3"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              Change password
            </Link>
          </div>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              void logout().then(() => {
                window.location.href = "/";
              });
            }}
            className="flex w-full items-center gap-3 border-t border-line px-4 py-3 text-left text-sm font-medium text-cinnabar transition hover:bg-mist"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cinnabar/10">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M10 7V5a2 2 0 012-2h7v18h-7a2 2 0 01-2-2v-2"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <path
                  d="M14 12H4m0 0l3-3m-3 3l3 3"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
