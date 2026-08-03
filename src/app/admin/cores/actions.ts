"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ZodError } from "zod";
import { prisma } from "@/lib/db";
import { validateAdminCsrfToken } from "@/lib/auth/session";
import { AdminAuthorizationError, requirePermissionForAction } from "@/lib/admin/authorization";
import { getColorFormData } from "@/lib/validations/admin-taxonomy";
import { getColorFieldsFromFormData, type ColorFormFields, type TaxonomyActionState } from "@/lib/admin/taxonomy-form-state";
import { taxonomyDeleteBlockReason } from "@/lib/admin/taxonomy-rules";
import { getRequestContext } from "@/lib/security/request-context";
import { writeAuditLog } from "@/lib/security/audit";

function redirectWithMessage(path: "/admin/cores", type: "sucesso" | "erro", message: string): never {
  redirect(`${path}?${type}=${encodeURIComponent(message)}`);
}

function errorState(formData: FormData, message: string): TaxonomyActionState<ColorFormFields> {
  return {
    status: "error",
    message,
    fields: getColorFieldsFromFormData(formData)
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

export async function createColorAction(_state: TaxonomyActionState<ColorFormFields>, formData: FormData) {
  if (!(await validateAdminCsrfToken(formData.get("csrfToken")))) {
    return errorState(formData, "Sessao expirada. Atualize a pagina e tente novamente.");
  }

  let current;
  try {
    current = await requirePermissionForAction("colors.manage");
  } catch (error) {
    return errorState(formData, formError(error));
  }

  const context = await getRequestContext();

  try {
    const data = getColorFormData(formData);
    const exists = await prisma.color.findFirst({
      where: {
        slug: data.slug,
        deletedAt: null
      },
      select: { id: true }
    });

    if (exists) {
      return errorState(formData, "Ja existe uma cor ativa com este slug.");
    }

    const color = await prisma.color.create({ data });

    await writeAuditLog({
      adminUserId: current.admin.id,
      action: "COLOR_CHANGED",
      entity: "Color",
      entityId: color.id,
      ipAddress: context.ipAddress,
      userAgent: context.userAgent,
      newValues: data
    });
  } catch (error) {
    return errorState(formData, formError(error));
  }

  revalidatePath("/admin/cores");
  revalidatePath("/catalogo");
  redirectWithMessage("/admin/cores", "sucesso", "Cor criada.");
}

export async function updateColorAction(colorId: string, _state: TaxonomyActionState<ColorFormFields>, formData: FormData) {
  if (!(await validateAdminCsrfToken(formData.get("csrfToken")))) {
    return errorState(formData, "Sessao expirada. Atualize a pagina e tente novamente.");
  }

  let current;
  try {
    current = await requirePermissionForAction("colors.manage");
  } catch (error) {
    return errorState(formData, formError(error));
  }

  const context = await getRequestContext();

  try {
    const data = getColorFormData(formData);
    const currentColor = await prisma.color.findFirst({
      where: { id: colorId, deletedAt: null }
    });

    if (!currentColor) {
      return errorState(formData, "Cor nao encontrada.");
    }

    const exists = await prisma.color.findFirst({
      where: {
        slug: data.slug,
        deletedAt: null,
        NOT: { id: colorId }
      },
      select: { id: true }
    });

    if (exists) {
      return errorState(formData, "Ja existe outra cor ativa com este slug.");
    }

    const updated = await prisma.color.update({
      where: { id: colorId },
      data
    });

    await writeAuditLog({
      adminUserId: current.admin.id,
      action: "COLOR_CHANGED",
      entity: "Color",
      entityId: colorId,
      ipAddress: context.ipAddress,
      userAgent: context.userAgent,
      previousValues: {
        name: currentColor.name,
        slug: currentColor.slug,
        hexCode: currentColor.hexCode,
        swatchImage: currentColor.swatchImage,
        displayOrder: currentColor.displayOrder,
        isActive: currentColor.isActive
      },
      newValues: {
        name: updated.name,
        slug: updated.slug,
        hexCode: updated.hexCode,
        swatchImage: updated.swatchImage,
        displayOrder: updated.displayOrder,
        isActive: updated.isActive
      }
    });
  } catch (error) {
    return errorState(formData, formError(error));
  }

  revalidatePath("/admin/cores");
  revalidatePath("/catalogo");
  redirectWithMessage("/admin/cores", "sucesso", "Cor atualizada.");
}

export async function toggleColorStatusAction(formData: FormData) {
  if (!(await validateAdminCsrfToken(formData.get("csrfToken")))) {
    redirectWithMessage("/admin/cores", "erro", "Sessao expirada.");
  }

  const current = await requirePermissionForAction("colors.manage");
  const colorId = String(formData.get("colorId") ?? "");
  const context = await getRequestContext();
  const color = await prisma.color.findFirst({
    where: { id: colorId, deletedAt: null }
  });

  if (!color) {
    redirectWithMessage("/admin/cores", "erro", "Cor nao encontrada.");
  }

  const updated = await prisma.color.update({
    where: { id: color.id },
    data: { isActive: !color.isActive }
  });

  await writeAuditLog({
    adminUserId: current.admin.id,
    action: "COLOR_CHANGED",
    entity: "Color",
    entityId: color.id,
    ipAddress: context.ipAddress,
    userAgent: context.userAgent,
    previousValues: { isActive: color.isActive },
    newValues: { isActive: updated.isActive }
  });

  revalidatePath("/admin/cores");
  revalidatePath("/catalogo");
  redirectWithMessage("/admin/cores", "sucesso", "Status da cor atualizado.");
}

export async function deleteColorAction(formData: FormData) {
  if (!(await validateAdminCsrfToken(formData.get("csrfToken")))) {
    redirectWithMessage("/admin/cores", "erro", "Sessao expirada.");
  }

  const current = await requirePermissionForAction("colors.delete");
  const colorId = String(formData.get("colorId") ?? "");
  const context = await getRequestContext();
  const color = await prisma.color.findFirst({
    where: { id: colorId, deletedAt: null }
  });

  if (!color) {
    redirectWithMessage("/admin/cores", "erro", "Cor nao encontrada.");
  }

  const relatedProductsCount = await prisma.productColor.count({
    where: {
      colorId: color.id,
      product: { deletedAt: null }
    }
  });
  const blockReason = taxonomyDeleteBlockReason(current.admin.role, relatedProductsCount);

  if (blockReason) {
    await writeAuditLog({
      adminUserId: current.admin.id,
      action: "COLOR_CHANGED",
      entity: "Color",
      entityId: color.id,
      ipAddress: context.ipAddress,
      userAgent: context.userAgent,
      result: "FAILURE",
      errorMessage: blockReason
    });
    redirectWithMessage("/admin/cores", "erro", blockReason);
  }

  await prisma.color.delete({ where: { id: color.id } });

  await writeAuditLog({
    adminUserId: current.admin.id,
    action: "COLOR_CHANGED",
    entity: "Color",
    entityId: color.id,
    ipAddress: context.ipAddress,
    userAgent: context.userAgent,
    previousValues: {
      name: color.name,
      slug: color.slug,
      hexCode: color.hexCode,
      displayOrder: color.displayOrder,
      isActive: color.isActive
    }
  });

  revalidatePath("/admin/cores");
  revalidatePath("/catalogo");
  redirectWithMessage("/admin/cores", "sucesso", "Cor excluida.");
}
