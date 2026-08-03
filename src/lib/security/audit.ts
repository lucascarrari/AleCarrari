import type { AuditAction, AuditResult, Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";

type AuditInput = {
  adminUserId?: string | null;
  action: AuditAction;
  entity: string;
  entityId?: string | null;
  ipAddress?: string | null;
  userAgent?: string | null;
  previousValues?: Prisma.InputJsonValue;
  newValues?: Prisma.InputJsonValue;
  result?: AuditResult;
  errorMessage?: string | null;
};

export async function writeAuditLog(input: AuditInput): Promise<void> {
  await prisma.auditLog.create({
    data: {
      adminUserId: input.adminUserId ?? null,
      action: input.action,
      entity: input.entity,
      entityId: input.entityId ?? null,
      ipAddress: input.ipAddress ?? null,
      userAgent: input.userAgent ?? null,
      previousValues: input.previousValues,
      newValues: input.newValues,
      result: input.result ?? "SUCCESS",
      errorMessage: input.errorMessage ?? null
    }
  });
}
