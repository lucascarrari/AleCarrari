import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/public/product-card";
import { PublicFooter } from "@/components/public/public-footer";
import { PublicHeader } from "@/components/public/public-header";
import { getCatalogCategories, getFeaturedProducts } from "@/lib/catalog";

export default async function HomePage() {
  const [featuredProducts, categories] = await Promise.all([getFeaturedProducts(), getCatalogCategories()]);
  const heroProduct = featuredProducts[0];
  const heroImage = heroProduct?.images[0]?.url ?? "/assets/ale-carrari/products/tote-fitness-sage-02.png";

  return (
    <>
      <PublicHeader />
      <main className="bg-brand-ivory">
        <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-brand-forest text-brand-ivory">
          <Image
            src={heroImage}
            alt="Bolsa Ale Carrari em destaque"
            fill
            sizes="100vw"
            className="object-cover opacity-55"
            priority
          />
          <div className="absolute inset-0 bg-brand-forest/45" />
          <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl flex-col justify-center px-5 py-20 md:px-8">
            <p className="text-sm uppercase tracking-[0.3em] text-brand-gold">Luxo artesanal contemporâneo</p>
            <h1 className="mt-5 max-w-3xl font-display text-5xl font-semibold leading-[0.98] text-brand-ivory md:text-7xl">
              Bolsas feitas para combinar com você.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-sand">
              Escolha seu modelo, selecione sua cor preferida e faça sua encomenda diretamente pelo WhatsApp.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/catalogo"
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-brand-gold px-6 text-sm font-semibold text-brand-forest transition hover:bg-brand-sand"
              >
                Conheça os modelos
              </Link>
              <a
                href="#como-encomendar"
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-brand-gold/70 px-6 text-sm font-semibold text-brand-gold transition hover:bg-brand-gold hover:text-brand-forest"
              >
                Como encomendar
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-brand-moss">Seleção Ale Carrari</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-brand-ink md:text-5xl">
                Modelos em destaque
              </h2>
            </div>
            <Link className="text-sm font-semibold text-brand-forest underline-offset-4 hover:underline" href="/catalogo">
              Ver catálogo completo
            </Link>
          </div>
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="bg-white px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm uppercase tracking-[0.24em] text-brand-moss">Categorias</p>
            <div className="mt-6 grid gap-3 md:grid-cols-3">
              {categories.slice(0, 6).map((category) => (
                <Link
                  key={category.id}
                  href={`/catalogo?categoria=${category.slug}`}
                  className="rounded-md border border-border bg-brand-ivory p-5 transition hover:border-brand-gold hover:bg-brand-sand/50"
                >
                  <h3 className="font-display text-2xl font-semibold text-brand-forest">{category.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-brand-cocoa">{category.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="como-encomendar" className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-brand-moss">Sob encomenda</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-brand-ink md:text-5xl">
                Do catálogo ao atendimento, sem checkout automático.
              </h2>
              <p className="mt-5 text-base leading-8 text-brand-cocoa">
                Cada peça é produzida após confirmação. O prazo, pagamento e detalhes finais são combinados no
                atendimento personalizado.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                "Escolha seu modelo",
                "Selecione a cor",
                "Informe seus dados",
                "Envie pelo WhatsApp",
                "Confirme os detalhes",
                "Aguarde a produção"
              ].map((step, index) => (
                <div key={step} className="rounded-md border border-border bg-white p-5 shadow-soft">
                  <span className="font-display text-3xl font-semibold text-brand-gold">{String(index + 1).padStart(2, "0")}</span>
                  <p className="mt-3 font-semibold text-brand-forest">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="sobre" className="bg-brand-forest px-5 py-16 text-brand-ivory md:px-8 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-brand-moss">
              <Image
                src="/assets/ale-carrari/brand/logo-card-green.png"
                alt="Identidade visual Ale Carrari em verde e dourado"
                fill
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-brand-gold">Ale Carrari</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-brand-ivory md:text-6xl">
                Acabamento artesanal com leitura contemporânea.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-sand">
                A marca combina formas práticas, materiais selecionados e uma paleta sofisticada para criar bolsas que
                acompanham diferentes momentos da rotina com presença e delicadeza.
              </p>
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
