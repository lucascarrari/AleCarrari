"use server";

import { redirect } from "next/navigation";
import { destroyAdminSession, getCurrentAdmin, validateAdminCsrfToken } from "@/lib/auth/session";
import { getRequestContext } from "@/lib/security/request-context";
import { writeAuditLog } from "@/lib/security/audit";

export async function logoutAction(formData: FormData) {
  const validCsrf = await validateAdminCsrfToken(formData.get("csrfToken"));

  if (!validCsrf) {
    redirect("/admin");
  }

  const current = await getCurrentAdmin();
  const context = await getRequestContext();

  if (current) {
    await writeAuditLog({
      adminUserId: current.admin.id,
      action: "LOGOUT",
      entity: "AdminSession",
      entityId: current.session.id,
      ipAddress: context.ipAddress,
      userAgent: context.userAgent
    });
  }

  await destroyAdminSession();
  redirect("/admin/login");
}
