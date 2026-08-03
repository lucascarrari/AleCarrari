"use client";

import Link from "next/link";
import { useActionState, useEffect, useMemo, useState } from "react";
import { FormSubmitButton } from "@/components/admin/form-submit-button";
import { Notice } from "@/components/admin/notice";
import { slugify } from "@/lib/admin/slug";
import type { ColorFormFields, TaxonomyActionState } from "@/lib/admin/taxonomy-form-state";

type ColorFormProps = {
  action: (state: TaxonomyActionState<ColorFormFields>, formData: FormData) => Promise<TaxonomyActionState<ColorFormFields>>;
  initialState: TaxonomyActionState<ColorFormFields>;
  csrfToken: string;
  submitLabel: string;
};

function normalizeHexInput(value: string) {
  const next = value.trim().toUpperCase();
  return next.startsWith("#") ? next : `#${next}`;
}

export function ColorForm({ action, initialState, csrfToken, submitLabel }: ColorFormProps) {
  const [state, formAction] = useActionState(action, initialState);
  const [name, setName] = useState(state.fields.name);
  const [slug, setSlug] = useState(state.fields.slug);
  const [slugTouched, setSlugTouched] = useState(Boolean(state.fields.slug));
  const [hexCode, setHexCode] = useState(normalizeHexInput(state.fields.hexCode));

  useEffect(() => {
    setName(state.fields.name);
    setSlug(state.fields.slug);
    setSlugTouched(Boolean(state.fields.slug));
    setHexCode(normalizeHexInput(state.fields.hexCode));
  }, [state.fields]);

  const generatedSlug = useMemo(() => slugify(name), [name]);

  return (
    <form action={formAction} className="grid gap-5 rounded-md border border-border bg-white p-6 shadow-soft">
      <input name="csrfToken" type="hidden" value={csrfToken} />
      <Notice type="error" message={state.status === "error" ? state.message : undefined} />

      <label className="grid gap-2 text-sm font-semibold text-brand-forest">
        Nome
        <input
          name="name"
          value={name}
          onChange={(event) => {
            const nextName = event.target.value;
            setName(nextName);
            if (!slugTouched) {
              setSlug(slugify(nextName));
            }
          }}
          className="min-h-11 rounded-md border border-border px-3 text-brand-ink outline-none focus:border-brand-forest"
          required
        />
      </label>

      <label className="grid gap-2 text-sm font-semibold text-brand-forest">
        Slug
        <input
          name="slug"
          value={slug || generatedSlug}
          onChange={(event) => {
            setSlugTouched(true);
            setSlug(slugify(event.target.value));
          }}
          className="min-h-11 rounded-md border border-border px-3 text-brand-ink outline-none focus:border-brand-forest"
          required
        />
      </label>

      <div className="grid gap-4 md:grid-cols-[120px_1fr]">
        <label className="grid gap-2 text-sm font-semibold text-brand-forest">
          Amostra
          <input
            aria-label="Selecionar cor"
            type="color"
            value={hexCode}
            onChange={(event) => setHexCode(normalizeHexInput(event.target.value))}
            className="h-11 w-full rounded-md border border-border bg-white p-1"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-brand-forest">
          Hexadecimal
          <input
            name="hexCode"
            value={hexCode}
            onChange={(event) => setHexCode(normalizeHexInput(event.target.value))}
            className="min-h-11 rounded-md border border-border px-3 font-mono text-brand-ink outline-none focus:border-brand-forest"
            required
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm font-semibold text-brand-forest">
        Imagem de textura/amostra
        <input
          name="swatchImage"
          defaultValue={state.fields.swatchImage}
          placeholder="/assets/ale-carrari/catalogo/couro-verde.png"
          className="min-h-11 rounded-md border border-border px-3 text-brand-ink outline-none focus:border-brand-forest"
        />
      </label>

      <div className="grid gap-4 md:grid-cols-[180px_1fr]">
        <label className="grid gap-2 text-sm font-semibold text-brand-forest">
          Ordem
          <input
            name="displayOrder"
            type="number"
            min="0"
            defaultValue={state.fields.displayOrder}
            className="min-h-11 rounded-md border border-border px-3 text-brand-ink outline-none focus:border-brand-forest"
          />
        </label>
        <label className="flex items-end gap-3 pb-3 text-sm font-semibold text-brand-forest">
          <input name="isActive" type="checkbox" defaultChecked={state.fields.isActive} className="h-5 w-5 accent-brand-forest" />
          Cor ativa
        </label>
      </div>

      <div className="flex flex-wrap gap-3">
        <FormSubmitButton>{submitLabel}</FormSubmitButton>
        <Link
          href="/admin/cores"
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-white px-5 text-sm font-semibold text-brand-forest transition hover:border-brand-gold"
        >
          Cancelar
        </Link>
      </div>
    </form>
  );
}
