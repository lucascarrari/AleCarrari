import type { AdminRole } from "@prisma/client";

export function canDeleteTaxonomy(role: AdminRole, relatedProductsCount: number): boolean {
  return role === "OWNER" && relatedProductsCount === 0;
}

export function taxonomyDeleteBlockReason(role: AdminRole, relatedProductsCount: number): string | null {
  if (role !== "OWNER") {
    return "Apenas OWNER pode excluir definitivamente.";
  }

  if (relatedProductsCount > 0) {
    return "Nao e possivel excluir porque existem produtos relacionados.";
  }

  return null;
}
