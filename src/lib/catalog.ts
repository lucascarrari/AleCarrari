import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";

export type CatalogProduct = Prisma.ProductGetPayload<{
  include: {
    category: true;
    images: true;
    colors: {
      include: {
        color: true;
      };
    };
  };
}>;

export function formatCurrency(cents: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(cents / 100);
}

export async function getFeaturedProducts() {
  return prisma.product.findMany({
    where: {
      status: "PUBLISHED",
      deletedAt: null,
      isFeatured: true
    },
    include: productInclude,
    orderBy: [{ createdAt: "desc" }],
    take: 4
  });
}

export async function getCatalogProducts(input: {
  query?: string;
  category?: string;
  sort?: string;
}) {
  const where: Prisma.ProductWhereInput = {
    status: "PUBLISHED",
    deletedAt: null
  };

  if (input.query) {
    where.OR = [
      { name: { contains: input.query, mode: "insensitive" } },
      { shortDescription: { contains: input.query, mode: "insensitive" } },
      { fullDescription: { contains: input.query, mode: "insensitive" } }
    ];
  }

  if (input.category && input.category !== "todos") {
    where.category = {
      slug: input.category
    };
  }

  const orderBy: Prisma.ProductOrderByWithRelationInput[] =
    input.sort === "menor-preco"
      ? [{ basePriceCents: "asc" }]
      : input.sort === "maior-preco"
        ? [{ basePriceCents: "desc" }]
        : input.sort === "nome"
          ? [{ name: "asc" }]
          : [{ createdAt: "desc" }];

  return prisma.product.findMany({
    where,
    include: productInclude,
    orderBy
  });
}

export async function getCatalogCategories() {
  return prisma.category.findMany({
    where: {
      isActive: true,
      deletedAt: null
    },
    orderBy: [{ displayOrder: "asc" }, { name: "asc" }]
  });
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findFirst({
    where: {
      slug,
      status: "PUBLISHED",
      deletedAt: null
    },
    include: productInclude
  });
}

export const productInclude = {
  category: true,
  images: {
    orderBy: [{ isPrimary: "desc" }, { displayOrder: "asc" }]
  },
  colors: {
    orderBy: [{ displayOrder: "asc" }],
    include: {
      color: true
    }
  }
} satisfies Prisma.ProductInclude;
