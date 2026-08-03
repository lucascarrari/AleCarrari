import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { requireAuthenticatedAdmin } from "@/lib/admin/authorization";

export default async function AccessDeniedPage() {
  const { admin } = await requireAuthenticatedAdmin();

  return (
    <AdminShell
      admin={admin}
      currentPath="/admin/acesso-negado"
      breadcrumbs={[{ label: "Acesso negado" }]}
      title="Acesso negado"
      description="Sua conta não possui permissão para acessar esta área."
    >
      <section className="rounded-md border border-border bg-white p-8 shadow-soft">
        <p className="max-w-2xl text-sm leading-6 text-brand-cocoa">
          As permissões administrativas são verificadas no servidor. Se você acredita que deveria acessar esta área,
          solicite a alteração de função para um OWNER.
        </p>
        <Link
          href="/admin"
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md bg-brand-forest px-5 text-sm font-semibold text-brand-gold"
        >
          Voltar ao painel
        </Link>
      </section>
    </AdminShell>
  );
}
