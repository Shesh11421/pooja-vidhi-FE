"use client";

import { RoleGuard } from "@/components/RoleGuard";

export default function BookLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RoleGuard allow={["user"]}>{children}</RoleGuard>;
}
