import Image from "next/image";
import Link from "next/link";
import type { CatalogProduct } from "@/lib/catalog";
import { formatCurrency } from "@/lib/catalog";

export function ProductCard({ product }: { product: CatalogProduct }) {
  const image = product.images[0];

  return (
    <article className="group overflow-hidden rounded-md border border-border bg-white shadow-soft">
      <Link href={`/produto/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-brand-sand">
          {image ? (
            <Image
              src={image.url}
              alt={image.altText}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          ) : null}
          <div className="absolute left-3 top-3 rounded-full bg-brand-forest px-3 py-1 text-xs font-semibold text-brand-gold">
            Sob encomenda
          </div>
          {product.isFeatured ? (
            <div className="absolute right-3 top-3 rounded-full bg-brand-gold px-3 py-1 text-xs font-semibold text-brand-forest">
              Destaque
            </div>
          ) : null}
        </div>
      </Link>

      <div className="grid gap-3 p-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-brand-moss">{product.category.name}</p>
          <h3 className="mt-1 font-display text-2xl font-semibold leading-tight text-brand-ink">{product.name}</h3>
        </div>
        <p className="line-clamp-2 text-sm leading-6 text-brand-cocoa">{product.shortDescription}</p>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5" aria-label="Cores disponíveis">
            {product.colors.map(({ color }) => (
              <span
                key={color.id}
                className="h-5 w-5 rounded-full border border-black/15"
                style={{ backgroundColor: color.hexCode }}
                title={color.name}
              />
            ))}
          </div>
          <p className="text-sm font-semibold text-brand-forest">A partir de {formatCurrency(product.basePriceCents)}</p>
        </div>
        <Link
          href={`/produto/${product.slug}`}
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-brand-forest px-4 text-sm font-semibold text-brand-gold transition hover:bg-brand-ink"
        >
          Ver detalhes
        </Link>
      </div>
    </article>
  );
}
