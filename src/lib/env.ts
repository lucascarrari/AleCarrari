function requireEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export function getAuthSecret(): string {
  return requireEnv("AUTH_SECRET");
}

export function getTotpEncryptionKey(): Buffer {
  const raw = requireEnv("TOTP_ENCRYPTION_KEY");
  const decoded = Buffer.from(raw, "base64");

  if (decoded.length !== 32) {
    throw new Error("TOTP_ENCRYPTION_KEY must be a base64 encoded 32-byte key.");
  }

  return decoded;
}

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}
