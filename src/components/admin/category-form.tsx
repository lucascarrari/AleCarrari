"use client";

import Link from "next/link";
import { useActionState, useEffect, useMemo, useState } from "react";
import { FormSubmitButton } from "@/components/admin/form-submit-button";
import { Notice } from "@/components/admin/notice";
import { slugify } from "@/lib/admin/slug";
import type { CategoryFormFields, TaxonomyActionState } from "@/lib/admin/taxonomy-form-state";

type CategoryFormProps = {
  action: (state: TaxonomyActionState<CategoryFormFields>, formData: FormData) => Promise<TaxonomyActionState<CategoryFormFields>>;
  initialState: TaxonomyActionState<CategoryFormFields>;
  csrfToken: string;
  submitLabel: string;
};

export function CategoryForm({ action, initialState, csrfToken, submitLabel }: CategoryFormProps) {
  const [state, formAction] = useActionState(action, initialState);
  const [name, setName] = useState(state.fields.name);
  const [slug, setSlug] = useState(state.fields.slug);
  const [slugTouched, setSlugTouched] = useState(Boolean(state.fields.slug));

  useEffect(() => {
    setName(state.fields.name);
    setSlug(state.fields.slug);
    setSlugTouched(Boolean(state.fields.slug));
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

      <label className="grid gap-2 text-sm font-semibold text-brand-forest">
        Descricao
        <textarea
          name="description"
          defaultValue={state.fields.description}
          rows={4}
          className="rounded-md border border-border px-3 py-2 text-brand-ink outline-none focus:border-brand-forest"
        />
      </label>

      <label className="grid gap-2 text-sm font-semibold text-brand-forest">
        Imagem de capa
        <input
          name="coverImage"
          defaultValue={state.fields.coverImage}
          placeholder="/assets/ale-carrari/catalogo/exemplo.png"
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
          Categoria ativa
        </label>
      </div>

      <div className="flex flex-wrap gap-3">
        <FormSubmitButton>{submitLabel}</FormSubmitButton>
        <Link
          href="/admin/categorias"
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-white px-5 text-sm font-semibold text-brand-forest transition hover:border-brand-gold"
        >
          Cancelar
        </Link>
      </div>
    </form>
  );
}
