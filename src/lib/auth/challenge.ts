import { cookies } from "next/headers";
import type { AdminChallengeType } from "@prisma/client";
import { prisma } from "@/lib/db";
import { ADMIN_CHALLENGE_COOKIE, CHALLENGE_TTL_SECONDS } from "@/lib/auth/constants";
import { newSecureToken, sha256 } from "@/lib/security/crypto";

export async function createAdminChallenge(adminUserId: string, type: AdminChallengeType) {
  const token = newSecureToken();
  const tokenHash = sha256(token);
  const expiresAt = new Date(Date.now() + CHALLENGE_TTL_SECONDS * 1000);

  await prisma.adminLoginChallenge.create({
    data: {
      adminUserId,
      tokenHash,
      type,
      expiresAt
    }
  });

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_CHALLENGE_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: CHALLENGE_TTL_SECONDS
  });
}

export async function getActiveChallenge(type: AdminChallengeType) {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_CHALLENGE_COOKIE)?.value;

  if (!token) {
    return null;
  }

  const challenge = await prisma.adminLoginChallenge.findUnique({
    where: { tokenHash: sha256(token) },
    include: { adminUser: true }
  });

  if (
    !challenge ||
    challenge.type !== type ||
    challenge.consumedAt ||
    challenge.expiresAt <= new Date() ||
    challenge.attempts >= 5 ||
    challenge.adminUser.deletedAt ||
    challenge.adminUser.status === "BLOCKED" ||
    challenge.adminUser.status === "DISABLED"
  ) {
    return null;
  }

  return challenge;
}

export async function incrementChallengeAttempts(id: string) {
  await prisma.adminLoginChallenge.update({
    where: { id },
    data: {
      attempts: { increment: 1 }
    }
  });
}

export async function consumeChallenge(id: string) {
  await prisma.adminLoginChallenge.update({
    where: { id },
    data: { consumedAt: new Date() }
  });

  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_CHALLENGE_COOKIE);
}
