import Image from "next/image";
import Link from "next/link";

export function PublicHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/20 bg-brand-forest/95 text-brand-ivory backdrop-blur">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-5 px-5 md:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Ale Carrari - página inicial">
          <Image
            src="/assets/ale-carrari/brand/monogram-ac.png"
            alt=""
            width={42}
            height={42}
            className="h-10 w-10 rounded-full border border-brand-gold/40 object-cover"
            priority
          />
          <span className="font-display text-2xl font-semibold tracking-wide text-brand-gold">Ale Carrari</span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
          <Link className="transition hover:text-brand-gold" href="/">
            Início
          </Link>
          <Link className="transition hover:text-brand-gold" href="/catalogo">
            Catálogo
          </Link>
          <Link className="transition hover:text-brand-gold" href="/#como-encomendar">
            Como encomendar
          </Link>
          <Link className="transition hover:text-brand-gold" href="/#sobre">
            Sobre
          </Link>
        </nav>

        <Link
          href="/catalogo"
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-brand-gold/70 px-4 text-sm font-semibold text-brand-gold transition hover:bg-brand-gold hover:text-brand-forest"
        >
          Ver modelos
        </Link>
      </div>
    </header>
  );
}
