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
import { deleteColorAction, toggleColorStatusAction } from "@/app/admin/cores/actions";

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function stringParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function AdminColorsPage({ searchParams }: PageProps) {
  const params = searchParams ? await searchParams : {};
  const { admin } = await requirePermissionForPage("colors.manage");
  const csrfToken = (await getCurrentSessionCsrfToken()) ?? "";
  const query = stringParam(params.q)?.trim() ?? "";
  const status = stringParam(params.status) ?? "all";
  const sort = stringParam(params.sort) ?? "displayOrder";
  const success = stringParam(params.sucesso);
  const error = stringParam(params.erro);

  const where: Prisma.ColorWhereInput = {
    deletedAt: null,
    ...(status === "active" ? { isActive: true } : {}),
    ...(status === "inactive" ? { isActive: false } : {}),
    ...(query
      ? {
          OR: [
            { name: { contains: query, mode: "insensitive" } },
            { slug: { contains: query, mode: "insensitive" } },
            { hexCode: { contains: query, mode: "insensitive" } }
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

  const colors = await prisma.color.findMany({
    where,
    orderBy,
    include: {
      _count: {
        select: {
          products: { where: { product: { deletedAt: null } } }
        }
      }
    }
  });

  return (
    <AdminShell
      admin={admin}
      currentPath="/admin/cores"
      breadcrumbs={[{ label: "Cores" }]}
      title="Cores"
      description="Gerencie cores, texturas e amostras usadas nos produtos."
    >
      <div className="grid gap-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <form className="grid gap-3 rounded-md border border-border bg-white p-4 shadow-soft md:grid-cols-[1fr_150px_150px_auto]">
            <input
              name="q"
              defaultValue={query}
              placeholder="Buscar cor"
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
            href="/admin/cores/nova"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-brand-forest px-5 text-sm font-semibold text-brand-gold transition hover:bg-brand-ink"
          >
            Nova cor
          </Link>
        </div>

        <Notice type="success" message={success} />
        <Notice type="error" message={error} />

        {colors.length === 0 ? (
          <EmptyState
            title="Nenhuma cor encontrada"
            description="Crie cores e texturas para serem associadas aos produtos."
            action={
              <Link
                href="/admin/cores/nova"
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-brand-forest px-5 text-sm font-semibold text-brand-gold"
              >
                Criar cor
              </Link>
            }
          />
        ) : (
          <div className="overflow-hidden rounded-md border border-border bg-white shadow-soft">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-border text-sm">
                <thead className="bg-brand-sand/50 text-left text-xs uppercase tracking-[0.12em] text-brand-cocoa">
                  <tr>
                    <th className="px-4 py-3">Cor</th>
                    <th className="px-4 py-3">Slug</th>
                    <th className="px-4 py-3">Hex</th>
                    <th className="px-4 py-3">Produtos</th>
                    <th className="px-4 py-3">Ordem</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Acoes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {colors.map((color) => (
                    <tr key={color.id}>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className="h-8 w-8 rounded-full border border-border"
                            style={{ backgroundColor: color.hexCode }}
                          />
                          <span className="font-semibold text-brand-ink">{color.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 font-mono text-xs text-brand-cocoa">{color.slug}</td>
                      <td className="px-4 py-4 font-mono text-xs text-brand-cocoa">{color.hexCode}</td>
                      <td className="px-4 py-4 text-brand-cocoa">{color._count.products}</td>
                      <td className="px-4 py-4 text-brand-cocoa">{color.displayOrder}</td>
                      <td className="px-4 py-4">
                        <StatusBadge active={color.isActive} />
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex flex-wrap justify-end gap-2">
                          <Link
                            href={`/admin/cores/${color.id}/editar`}
                            className="inline-flex min-h-10 items-center rounded-md border border-border px-3 font-semibold text-brand-forest hover:border-brand-gold"
                          >
                            Editar
                          </Link>
                          <form action={toggleColorStatusAction}>
                            <input name="csrfToken" type="hidden" value={csrfToken} />
                            <input name="colorId" type="hidden" value={color.id} />
                            <ConfirmSubmitButton message="Alterar o status desta cor?" variant="secondary">
                              {color.isActive ? "Inativar" : "Ativar"}
                            </ConfirmSubmitButton>
                          </form>
                          <form action={deleteColorAction}>
                            <input name="csrfToken" type="hidden" value={csrfToken} />
                            <input name="colorId" type="hidden" value={color.id} />
                            <ConfirmSubmitButton message="Excluir definitivamente esta cor?">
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
