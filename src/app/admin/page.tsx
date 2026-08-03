import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { requireAuthenticatedAdmin } from "@/lib/admin/authorization";
import { prisma } from "@/lib/db";

function formatDate(date: Date | null) {
  if (!date) {
    return "Sem registro";
  }

  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
  }).format(date);
}

export default async function AdminDashboardPage() {
  const { admin } = await requireAuthenticatedAdmin();

  const [productsTotal, activeProducts, featuredProducts, categoriesTotal, colorsTotal, recentAudits] = await Promise.all([
    prisma.product.count({ where: { deletedAt: null } }),
    prisma.product.count({ where: { deletedAt: null, status: "PUBLISHED" } }),
    prisma.product.count({ where: { deletedAt: null, isFeatured: true } }),
    prisma.category.count({ where: { deletedAt: null } }),
    prisma.color.count({ where: { deletedAt: null } }),
    prisma.auditLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      include: { adminUser: { select: { name: true } } }
    })
  ]);

  return (
    <AdminShell
      admin={admin}
      currentPath="/admin"
      title="Dashboard"
      description="Resumo operacional real do catalogo e dos cadastros base."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {[
          ["Produtos", productsTotal],
          ["Publicados", activeProducts],
          ["Destaques", featuredProducts],
          ["Categorias", categoriesTotal],
          ["Cores", colorsTotal]
        ].map(([label, value]) => (
          <article key={label} className="rounded-md border border-border bg-white p-5 shadow-soft">
            <p className="text-sm font-medium text-brand-cocoa">{label}</p>
            <strong className="mt-3 block font-display text-4xl text-brand-forest">{value}</strong>
          </article>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_380px]">
        <section className="rounded-md border border-border bg-white p-6 shadow-soft">
          <h2 className="font-display text-2xl font-semibold text-brand-forest">Atividades recentes</h2>
          {recentAudits.length === 0 ? (
            <p className="mt-4 text-sm text-brand-cocoa">Ainda nao ha atividades registradas alem do acesso inicial.</p>
          ) : (
            <div className="mt-4 divide-y divide-border">
              {recentAudits.map((audit) => (
                <article key={audit.id} className="py-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-brand-ink">{audit.action}</p>
                    <time className="text-xs text-brand-cocoa">{formatDate(audit.createdAt)}</time>
                  </div>
                  <p className="mt-1 text-sm text-brand-cocoa">
                    {audit.adminUser?.name ?? "Sistema"} em {audit.entity}
                    {audit.result === "FAILURE" ? ` - falhou: ${audit.errorMessage ?? "sem detalhe"}` : ""}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>

        <aside className="grid gap-4">
          <section className="rounded-md border border-border bg-white p-6 shadow-soft">
            <h2 className="font-display text-2xl font-semibold text-brand-forest">Sessao</h2>
            <p className="mt-3 text-sm leading-6 text-brand-cocoa">
              {admin.name} · {admin.role}
              <br />
              Ultimo login: {formatDate(admin.lastLoginAt)}
            </p>
          </section>

          <section className="rounded-md border border-border bg-white p-6 shadow-soft">
            <h2 className="font-display text-2xl font-semibold text-brand-forest">Atalhos</h2>
            <div className="mt-4 grid gap-3">
              <Link
                href="/admin/categorias/nova"
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-brand-forest px-4 text-sm font-semibold text-brand-gold transition hover:bg-brand-ink"
              >
                Nova categoria
              </Link>
              <Link
                href="/admin/cores/nova"
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-brand-forest px-4 text-sm font-semibold text-brand-forest transition hover:bg-brand-sand"
              >
                Nova cor
              </Link>
            </div>
          </section>
        </aside>
      </div>
    </AdminShell>
  );
}
