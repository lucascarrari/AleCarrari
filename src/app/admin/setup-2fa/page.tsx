import Image from "next/image";
import { redirect } from "next/navigation";
import { getActiveChallenge } from "@/lib/auth/challenge";
import { prisma } from "@/lib/db";
import { decryptSecret } from "@/lib/security/crypto";
import { createTotpSecret, encryptTotpSecret, getTotpQrCodeDataUrl } from "@/lib/security/totp";
import { SetupTwoFactorForm } from "@/app/admin/setup-2fa/setup-form";

export default async function SetupTwoFactorPage() {
  const challenge = await getActiveChallenge("SETUP_TOTP");

  if (!challenge) {
    redirect("/admin/login");
  }

  if (challenge.adminUser.twoFactorEnabled) {
    redirect("/admin");
  }

  let secret = challenge.adminUser.encryptedTwoFactorSecret
    ? decryptSecret(challenge.adminUser.encryptedTwoFactorSecret)
    : null;

  if (!secret) {
    secret = createTotpSecret();
    await prisma.adminUser.update({
      where: { id: challenge.adminUserId },
      data: {
        encryptedTwoFactorSecret: encryptTotpSecret(secret)
      }
    });
  }

  const qrCodeDataUrl = await getTotpQrCodeDataUrl(challenge.adminUser.email, secret);

  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-ivory px-6 py-12">
      <section className="w-full max-w-xl rounded-md border border-border bg-white p-8 shadow-soft">
        <p className="text-sm uppercase tracking-[0.22em] text-brand-caramel">Segurança obrigatória</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-brand-ink">Configure o 2FA</h1>
        <p className="mt-3 text-sm leading-6 text-brand-cocoa">
          Escaneie o QR Code no Google Authenticator, Microsoft Authenticator, Authy, 1Password ou Bitwarden.
        </p>

        <div className="mt-7 flex flex-col gap-5 rounded-md bg-brand-ivory p-5 sm:flex-row sm:items-center">
          <Image src={qrCodeDataUrl} alt="QR Code para configurar autenticação em dois fatores" width={220} height={220} />
          <div>
            <p className="text-sm font-semibold text-brand-ink">Chave manual</p>
            <p className="mt-2 break-all rounded-md border border-border bg-white p-3 font-mono text-sm text-brand-cocoa">
              {secret}
            </p>
          </div>
        </div>

        <SetupTwoFactorForm />
      </section>
    </main>
  );
}
