"use client";

import { RoleGuard } from "@/components/RoleGuard";

export default function PanditLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RoleGuard allow={["pandit"]}>{children}</RoleGuard>;
}
