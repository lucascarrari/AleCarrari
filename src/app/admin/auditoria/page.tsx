import { AdminShell } from "@/components/admin/admin-shell";
import { requirePermissionForPage } from "@/lib/admin/authorization";

export default async function AdminAuditComingSoonPage() {
  const { admin } = await requirePermissionForPage("audit.read");
  return (
    <AdminShell admin={admin} currentPath="/admin/auditoria" breadcrumbs={[{ label: "Auditoria" }]} title="Auditoria">
      <div className="rounded-md border border-border bg-white p-8 shadow-soft">
        <h2 className="font-display text-3xl font-semibold text-brand-forest">Em breve</h2>
        <p className="mt-2 text-sm text-brand-cocoa">Consulta completa de auditoria será liberada em etapa de segurança.</p>
      </div>
    </AdminShell>
  );
}
