"use client";

export default function AdminError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-ivory px-5">
      <section className="max-w-lg rounded-md border border-border bg-white p-8 text-center shadow-soft">
        <h1 className="font-display text-4xl font-semibold text-brand-forest">Algo saiu do esperado</h1>
        <p className="mt-3 text-sm leading-6 text-brand-cocoa">
          Não foi possível carregar esta área administrativa. Tente novamente.
        </p>
        <button
          onClick={reset}
          className="mt-6 min-h-11 rounded-md bg-brand-forest px-5 text-sm font-semibold text-brand-gold"
        >
          Tentar novamente
        </button>
      </section>
    </main>
  );
}
