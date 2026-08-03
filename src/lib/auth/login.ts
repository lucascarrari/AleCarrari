import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { createAdminChallenge } from "@/lib/auth/challenge";
import { LOGIN_LOCK_MINUTES, MAX_LOGIN_ATTEMPTS } from "@/lib/auth/constants";
import { verifyPassword } from "@/lib/security/password";
import { writeAuditLog } from "@/lib/security/audit";

type LoginInput = {
  email: string;
  password: string;
  ipAddress?: string | null;
  userAgent?: string | null;
};

export async function beginAdminLogin(input: LoginInput): Promise<{ error?: string }> {
  const email = input.email.trim().toLowerCase();
  const genericError = "E-mail ou senha inválidos.";

  const recentFailures = await prisma.loginAttempt.count({
    where: {
      email,
      successful: false,
      createdAt: {
        gte: new Date(Date.now() - LOGIN_LOCK_MINUTES * 60 * 1000)
      }
    }
  });

  if (recentFailures >= MAX_LOGIN_ATTEMPTS) {
    await recordFailure(email, null, "rate_limited", input);
    return { error: "Muitas tentativas. Aguarde alguns minutos e tente novamente." };
  }

  const admin = await prisma.adminUser.findUnique({
    where: { email }
  });

  if (!admin || admin.deletedAt || admin.status === "DISABLED") {
    await recordFailure(email, null, "invalid_credentials", input);
    return { error: genericError };
  }

  if (admin.lockedUntil && admin.lockedUntil > new Date()) {
    await recordFailure(email, admin.id, "locked", input);
    return { error: "Conta temporariamente bloqueada. Tente novamente mais tarde." };
  }

  const isValidPassword = await verifyPassword(admin.passwordHash, input.password);

  if (!isValidPassword) {
    const failedLoginCount = admin.failedLoginCount + 1;
    await prisma.adminUser.update({
      where: { id: admin.id },
      data: {
        failedLoginCount,
        lockedUntil:
          failedLoginCount >= MAX_LOGIN_ATTEMPTS
            ? new Date(Date.now() + LOGIN_LOCK_MINUTES * 60 * 1000)
            : null
      }
    });
    await recordFailure(email, admin.id, "invalid_credentials", input);
    return { error: genericError };
  }

  await prisma.adminUser.update({
    where: { id: admin.id },
    data: {
      failedLoginCount: 0,
      lockedUntil: null
    }
  });

  await prisma.loginAttempt.create({
    data: {
      adminUserId: admin.id,
      email,
      ipAddress: input.ipAddress,
      userAgent: input.userAgent,
      successful: true
    }
  });

  if (admin.twoFactorEnabled) {
    await createAdminChallenge(admin.id, "LOGIN_TOTP");
    redirect("/admin/verify-2fa");
  }

  await createAdminChallenge(admin.id, "SETUP_TOTP");
  redirect("/admin/setup-2fa");
}

async function recordFailure(
  email: string,
  adminUserId: string | null,
  reason: string,
  input: Pick<LoginInput, "ipAddress" | "userAgent">
) {
  await prisma.loginAttempt.create({
    data: {
      adminUserId,
      email,
      ipAddress: input.ipAddress,
      userAgent: input.userAgent,
      successful: false,
      reason
    }
  });

  await writeAuditLog({
    adminUserId,
    action: "LOGIN_FAILURE",
    entity: "AdminUser",
    entityId: adminUserId,
    ipAddress: input.ipAddress,
    userAgent: input.userAgent,
    result: "FAILURE",
    errorMessage: reason
  });
}
