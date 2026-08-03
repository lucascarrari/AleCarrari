import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/public/product-card";
import { PublicFooter } from "@/components/public/public-footer";
import { PublicHeader } from "@/components/public/public-header";
import { getCatalogCategories, getCatalogProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Catálogo",
  description: "Catálogo de bolsas Ale Carrari sob encomenda."
};

type CatalogSearchParams = Promise<{
  busca?: string;
  categoria?: string;
  ordenar?: string;
}>;

export default async function CatalogPage({ searchParams }: { searchParams: CatalogSearchParams }) {
  const params = await searchParams;
  const query = params.busca?.trim() ?? "";
  const category = params.categoria ?? "todos";
  const sort = params.ordenar ?? "recentes";
  const [products, categories] = await Promise.all([
    getCatalogProducts({ query, category, sort }),
    getCatalogCategories()
  ]);

  return (
    <>
      <PublicHeader />
      <main className="min-h-screen bg-brand-ivory">
        <section className="bg-brand-forest px-5 py-14 text-brand-ivory md:px-8 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm uppercase tracking-[0.24em] text-brand-gold">Catálogo</p>
            <h1 className="mt-3 max-w-3xl font-display text-5xl font-semibold leading-tight md:text-7xl">
              Bolsas sob encomenda para rotina, trabalho e presença.
            </h1>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-8 md:px-8">
          <form className="grid gap-3 rounded-md border border-border bg-white p-4 shadow-soft md:grid-cols-[1fr_220px_190px_auto]">
            <input
              className="min-h-12 rounded-md border border-border px-4 text-sm"
              name="busca"
              placeholder="Buscar por modelo ou descrição"
              defaultValue={query}
            />
            <select className="min-h-12 rounded-md border border-border px-4 text-sm" name="categoria" defaultValue={category}>
              <option value="todos">Todas as categorias</option>
              {categories.map((item) => (
                <option key={item.id} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
            <select className="min-h-12 rounded-md border border-border px-4 text-sm" name="ordenar" defaultValue={sort}>
              <option value="recentes">Mais recentes</option>
              <option value="nome">Nome</option>
              <option value="menor-preco">Menor preço</option>
              <option value="maior-preco">Maior preço</option>
            </select>
            <button className="min-h-12 rounded-md bg-brand-forest px-5 text-sm font-semibold text-brand-gold transition hover:bg-brand-ink">
              Filtrar
            </button>
          </form>

          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href="/catalogo"
              className="rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-brand-forest transition hover:border-brand-gold"
            >
              Todos
            </Link>
            {categories.map((item) => (
              <Link
                key={item.id}
                href={`/catalogo?categoria=${item.slug}`}
                className="rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-brand-forest transition hover:border-brand-gold"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {products.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-md border border-border bg-white p-10 text-center shadow-soft">
              <h2 className="font-display text-3xl font-semibold text-brand-forest">Nenhum modelo encontrado</h2>
              <p className="mt-3 text-sm text-brand-cocoa">Tente buscar por outro nome, categoria ou descrição.</p>
            </div>
          )}
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
