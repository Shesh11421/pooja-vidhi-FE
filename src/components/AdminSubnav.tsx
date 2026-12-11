import Link from "next/link";

const nav = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/poojas", label: "Poojas" },
  { href: "/admin/pooja-requests", label: "Requests" },
  { href: "/admin/pandits", label: "Pandits" },
  { href: "/admin/bookings", label: "Bookings" },
];

export function AdminSubnav({ active }: { active: string }) {
  return (
    <nav className="flex flex-wrap gap-2 border-b border-line pb-4">
      {nav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`px-3 py-1.5 text-sm font-medium transition ${
            active === item.href
              ? "bg-ink text-mist"
              : "text-ink-soft hover:text-ink"
          }`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
