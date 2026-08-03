import { AdminShell } from "@/components/admin/admin-shell";
import { requirePermissionForPage } from "@/lib/admin/authorization";

export default async function AdminContactsComingSoonPage() {
  const { admin } = await requirePermissionForPage("contacts.manage");
  return (
    <AdminShell admin={admin} currentPath="/admin/contatos" breadcrumbs={[{ label: "Contatos" }]} title="Contatos">
      <div className="rounded-md border border-border bg-white p-8 shadow-soft">
        <h2 className="font-display text-3xl font-semibold text-brand-forest">Em breve</h2>
        <p className="mt-2 text-sm text-brand-cocoa">As mensagens do formulário de contato serão tratadas em etapa futura.</p>
      </div>
    </AdminShell>
  );
}
