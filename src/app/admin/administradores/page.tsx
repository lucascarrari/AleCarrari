import { AdminShell } from "@/components/admin/admin-shell";
import { requirePermissionForPage } from "@/lib/admin/authorization";

export default async function AdminUsersComingSoonPage() {
  const { admin } = await requirePermissionForPage("admins.manage");
  return (
    <AdminShell admin={admin} currentPath="/admin/administradores" breadcrumbs={[{ label: "Administradores" }]} title="Administradores">
      <div className="rounded-md border border-border bg-white p-8 shadow-soft">
        <h2 className="font-display text-3xl font-semibold text-brand-forest">Em breve</h2>
        <p className="mt-2 text-sm text-brand-cocoa">Gerenciamento de administradores será restrito ao OWNER.</p>
      </div>
    </AdminShell>
  );
}
