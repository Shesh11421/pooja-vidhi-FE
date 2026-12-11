export type Role = "user" | "pandit" | "admin";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export const ROLE_HOME: Record<Role, string> = {
  user: "/bookings",
  pandit: "/pandit",
  admin: "/admin",
};

export function roleLabel(role: Role) {
  if (role === "user") return "Devotee";
  if (role === "pandit") return "Pandit";
  return "Admin";
}

export function isRole(value: string): value is Role {
  return value === "user" || value === "pandit" || value === "admin";
}
