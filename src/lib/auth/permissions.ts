import type { AdminRole } from "@prisma/client";

export const permissions = [
  "admins.manage",
  "security.manage",
  "audit.read",
  "settings.manage",
  "settings.manage_public",
  "products.manage",
  "categories.manage",
  "categories.delete",
  "colors.manage",
  "colors.delete",
  "orders.manage",
  "contacts.manage",
  "content.manage"
] as const;

export type Permission = (typeof permissions)[number];

const rolePermissions = {
  OWNER: [
    "admins.manage",
    "security.manage",
    "audit.read",
    "settings.manage",
    "products.manage",
    "categories.manage",
    "categories.delete",
    "colors.manage",
    "colors.delete",
    "orders.manage",
    "contacts.manage"
  ],
  ADMIN: [
    "settings.manage_public",
    "products.manage",
    "categories.manage",
    "colors.manage",
    "orders.manage",
    "contacts.manage"
  ],
  EDITOR: ["products.manage", "categories.manage", "colors.manage", "content.manage"]
} as const satisfies Record<AdminRole, readonly Permission[]>;

export function hasPermission(role: AdminRole, permission: Permission): boolean {
  return (rolePermissions[role] as readonly Permission[]).includes(permission);
}
