import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { AdminRole } from "@prisma/client";
import { prisma } from "@/lib/db";
import { ADMIN_SESSION_COOKIE, SESSION_TTL_SECONDS } from "@/lib/auth/constants";
import { constantTimeEqual, newSecureToken, sha256 } from "@/lib/security/crypto";

export async function createAdminSession(adminUserId: string, context: { ipAddress?: string | null; userAgent?: string | null }) {
  const token = newSecureToken();
  const tokenHash = sha256(token);
  const csrfToken = newSecureToken(24);
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000);

  await prisma.adminSession.create({
    data: {
      adminUserId,
      tokenHash,
      csrfToken,
      expiresAt,
      ipAddress: context.ipAddress,
      userAgent: context.userAgent
    }
  });

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS
  });
}

export async function destroyAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;

  if (token) {
    await prisma.adminSession.updateMany({
      where: {
        tokenHash: sha256(token),
        revokedAt: null
      },
      data: {
        revokedAt: new Date()
      }
    });
  }

  cookieStore.delete(ADMIN_SESSION_COOKIE);
}

export async function getCurrentAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;

  if (!token) {
    return null;
  }

  const session = await prisma.adminSession.findUnique({
    where: { tokenHash: sha256(token) },
    include: { adminUser: true }
  });

  if (
    !session ||
    session.revokedAt ||
    session.expiresAt <= new Date() ||
    session.adminUser.deletedAt ||
    session.adminUser.status !== "ACTIVE" ||
    !session.adminUser.twoFactorEnabled
  ) {
    return null;
  }

  return {
    session,
    admin: session.adminUser
  };
}

export async function getCurrentSessionCsrfToken(): Promise<string | null> {
  const current = await getCurrentAdmin();
  return current?.session.csrfToken ?? null;
}

export async function validateAdminCsrfToken(token: FormDataEntryValue | null): Promise<boolean> {
  const csrfToken = await getCurrentSessionCsrfToken();

  if (!csrfToken || typeof token !== "string") {
    return false;
  }

  return constantTimeEqual(csrfToken, token);
}

export async function requireAdmin() {
  const current = await getCurrentAdmin();

  if (!current) {
    redirect("/admin/login");
  }

  return current;
}

export async function requireRole(roles: AdminRole[]) {
  const current = await requireAdmin();

  if (!roles.includes(current.admin.role)) {
    redirect("/admin");
  }

  return current;
}
