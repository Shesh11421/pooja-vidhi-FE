"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export function Footer() {
  const { user } = useAuth();

  const explore =
    user?.role === "admin"
      ? [
          { href: "/admin", label: "Admin overview" },
          { href: "/admin/poojas", label: "Manage poojas" },
          { href: "/admin/pandits", label: "Manage pandits" },
        ]
      : user?.role === "pandit"
        ? [
            { href: "/pandit", label: "Dashboard" },
            { href: "/pandit/bookings", label: "My bookings" },
            { href: "/pandit/profile", label: "My profile" },
          ]
        : [
            { href: "/poojas", label: "All poojas" },
            { href: "/pandits", label: "Find pandits" },
            { href: "/bookings", label: "My bookings" },
          ];

  const secondary =
    user?.role === "admin"
      ? [{ href: "/admin/bookings", label: "All bookings" }]
      : user?.role === "pandit"
        ? [
            { href: "/pandit/services", label: "Services" },
            { href: "/pandit/request-pooja", label: "Request pooja" },
          ]
        : [
            { href: "/register?role=pandit", label: "Join as pandit" },
            { href: "/login", label: "Login" },
          ];

  return (
    <footer className="mt-auto border-t border-line bg-ink text-mist">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-semibold">Pooja Vidhi</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-mist/70">
            Book authentic poojas with trusted pandits. Role-based access for
            devotees, pandits, and admins.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-marigold">
            {user?.role === "admin"
              ? "Admin"
              : user?.role === "pandit"
                ? "Your portal"
                : "Explore"}
          </p>
          <ul className="mt-4 space-y-2 text-sm text-mist/80">
            {explore.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-mist">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-marigold">
            {user?.role === "user" || !user ? "More" : "Quick links"}
          </p>
          <ul className="mt-4 space-y-2 text-sm text-mist/80">
            {secondary.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-mist">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-mist/50">
        © {new Date().getFullYear()} Pooja Vidhi. Demo frontend — Next.js 16 LTS.
      </div>
    </footer>
  );
}
