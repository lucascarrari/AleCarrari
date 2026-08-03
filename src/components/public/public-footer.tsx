export function PublicFooter() {
  return (
    <footer className="bg-brand-forest px-5 py-10 text-brand-ivory md:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_1.2fr] md:items-end">
        <div>
          <p className="font-display text-3xl font-semibold text-brand-gold">Ale Carrari</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-brand-sand">
            Luxo artesanal contemporâneo em bolsas produzidas sob encomenda.
          </p>
        </div>
        <div className="grid gap-3 text-sm text-brand-sand md:justify-items-end">
          <p>Atendimento personalizado pelo WhatsApp</p>
          <p>Produtos sob encomenda · Brasil</p>
        </div>
      </div>
    </footer>
  );
}
