import assert from "node:assert/strict";
import test from "node:test";
import { hasPermission } from "../src/lib/auth/permissions";
import { canManageCategories, canManageColors } from "../src/lib/admin/authorization";
import { slugify } from "../src/lib/admin/slug";
import { canDeleteTaxonomy, taxonomyDeleteBlockReason } from "../src/lib/admin/taxonomy-rules";
import { categoryFormSchema, colorFormSchema } from "../src/lib/validations/admin-taxonomy";

test("role permissions expose taxonomy management by role", () => {
  assert.equal(canManageCategories("OWNER"), true);
  assert.equal(canManageCategories("ADMIN"), true);
  assert.equal(canManageCategories("EDITOR"), true);
  assert.equal(canManageColors("OWNER"), true);
  assert.equal(canManageColors("ADMIN"), true);
  assert.equal(canManageColors("EDITOR"), true);
  assert.equal(hasPermission("ADMIN", "categories.delete"), false);
  assert.equal(hasPermission("EDITOR", "colors.delete"), false);
  assert.equal(hasPermission("OWNER", "colors.delete"), true);
});

test("slugify normalizes accents and unsafe characters", () => {
  assert.equal(slugify("Bolsas de Ombro Premium"), "bolsas-de-ombro-premium");
  assert.equal(slugify("Couro & Palha - Verao"), "couro-palha-verao");
  assert.equal(slugify("  Mochila Cafe  "), "mochila-cafe");
});

test("category validation requires safe slug and normalized values", () => {
  const parsed = categoryFormSchema.parse({
    name: "Bolsas Tote",
    slug: "bolsas-tote",
    description: "",
    coverImage: "",
    displayOrder: "3",
    isActive: true
  });

  assert.equal(parsed.displayOrder, 3);
  assert.equal(parsed.description, null);
  assert.equal(parsed.coverImage, null);
  assert.throws(() =>
    categoryFormSchema.parse({
      name: "A",
      slug: "Slug Invalido",
      displayOrder: -1,
      isActive: true
    })
  );
});

test("color validation accepts normalized uppercase hex and rejects invalid hex", () => {
  const parsed = colorFormSchema.parse({
    name: "Verde AC",
    slug: "verde-ac",
    hexCode: "#2F4A32",
    swatchImage: "",
    displayOrder: "1",
    isActive: true
  });

  assert.equal(parsed.hexCode, "#2F4A32");
  assert.equal(parsed.swatchImage, null);
  assert.throws(() =>
    colorFormSchema.parse({
      name: "Verde AC",
      slug: "verde-ac",
      hexCode: "#22",
      displayOrder: 1,
      isActive: true
    })
  );
});

test("definitive delete is owner-only and blocked by related products", () => {
  assert.equal(canDeleteTaxonomy("OWNER", 0), true);
  assert.equal(canDeleteTaxonomy("OWNER", 1), false);
  assert.equal(canDeleteTaxonomy("ADMIN", 0), false);
  assert.equal(taxonomyDeleteBlockReason("ADMIN", 0), "Apenas OWNER pode excluir definitivamente.");
  assert.equal(taxonomyDeleteBlockReason("OWNER", 2), "Nao e possivel excluir porque existem produtos relacionados.");
  assert.equal(taxonomyDeleteBlockReason("OWNER", 0), null);
});
