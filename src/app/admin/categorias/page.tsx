import Link from "next/link";
import { Prisma } from "@prisma/client";
import { AdminShell } from "@/components/admin/admin-shell";
import { ConfirmSubmitButton } from "@/components/admin/confirm-submit-button";
import { EmptyState } from "@/components/admin/empty-state";
import { Notice } from "@/components/admin/notice";
import { StatusBadge } from "@/components/admin/status-badge";
import { requirePermissionForPage } from "@/lib/admin/authorization";
import { getCurrentSessionCsrfToken } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import { deleteCategoryAction, toggleCategoryStatusAction } from "@/app/admin/categorias/actions";

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function stringParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function AdminCategoriesPage({ searchParams }: PageProps) {
  const params = searchParams ? await searchParams : {};
  const { admin } = await requirePermissionForPage("categories.manage");
  const csrfToken = (await getCurrentSessionCsrfToken()) ?? "";
  const query = stringParam(params.q)?.trim() ?? "";
  const status = stringParam(params.status) ?? "all";
  const sort = stringParam(params.sort) ?? "displayOrder";
  const success = stringParam(params.sucesso);
  const error = stringParam(params.erro);

  const where: Prisma.CategoryWhereInput = {
    deletedAt: null,
    ...(status === "active" ? { isActive: true } : {}),
    ...(status === "inactive" ? { isActive: false } : {}),
    ...(query
      ? {
          OR: [
            { name: { contains: query, mode: "insensitive" } },
            { slug: { contains: query, mode: "insensitive" } },
            { description: { contains: query, mode: "insensitive" } }
          ]
        }
      : {})
  };

  const orderBy =
    sort === "name"
      ? [{ name: "asc" as const }]
      : sort === "recent"
        ? [{ createdAt: "desc" as const }]
        : [{ displayOrder: "asc" as const }, { name: "asc" as const }];

  const categories = await prisma.category.findMany({
    where,
    orderBy,
    include: {
      _count: {
        select: {
          products: { where: { deletedAt: null } }
        }
      }
    }
  });

  return (
    <AdminShell
      admin={admin}
      currentPath="/admin/categorias"
      breadcrumbs={[{ label: "Categorias" }]}
      title="Categorias"
      description="Organize as familias de bolsas exibidas no catalogo."
    >
      <div className="grid gap-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <form className="grid gap-3 rounded-md border border-border bg-white p-4 shadow-soft md:grid-cols-[1fr_150px_150px_auto]">
            <input
              name="q"
              defaultValue={query}
              placeholder="Buscar categoria"
              className="min-h-11 rounded-md border border-border px-3 text-sm outline-none focus:border-brand-forest"
            />
            <select name="status" defaultValue={status} className="min-h-11 rounded-md border border-border px-3 text-sm">
              <option value="all">Todos</option>
              <option value="active">Ativos</option>
              <option value="inactive">Inativos</option>
            </select>
            <select name="sort" defaultValue={sort} className="min-h-11 rounded-md border border-border px-3 text-sm">
              <option value="displayOrder">Ordem</option>
              <option value="name">Nome</option>
              <option value="recent">Recentes</option>
            </select>
            <button className="min-h-11 rounded-md bg-brand-forest px-4 text-sm font-semibold text-brand-gold">Filtrar</button>
          </form>
          <Link
            href="/admin/categorias/nova"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-brand-forest px-5 text-sm font-semibold text-brand-gold transition hover:bg-brand-ink"
          >
            Nova categoria
          </Link>
        </div>

        <Notice type="success" message={success} />
        <Notice type="error" message={error} />

        {categories.length === 0 ? (
          <EmptyState
            title="Nenhuma categoria encontrada"
            description="Crie uma categoria para agrupar produtos no catalogo."
            action={
              <Link
                href="/admin/categorias/nova"
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-brand-forest px-5 text-sm font-semibold text-brand-gold"
              >
                Criar categoria
              </Link>
            }
          />
        ) : (
          <div className="overflow-hidden rounded-md border border-border bg-white shadow-soft">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-border text-sm">
                <thead className="bg-brand-sand/50 text-left text-xs uppercase tracking-[0.12em] text-brand-cocoa">
                  <tr>
                    <th className="px-4 py-3">Nome</th>
                    <th className="px-4 py-3">Slug</th>
                    <th className="px-4 py-3">Produtos</th>
                    <th className="px-4 py-3">Ordem</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Acoes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {categories.map((category) => (
                    <tr key={category.id}>
                      <td className="px-4 py-4 font-semibold text-brand-ink">{category.name}</td>
                      <td className="px-4 py-4 font-mono text-xs text-brand-cocoa">{category.slug}</td>
                      <td className="px-4 py-4 text-brand-cocoa">{category._count.products}</td>
                      <td className="px-4 py-4 text-brand-cocoa">{category.displayOrder}</td>
                      <td className="px-4 py-4">
                        <StatusBadge active={category.isActive} />
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex flex-wrap justify-end gap-2">
                          <Link
                            href={`/admin/categorias/${category.id}/editar`}
                            className="inline-flex min-h-10 items-center rounded-md border border-border px-3 font-semibold text-brand-forest hover:border-brand-gold"
                          >
                            Editar
                          </Link>
                          <form action={toggleCategoryStatusAction}>
                            <input name="csrfToken" type="hidden" value={csrfToken} />
                            <input name="categoryId" type="hidden" value={category.id} />
                            <ConfirmSubmitButton message="Alterar o status desta categoria?" variant="secondary">
                              {category.isActive ? "Inativar" : "Ativar"}
                            </ConfirmSubmitButton>
                          </form>
                          <form action={deleteCategoryAction}>
                            <input name="csrfToken" type="hidden" value={csrfToken} />
                            <input name="categoryId" type="hidden" value={category.id} />
                            <ConfirmSubmitButton message="Excluir definitivamente esta categoria?">
                              Excluir
                            </ConfirmSubmitButton>
                          </form>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
