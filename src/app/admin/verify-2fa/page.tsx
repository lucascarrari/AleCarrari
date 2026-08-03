import { redirect } from "next/navigation";
import { getActiveChallenge } from "@/lib/auth/challenge";
import { VerifyTwoFactorForm } from "@/app/admin/verify-2fa/verify-form";

export default async function VerifyTwoFactorPage() {
  const challenge = await getActiveChallenge("LOGIN_TOTP");

  if (!challenge) {
    redirect("/admin/login");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-ivory px-6 py-12">
      <section className="w-full max-w-md rounded-md border border-border bg-white p-8 shadow-soft">
        <p className="text-sm uppercase tracking-[0.22em] text-brand-caramel">Verificação em dois fatores</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-brand-ink">Confirme o acesso</h1>
        <p className="mt-3 text-sm leading-6 text-brand-cocoa">
          Informe o código do aplicativo autenticador ou um código de recuperação de uso único.
        </p>
        <VerifyTwoFactorForm />
      </section>
    </main>
  );
}
