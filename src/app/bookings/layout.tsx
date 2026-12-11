"use client";

import { RoleGuard } from "@/components/RoleGuard";

export default function BookingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RoleGuard allow={["user"]}>{children}</RoleGuard>;
}
