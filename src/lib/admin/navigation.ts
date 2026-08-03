import type { AdminRole } from "@prisma/client";
import { hasPermission, type Permission } from "@/lib/auth/permissions";

export type AdminNavItem = {
  label: string;
  href: string;
  permission?: Permission;
  soon?: boolean;
};

export const adminNavItems: AdminNavItem[] = [
  { label: "Dashboard", href: "/admin" },
  { label: "Produtos", href: "/admin/produtos", permission: "products.manage", soon: true },
  { label: "Categorias", href: "/admin/categorias", permission: "categories.manage" },
  { label: "Cores", href: "/admin/cores", permission: "colors.manage" },
  { label: "Encomendas", href: "/admin/encomendas", permission: "orders.manage", soon: true },
  { label: "Contatos", href: "/admin/contatos", permission: "contacts.manage", soon: true },
  { label: "Configuracoes", href: "/admin/configuracoes", permission: "settings.manage_public", soon: true },
  { label: "Administradores", href: "/admin/administradores", permission: "admins.manage", soon: true },
  { label: "Auditoria", href: "/admin/auditoria", permission: "audit.read", soon: true }
];

export function getVisibleAdminNavItems(role: AdminRole) {
  return adminNavItems.filter((item) => !item.permission || hasPermission(role, item.permission));
}
