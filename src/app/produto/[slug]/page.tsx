import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicFooter } from "@/components/public/public-footer";
import { PublicHeader } from "@/components/public/public-header";
import { formatCurrency, getProductBySlug } from "@/lib/catalog";

type ProductPageParams = Promise<{
  slug: string;
}>;

export async function generateMetadata({ params }: { params: ProductPageParams }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Produto"
    };
  }

  return {
    title: product.seoTitle ?? product.name,
    description: product.seoDescription ?? product.shortDescription
  };
}

export default async function ProductPage({ params }: { params: ProductPageParams }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const primaryImage = product.images[0];

  return (
    <>
      <PublicHeader />
      <main className="bg-brand-ivory">
        <section className="mx-auto grid max-w-7xl gap-10 px-5 py-10 md:px-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="grid gap-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-brand-sand">
              {primaryImage ? (
                <Image
                  src={primaryImage.url}
                  alt={primaryImage.altText}
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover"
                  priority
                />
              ) : null}
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {product.images.slice(1).map((image) => (
                <div key={image.id} className="relative aspect-[4/3] overflow-hidden rounded-md bg-brand-sand">
                  <Image src={image.url} alt={image.altText} fill sizes="33vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Link href="/catalogo" className="text-sm font-semibold text-brand-moss underline-offset-4 hover:underline">
              Voltar ao catálogo
            </Link>
            <p className="mt-8 text-sm uppercase tracking-[0.22em] text-brand-moss">{product.category.name}</p>
            <h1 className="mt-3 font-display text-5xl font-semibold leading-tight text-brand-ink">{product.name}</h1>
            <p className="mt-5 text-lg leading-8 text-brand-cocoa">{product.shortDescription}</p>
            <p className="mt-6 font-display text-4xl font-semibold text-brand-forest">
              {formatCurrency(product.basePriceCents)}
            </p>
            <p className="mt-2 text-sm text-brand-cocoa">Valor inicial para produção sob encomenda.</p>

            <div className="mt-8 border-y border-border py-6">
              <p className="text-sm font-semibold text-brand-forest">Cores disponíveis</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {product.colors.map(({ color }) => (
                  <span
                    key={color.id}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-2 text-sm text-brand-cocoa"
                  >
                    <span className="h-5 w-5 rounded-full border border-black/15" style={{ backgroundColor: color.hexCode }} />
                    {color.name}
                  </span>
                ))}
              </div>
            </div>

            <dl className="mt-6 grid gap-4 text-sm">
              <div>
                <dt className="font-semibold text-brand-forest">Prazo estimado</dt>
                <dd className="mt-1 text-brand-cocoa">{product.productionTime}</dd>
              </div>
              {product.materials ? (
                <div>
                  <dt className="font-semibold text-brand-forest">Materiais</dt>
                  <dd className="mt-1 text-brand-cocoa">{product.materials}</dd>
                </div>
              ) : null}
              {product.dimensions ? (
                <div>
                  <dt className="font-semibold text-brand-forest">Dimensões</dt>
                  <dd className="mt-1 text-brand-cocoa">{product.dimensions}</dd>
                </div>
              ) : null}
              {product.careInstructions ? (
                <div>
                  <dt className="font-semibold text-brand-forest">Cuidados</dt>
                  <dd className="mt-1 text-brand-cocoa">{product.careInstructions}</dd>
                </div>
              ) : null}
            </dl>
          </aside>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8 md:pb-24">
          <div className="rounded-md bg-white p-6 shadow-soft md:p-8">
            <p className="text-sm uppercase tracking-[0.22em] text-brand-moss">Descrição</p>
            <p className="mt-4 max-w-4xl text-lg leading-8 text-brand-cocoa">{product.fullDescription}</p>
          </div>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
