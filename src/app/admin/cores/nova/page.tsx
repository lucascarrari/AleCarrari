import { AdminShell } from "@/components/admin/admin-shell";
import { ColorForm } from "@/components/admin/color-form";
import { createColorAction } from "@/app/admin/cores/actions";
import { requirePermissionForPage } from "@/lib/admin/authorization";
import { getCurrentSessionCsrfToken } from "@/lib/auth/session";
import { createColorInitialState } from "@/lib/admin/taxonomy-form-state";

export default async function NewColorPage() {
  const { admin } = await requirePermissionForPage("colors.manage");
  const csrfToken = (await getCurrentSessionCsrfToken()) ?? "";

  return (
    <AdminShell
      admin={admin}
      currentPath="/admin/cores"
      breadcrumbs={[{ label: "Cores", href: "/admin/cores" }, { label: "Nova" }]}
      title="Nova cor"
      description="Cadastre uma cor ou textura para variacoes de produto."
    >
      <ColorForm action={createColorAction} csrfToken={csrfToken} initialState={createColorInitialState()} submitLabel="Criar cor" />
    </AdminShell>
  );
}
