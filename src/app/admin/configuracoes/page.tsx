import { AdminShell } from "@/components/admin/admin-shell";
import { requirePermissionForPage } from "@/lib/admin/authorization";

export default async function AdminSettingsComingSoonPage() {
  const { admin } = await requirePermissionForPage("settings.manage_public");
  return (
    <AdminShell admin={admin} currentPath="/admin/configuracoes" breadcrumbs={[{ label: "Configurações" }]} title="Configurações">
      <div className="rounded-md border border-border bg-white p-8 shadow-soft">
        <h2 className="font-display text-3xl font-semibold text-brand-forest">Em breve</h2>
        <p className="mt-2 text-sm text-brand-cocoa">Configurações públicas e institucionais serão implementadas depois.</p>
      </div>
    </AdminShell>
  );
}
