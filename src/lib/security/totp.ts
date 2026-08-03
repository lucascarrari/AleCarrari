import { generateSecret, generateURI, verify } from "otplib";
import QRCode from "qrcode";
import { encryptSecret, decryptSecret, hmacLikeHash, newSecureToken } from "@/lib/security/crypto";
import { prisma } from "@/lib/db";

export function createTotpSecret(): string {
  return generateSecret({ length: 20 });
}

export function encryptTotpSecret(secret: string): string {
  return encryptSecret(secret);
}

export async function verifyTotpCode(encryptedSecret: string, code: string): Promise<boolean> {
  const secret = decryptSecret(encryptedSecret);
  const result = await verify({
    secret,
    token: code.replace(/\s/g, ""),
    digits: 6,
    period: 30,
    epochTolerance: 30
  });

  return result.valid;
}

export function getTotpUri(email: string, secret: string): string {
  return generateURI({
    issuer: "Ale Carrari Admin",
    label: email,
    secret,
    digits: 6,
    period: 30
  });
}

export async function getTotpQrCodeDataUrl(email: string, secret: string): Promise<string> {
  return QRCode.toDataURL(getTotpUri(email, secret), {
    errorCorrectionLevel: "M",
    margin: 1,
    width: 220
  });
}

export async function generateRecoveryCodes(adminUserId: string): Promise<string[]> {
  const codes = Array.from({ length: 10 }, () => newSecureToken(9).replace(/[-_]/g, "").slice(0, 10).toUpperCase());

  await prisma.adminRecoveryCode.createMany({
    data: codes.map((code) => ({
      adminUserId,
      codeHash: hmacLikeHash(code)
    }))
  });

  return codes;
}

export async function consumeRecoveryCode(adminUserId: string, code: string): Promise<boolean> {
  const codeHash = hmacLikeHash(code.trim().toUpperCase());
  const recoveryCode = await prisma.adminRecoveryCode.findFirst({
    where: {
      adminUserId,
      codeHash,
      usedAt: null
    }
  });

  if (!recoveryCode) {
    return false;
  }

  await prisma.adminRecoveryCode.update({
    where: { id: recoveryCode.id },
    data: { usedAt: new Date() }
  });

  return true;
}
