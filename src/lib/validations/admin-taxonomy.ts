import { z } from "zod";
import { slugify } from "@/lib/admin/slug";

const slugSchema = z
  .string()
  .trim()
  .min(2, "Informe um slug com pelo menos 2 caracteres.")
  .max(80, "O slug deve ter no máximo 80 caracteres.")
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use apenas letras minúsculas, números e hífens.");

const imagePathSchema = z
  .string()
  .trim()
  .max(500, "A imagem deve ter no máximo 500 caracteres.")
  .optional()
  .transform((value) => (value ? value : null));

export const categoryFormSchema = z.object({
  name: z.string().trim().min(2, "Informe o nome da categoria.").max(120),
  slug: slugSchema,
  description: z
    .string()
    .trim()
    .max(600, "A descrição deve ter no máximo 600 caracteres.")
    .optional()
    .transform((value) => (value ? value : null)),
  coverImage: imagePathSchema,
  displayOrder: z.coerce.number().int().min(0, "A ordem não pode ser negativa.").max(9999),
  isActive: z.coerce.boolean()
});

export const colorFormSchema = z.object({
  name: z.string().trim().min(2, "Informe o nome da cor.").max(80),
  slug: slugSchema,
  hexCode: z
    .string()
    .trim()
    .regex(/^#?[0-9a-fA-F]{6}$/, "Informe um hexadecimal válido."),
  swatchImage: imagePathSchema,
  displayOrder: z.coerce.number().int().min(0, "A ordem não pode ser negativa.").max(9999),
  isActive: z.coerce.boolean()
});

export function getCategoryFormData(formData: FormData) {
  const name = String(formData.get("name") ?? "");
  const slugInput = String(formData.get("slug") ?? "");

  return categoryFormSchema.parse({
    name,
    slug: slugInput ? slugify(slugInput) : slugify(name),
    description: formData.get("description"),
    coverImage: formData.get("coverImage"),
    displayOrder: formData.get("displayOrder"),
    isActive: formData.get("isActive") === "on"
  });
}

export function getColorFormData(formData: FormData) {
  const name = String(formData.get("name") ?? "");
  const slugInput = String(formData.get("slug") ?? "");
  const hexCode = String(formData.get("hexCode") ?? "").trim().toUpperCase();

  return colorFormSchema.parse({
    name,
    slug: slugInput ? slugify(slugInput) : slugify(name),
    hexCode: hexCode.startsWith("#") ? hexCode : `#${hexCode}`,
    swatchImage: formData.get("swatchImage"),
    displayOrder: formData.get("displayOrder"),
    isActive: formData.get("isActive") === "on"
  });
}
