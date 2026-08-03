"use server";

import { getActiveChallenge, consumeChallenge, incrementChallengeAttempts } from "@/lib/auth/challenge";
import { createAdminSession } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import { getRequestContext } from "@/lib/security/request-context";
import { writeAuditLog } from "@/lib/security/audit";
import { generateRecoveryCodes, verifyTotpCode } from "@/lib/security/totp";
import { totpCodeSchema } from "@/lib/validations/auth";

export type SetupTwoFactorState = {
  error?: string;
  recoveryCodes?: string[];
};

export async function confirmTwoFactorSetupAction(
  _previousState: SetupTwoFactorState,
  formData: FormData
): Promise<SetupTwoFactorState> {
  const parsed = totpCodeSchema.safeParse({
    code: formData.get("code")
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Informe o código corretamente." };
  }

  const challenge = await getActiveChallenge("SETUP_TOTP");

  if (!challenge || !challenge.adminUser.encryptedTwoFactorSecret) {
    return { error: "Sessão de configuração expirada. Entre novamente." };
  }

  const context = await getRequestContext();
  const isValidCode = await verifyTotpCode(challenge.adminUser.encryptedTwoFactorSecret, parsed.data.code);

  if (!isValidCode) {
    await incrementChallengeAttempts(challenge.id);
    return { error: "Código inválido. Verifique o aplicativo autenticador." };
  }

  await prisma.adminRecoveryCode.deleteMany({
    where: { adminUserId: challenge.adminUserId }
  });

  const recoveryCodes = await generateRecoveryCodes(challenge.adminUserId);

  await prisma.adminUser.update({
    where: { id: challenge.adminUserId },
    data: {
      twoFactorEnabled: true,
      twoFactorConfirmedAt: new Date(),
      status: "ACTIVE",
      lastLoginAt: new Date()
    }
  });

  await consumeChallenge(challenge.id);
  await createAdminSession(challenge.adminUserId, context);

  await writeAuditLog({
    adminUserId: challenge.adminUserId,
    action: "TWO_FACTOR_ENABLED",
    entity: "AdminUser",
    entityId: challenge.adminUserId,
    ipAddress: context.ipAddress,
    userAgent: context.userAgent
  });

  await writeAuditLog({
    adminUserId: challenge.adminUserId,
    action: "LOGIN_SUCCESS",
    entity: "AdminUser",
    entityId: challenge.adminUserId,
    ipAddress: context.ipAddress,
    userAgent: context.userAgent
  });

  return { recoveryCodes };
}
