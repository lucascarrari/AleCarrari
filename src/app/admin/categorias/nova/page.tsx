import { AdminShell } from "@/components/admin/admin-shell";
import { CategoryForm } from "@/components/admin/category-form";
import { createCategoryAction } from "@/app/admin/categorias/actions";
import { requirePermissionForPage } from "@/lib/admin/authorization";
import { getCurrentSessionCsrfToken } from "@/lib/auth/session";
import { createCategoryInitialState } from "@/lib/admin/taxonomy-form-state";

export default async function NewCategoryPage() {
  const { admin } = await requirePermissionForPage("categories.manage");
  const csrfToken = (await getCurrentSessionCsrfToken()) ?? "";

  return (
    <AdminShell
      admin={admin}
      currentPath="/admin/categorias"
      breadcrumbs={[{ label: "Categorias", href: "/admin/categorias" }, { label: "Nova" }]}
      title="Nova categoria"
      description="Cadastre uma familia de produtos para organizar o catalogo."
    >
      <CategoryForm action={createCategoryAction} csrfToken={csrfToken} initialState={createCategoryInitialState()} submitLabel="Criar categoria" />
    </AdminShell>
  );
}
