import Link from "next/link";

const nav = [
  { href: "/pandit", label: "Overview" },
  { href: "/pandit/bookings", label: "Bookings" },
  { href: "/pandit/services", label: "Services" },
  { href: "/pandit/request-pooja", label: "Request pooja" },
  { href: "/pandit/profile", label: "Profile" },
];

export function PanditSubnav({ active }: { active: string }) {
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
