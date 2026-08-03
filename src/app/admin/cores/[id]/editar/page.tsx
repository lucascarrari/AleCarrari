import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { ColorForm } from "@/components/admin/color-form";
import { updateColorAction } from "@/app/admin/cores/actions";
import { requirePermissionForPage } from "@/lib/admin/authorization";
import { createColorInitialState } from "@/lib/admin/taxonomy-form-state";
import { getCurrentSessionCsrfToken } from "@/lib/auth/session";
import { prisma } from "@/lib/db";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditColorPage({ params }: PageProps) {
  const { id } = await params;
  const { admin } = await requirePermissionForPage("colors.manage");
  const csrfToken = (await getCurrentSessionCsrfToken()) ?? "";
  const color = await prisma.color.findFirst({
    where: { id, deletedAt: null }
  });

  if (!color) {
    notFound();
  }

  const action = updateColorAction.bind(null, color.id);

  return (
    <AdminShell
      admin={admin}
      currentPath="/admin/cores"
      breadcrumbs={[{ label: "Cores", href: "/admin/cores" }, { label: color.name }]}
      title="Editar cor"
      description="Atualize a cor, slug, amostra visual e status."
    >
      <ColorForm
        action={action}
        csrfToken={csrfToken}
        initialState={createColorInitialState({
          name: color.name,
          slug: color.slug,
          hexCode: color.hexCode,
          swatchImage: color.swatchImage ?? "",
          displayOrder: String(color.displayOrder),
          isActive: color.isActive
        })}
        submitLabel="Salvar cor"
      />
    </AdminShell>
  );
}
