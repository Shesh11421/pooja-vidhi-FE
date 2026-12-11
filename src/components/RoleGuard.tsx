"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { ROLE_HOME, type Role } from "@/lib/auth";

type Props = {
  allow: Role[];
  children: React.ReactNode;
  /** Where guests go if not logged in */
  loginHint?: string;
};

export function RoleGuard({ allow, children, loginHint }: Props) {
  const { user, ready } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!ready) return;
    if (!user) {
      router.replace(`/login?next=${encodeURIComponent(loginHint ?? allow[0])}`);
      return;
    }
    if (!allow.includes(user.role)) {
      router.replace(ROLE_HOME[user.role]);
    }
  }, [ready, user, allow, router, loginHint]);

  if (!ready) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-24 text-center text-ink-soft">
        Loading…
      </div>
    );
  }

  if (!user || !allow.includes(user.role)) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <p className="font-display text-2xl font-semibold text-ink">
          Access restricted
        </p>
        <p className="mt-2 text-sm text-ink-soft">
          This section is only available for: {allow.join(" / ")}.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-block bg-cinnabar px-5 py-2.5 text-sm font-semibold text-white"
        >
          Login with correct role
        </Link>
      </div>
    );
  }

  return <>{children}</>;
}
