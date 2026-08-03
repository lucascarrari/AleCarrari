import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { CategoryForm } from "@/components/admin/category-form";
import { updateCategoryAction } from "@/app/admin/categorias/actions";
import { requirePermissionForPage } from "@/lib/admin/authorization";
import { createCategoryInitialState } from "@/lib/admin/taxonomy-form-state";
import { getCurrentSessionCsrfToken } from "@/lib/auth/session";
import { prisma } from "@/lib/db";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditCategoryPage({ params }: PageProps) {
  const { id } = await params;
  const { admin } = await requirePermissionForPage("categories.manage");
  const csrfToken = (await getCurrentSessionCsrfToken()) ?? "";
  const category = await prisma.category.findFirst({
    where: { id, deletedAt: null }
  });

  if (!category) {
    notFound();
  }

  const action = updateCategoryAction.bind(null, category.id);

  return (
    <AdminShell
      admin={admin}
      currentPath="/admin/categorias"
      breadcrumbs={[{ label: "Categorias", href: "/admin/categorias" }, { label: category.name }]}
      title="Editar categoria"
      description="Atualize dados de exibicao e organizacao."
    >
      <CategoryForm
        action={action}
        csrfToken={csrfToken}
        initialState={createCategoryInitialState({
          name: category.name,
          slug: category.slug,
          description: category.description ?? "",
          coverImage: category.coverImage ?? "",
          displayOrder: String(category.displayOrder),
          isActive: category.isActive
        })}
        submitLabel="Salvar categoria"
      />
    </AdminShell>
  );
}
