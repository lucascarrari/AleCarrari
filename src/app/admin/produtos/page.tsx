import { AdminShell } from "@/components/admin/admin-shell";
import { requirePermissionForPage } from "@/lib/admin/authorization";

export default async function AdminProductsComingSoonPage() {
  const { admin } = await requirePermissionForPage("products.manage");
  return (
    <AdminShell admin={admin} currentPath="/admin/produtos" breadcrumbs={[{ label: "Produtos" }]} title="Produtos">
      <div className="rounded-md border border-border bg-white p-8 shadow-soft">
        <h2 className="font-display text-3xl font-semibold text-brand-forest">Em breve</h2>
        <p className="mt-2 text-sm text-brand-cocoa">O cadastro completo de bolsas será implementado na próxima etapa.</p>
      </div>
    </AdminShell>
  );
}
