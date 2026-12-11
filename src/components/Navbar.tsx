"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { roleLabel } from "@/lib/auth";
import { UserMenu } from "@/components/UserMenu";

type NavLink = { href: string; label: string };

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, ready, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const links = useMemo<NavLink[]>(() => {
    if (!user) {
      return [
        { href: "/poojas", label: "Poojas" },
        { href: "/pandits", label: "Pandits" },
        { href: "/login", label: "Login" },
      ];
    }
    if (user.role === "user") {
      return [
        { href: "/poojas", label: "Poojas" },
        { href: "/pandits", label: "Pandits" },
        { href: "/bookings", label: "My Bookings" },
      ];
    }
    if (user.role === "pandit") {
      return [
        { href: "/pandit", label: "Dashboard" },
        { href: "/pandit/bookings", label: "Bookings" },
        { href: "/pandit/services", label: "Services" },
      ];
    }
    return [
      { href: "/admin", label: "Overview" },
      { href: "/admin/poojas", label: "Poojas" },
      { href: "/admin/pandits", label: "Pandits" },
      { href: "/admin/bookings", label: "Bookings" },
    ];
  }, [user]);

  const mobileProfileHref =
    user?.role === "pandit"
      ? "/pandit/profile"
      : user?.role === "admin"
        ? "/admin"
        : "/account";

  function handleLogout() {
    void logout().then(() => {
      setOpen(false);
      router.push("/");
    });
  }

  const brandHref =
    user?.role === "pandit"
      ? "/pandit"
      : user?.role === "admin"
        ? "/admin"
        : "/";

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href={brandHref}
          className="font-display text-xl font-semibold tracking-tight text-ink"
        >
          Pooja Vidhi
          {user?.role === "admin" && (
            <span className="ml-2 text-xs font-semibold uppercase tracking-wider text-cinnabar">
              Admin
            </span>
          )}
          {user?.role === "pandit" && (
            <span className="ml-2 text-xs font-semibold uppercase tracking-wider text-leaf">
              Pandit
            </span>
          )}
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => {
            const active =
              pathname === link.href ||
              (["/poojas", "/pandits", "/bookings"].includes(link.href) &&
                pathname.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  active ? "text-cinnabar" : "text-ink-soft hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {!ready ? null : user ? (
            <>
              <UserMenu />
              {user.role === "user" && (
                <Link
                  href="/poojas"
                  className="bg-ink px-4 py-2 text-sm font-semibold text-mist transition hover:bg-ink-soft"
                >
                  Book a pooja
                </Link>
              )}
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-ink-soft hover:text-ink"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="bg-ink px-4 py-2 text-sm font-semibold text-mist transition hover:bg-ink-soft"
              >
                Sign up
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          className="md:hidden text-ink"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-0.5 w-6 bg-ink mb-1.5" />
          <span className="block h-0.5 w-6 bg-ink mb-1.5" />
          <span className="block h-0.5 w-6 bg-ink" />
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-surface px-4 py-4 md:hidden animate-fade-slide">
          <div className="flex flex-col gap-3">
            {user && (
              <p className="text-sm text-ink-soft">
                {user.name} · {roleLabel(user.role)}
              </p>
            )}
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-ink-soft"
              >
                {link.label}
              </Link>
            ))}
            {user ? (
              <>
                <Link
                  href={mobileProfileHref}
                  onClick={() => setOpen(false)}
                  className="text-base font-medium text-ink-soft"
                >
                  My profile
                </Link>
                <Link
                  href="/change-password"
                  onClick={() => setOpen(false)}
                  className="text-base font-medium text-ink-soft"
                >
                  Change password
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-1 border border-line px-4 py-2.5 text-left text-sm font-semibold text-ink"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/register"
                onClick={() => setOpen(false)}
                className="mt-1 bg-ink px-4 py-2.5 text-center text-sm font-semibold text-mist"
              >
                Sign up
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
