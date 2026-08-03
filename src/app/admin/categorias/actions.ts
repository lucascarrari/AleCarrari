"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ZodError } from "zod";
import { prisma } from "@/lib/db";
import { validateAdminCsrfToken } from "@/lib/auth/session";
import { AdminAuthorizationError, requirePermissionForAction } from "@/lib/admin/authorization";
import { getCategoryFormData } from "@/lib/validations/admin-taxonomy";
import { getCategoryFieldsFromFormData, type CategoryFormFields, type TaxonomyActionState } from "@/lib/admin/taxonomy-form-state";
import { taxonomyDeleteBlockReason } from "@/lib/admin/taxonomy-rules";
import { getRequestContext } from "@/lib/security/request-context";
import { writeAuditLog } from "@/lib/security/audit";

function redirectWithMessage(path: "/admin/categorias", type: "sucesso" | "erro", message: string): never {
  redirect(`${path}?${type}=${encodeURIComponent(message)}`);
}

function errorState(formData: FormData, message: string): TaxonomyActionState<CategoryFormFields> {
  return {
    status: "error",
    message,
    fields: getCategoryFieldsFromFormData(formData)
  };
}

function formError(error: unknown) {
  if (error instanceof ZodError) {
    return error.issues[0]?.message ?? "Revise os campos informados.";
  }

  if (error instanceof AdminAuthorizationError) {
    return error.message;
  }

  return "Nao foi possivel concluir a operacao.";
}

export async function createCategoryAction(_state: TaxonomyActionState<CategoryFormFields>, formData: FormData) {
  if (!(await validateAdminCsrfToken(formData.get("csrfToken")))) {
    return errorState(formData, "Sessao expirada. Atualize a pagina e tente novamente.");
  }

  let current;
  try {
    current = await requirePermissionForAction("categories.manage");
  } catch (error) {
    return errorState(formData, formError(error));
  }

  const context = await getRequestContext();

  try {
    const data = getCategoryFormData(formData);
    const exists = await prisma.category.findFirst({
      where: {
        slug: data.slug,
        deletedAt: null
      },
      select: { id: true }
    });

    if (exists) {
      return errorState(formData, "Ja existe uma categoria ativa com este slug.");
    }

    const category = await prisma.category.create({ data });

    await writeAuditLog({
      adminUserId: current.admin.id,
      action: "CATEGORY_CHANGED",
      entity: "Category",
      entityId: category.id,
      ipAddress: context.ipAddress,
      userAgent: context.userAgent,
      newValues: data
    });
  } catch (error) {
    return errorState(formData, formError(error));
  }

  revalidatePath("/admin/categorias");
  revalidatePath("/catalogo");
  redirectWithMessage("/admin/categorias", "sucesso", "Categoria criada.");
}

export async function updateCategoryAction(categoryId: string, _state: TaxonomyActionState<CategoryFormFields>, formData: FormData) {
  if (!(await validateAdminCsrfToken(formData.get("csrfToken")))) {
    return errorState(formData, "Sessao expirada. Atualize a pagina e tente novamente.");
  }

  let current;
  try {
    current = await requirePermissionForAction("categories.manage");
  } catch (error) {
    return errorState(formData, formError(error));
  }

  const context = await getRequestContext();

  try {
    const data = getCategoryFormData(formData);
    const currentCategory = await prisma.category.findFirst({
      where: { id: categoryId, deletedAt: null }
    });

    if (!currentCategory) {
      return errorState(formData, "Categoria nao encontrada.");
    }

    const exists = await prisma.category.findFirst({
      where: {
        slug: data.slug,
        deletedAt: null,
        NOT: { id: categoryId }
      },
      select: { id: true }
    });

    if (exists) {
      return errorState(formData, "Ja existe outra categoria ativa com este slug.");
    }

    const updated = await prisma.category.update({
      where: { id: categoryId },
      data
    });

    await writeAuditLog({
      adminUserId: current.admin.id,
      action: "CATEGORY_CHANGED",
      entity: "Category",
      entityId: categoryId,
      ipAddress: context.ipAddress,
      userAgent: context.userAgent,
      previousValues: {
        name: currentCategory.name,
        slug: currentCategory.slug,
        description: currentCategory.description,
        coverImage: currentCategory.coverImage,
        displayOrder: currentCategory.displayOrder,
        isActive: currentCategory.isActive
      },
      newValues: {
        name: updated.name,
        slug: updated.slug,
        description: updated.description,
        coverImage: updated.coverImage,
        displayOrder: updated.displayOrder,
        isActive: updated.isActive
      }
    });
  } catch (error) {
    return errorState(formData, formError(error));
  }

  revalidatePath("/admin/categorias");
  revalidatePath("/catalogo");
  redirectWithMessage("/admin/categorias", "sucesso", "Categoria atualizada.");
}

export async function toggleCategoryStatusAction(formData: FormData) {
  if (!(await validateAdminCsrfToken(formData.get("csrfToken")))) {
    redirectWithMessage("/admin/categorias", "erro", "Sessao expirada.");
  }

  const current = await requirePermissionForAction("categories.manage");
  const categoryId = String(formData.get("categoryId") ?? "");
  const context = await getRequestContext();
  const category = await prisma.category.findFirst({
    where: { id: categoryId, deletedAt: null }
  });

  if (!category) {
    redirectWithMessage("/admin/categorias", "erro", "Categoria nao encontrada.");
  }

  const updated = await prisma.category.update({
    where: { id: category.id },
    data: { isActive: !category.isActive }
  });

  await writeAuditLog({
    adminUserId: current.admin.id,
    action: "CATEGORY_CHANGED",
    entity: "Category",
    entityId: category.id,
    ipAddress: context.ipAddress,
    userAgent: context.userAgent,
    previousValues: { isActive: category.isActive },
    newValues: { isActive: updated.isActive }
  });

  revalidatePath("/admin/categorias");
  revalidatePath("/catalogo");
  redirectWithMessage("/admin/categorias", "sucesso", "Status da categoria atualizado.");
}

export async function deleteCategoryAction(formData: FormData) {
  if (!(await validateAdminCsrfToken(formData.get("csrfToken")))) {
    redirectWithMessage("/admin/categorias", "erro", "Sessao expirada.");
  }

  const current = await requirePermissionForAction("categories.delete");
  const categoryId = String(formData.get("categoryId") ?? "");
  const context = await getRequestContext();
  const category = await prisma.category.findFirst({
    where: { id: categoryId, deletedAt: null }
  });

  if (!category) {
    redirectWithMessage("/admin/categorias", "erro", "Categoria nao encontrada.");
  }

  const relatedProductsCount = await prisma.product.count({
    where: { categoryId: category.id, deletedAt: null }
  });
  const blockReason = taxonomyDeleteBlockReason(current.admin.role, relatedProductsCount);

  if (blockReason) {
    await writeAuditLog({
      adminUserId: current.admin.id,
      action: "CATEGORY_CHANGED",
      entity: "Category",
      entityId: category.id,
      ipAddress: context.ipAddress,
      userAgent: context.userAgent,
      result: "FAILURE",
      errorMessage: blockReason
    });
    redirectWithMessage("/admin/categorias", "erro", blockReason);
  }

  await prisma.category.delete({ where: { id: category.id } });

  await writeAuditLog({
    adminUserId: current.admin.id,
    action: "CATEGORY_CHANGED",
    entity: "Category",
    entityId: category.id,
    ipAddress: context.ipAddress,
    userAgent: context.userAgent,
    previousValues: {
      name: category.name,
      slug: category.slug,
      displayOrder: category.displayOrder,
      isActive: category.isActive
    }
  });

  revalidatePath("/admin/categorias");
  revalidatePath("/catalogo");
  redirectWithMessage("/admin/categorias", "sucesso", "Categoria excluida.");
}
