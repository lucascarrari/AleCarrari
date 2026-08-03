import { AdminShell } from "@/components/admin/admin-shell";
import { requirePermissionForPage } from "@/lib/admin/authorization";

export default async function AdminOrdersComingSoonPage() {
  const { admin } = await requirePermissionForPage("orders.manage");
  return (
    <AdminShell admin={admin} currentPath="/admin/encomendas" breadcrumbs={[{ label: "Encomendas" }]} title="Encomendas">
      <div className="rounded-md border border-border bg-white p-8 shadow-soft">
        <h2 className="font-display text-3xl font-semibold text-brand-forest">Em breve</h2>
        <p className="mt-2 text-sm text-brand-cocoa">O gerenciamento de encomendas virá após o fluxo de solicitação.</p>
      </div>
    </AdminShell>
  );
}
