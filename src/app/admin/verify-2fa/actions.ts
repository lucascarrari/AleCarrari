"use server";

import { redirect } from "next/navigation";
import { getActiveChallenge, consumeChallenge, incrementChallengeAttempts } from "@/lib/auth/challenge";
import { createAdminSession } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import { getRequestContext } from "@/lib/security/request-context";
import { writeAuditLog } from "@/lib/security/audit";
import { consumeRecoveryCode, verifyTotpCode } from "@/lib/security/totp";

export type VerifyTwoFactorState = {
  error?: string;
};

export async function verifyTwoFactorAction(
  _previousState: VerifyTwoFactorState,
  formData: FormData
): Promise<VerifyTwoFactorState> {
  const rawCode = String(formData.get("code") ?? "").trim();
  const challenge = await getActiveChallenge("LOGIN_TOTP");

  if (!challenge || !challenge.adminUser.encryptedTwoFactorSecret) {
    return { error: "Sessão de verificação expirada. Entre novamente." };
  }

  const context = await getRequestContext();
  const isTotp = /^\d{6}$/.test(rawCode);
  const valid = isTotp
    ? await verifyTotpCode(challenge.adminUser.encryptedTwoFactorSecret, rawCode)
    : await consumeRecoveryCode(challenge.adminUserId, rawCode);

  if (!valid) {
    await incrementChallengeAttempts(challenge.id);
    return { error: "Código inválido." };
  }

  await prisma.adminUser.update({
    where: { id: challenge.adminUserId },
    data: {
      lastLoginAt: new Date()
    }
  });

  await consumeChallenge(challenge.id);
  await createAdminSession(challenge.adminUserId, context);

  await writeAuditLog({
    adminUserId: challenge.adminUserId,
    action: isTotp ? "LOGIN_SUCCESS" : "RECOVERY_CODE_USED",
    entity: "AdminUser",
    entityId: challenge.adminUserId,
    ipAddress: context.ipAddress,
    userAgent: context.userAgent
  });

  if (!isTotp) {
    await writeAuditLog({
      adminUserId: challenge.adminUserId,
      action: "LOGIN_SUCCESS",
      entity: "AdminUser",
      entityId: challenge.adminUserId,
      ipAddress: context.ipAddress,
      userAgent: context.userAgent
    });
  }

  redirect("/admin");
}
