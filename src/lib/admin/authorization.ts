import { redirect } from "next/navigation";
import type { AdminRole } from "@prisma/client";
import { getCurrentAdmin, requireAdmin } from "@/lib/auth/session";
import { hasPermission, type Permission } from "@/lib/auth/permissions";
import { writeAuditLog } from "@/lib/security/audit";
import { getRequestContext } from "@/lib/security/request-context";

export class AdminAuthorizationError extends Error {
  constructor(message = "Operacao nao autorizada.") {
    super(message);
    this.name = "AdminAuthorizationError";
  }
}

export async function requireAuthenticatedAdmin() {
  return requireAdmin();
}

export async function requireAdminRoleForPage(roles: AdminRole[]) {
  const current = await requireAdmin();

  if (!roles.includes(current.admin.role)) {
    redirect("/admin/acesso-negado");
  }

  return current;
}

export async function requirePermissionForPage(permission: Permission) {
  const current = await requireAdmin();

  if (!hasPermission(current.admin.role, permission)) {
    redirect("/admin/acesso-negado");
  }

  return current;
}

export async function requirePermissionForAction(permission: Permission) {
  const current = await getCurrentAdmin();

  if (!current) {
    throw new AdminAuthorizationError("Sessao administrativa invalida.");
  }

  if (!hasPermission(current.admin.role, permission)) {
    const context = await getRequestContext();
    await writeAuditLog({
      adminUserId: current.admin.id,
      action: permission.includes("categories") ? "CATEGORY_CHANGED" : "COLOR_CHANGED",
      entity: permission,
      entityId: null,
      ipAddress: context.ipAddress,
      userAgent: context.userAgent,
      result: "FAILURE",
      errorMessage: "permission_denied"
    });
    throw new AdminAuthorizationError();
  }

  return current;
}

export function canManageCategories(role: AdminRole): boolean {
  return hasPermission(role, "categories.manage");
}

export function canManageColors(role: AdminRole): boolean {
  return hasPermission(role, "colors.manage");
}
