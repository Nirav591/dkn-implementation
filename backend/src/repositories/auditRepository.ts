import prisma from "../db";
import { AuditActionType } from "@prisma/client";

export const createAuditEntry = async (input: {
  assetId: string;
  userId: string;
  actionType: AuditActionType | string;
  notes?: string | null;
}) => {
  return prisma.auditEntry.create({
    data: {
      assetId: input.assetId,
      userId: input.userId,
      actionType: input.actionType as AuditActionType,
      notes: input.notes || null
    }
  });
};

export const getAuditEntriesForAsset = async (assetId: string) => {
  return prisma.auditEntry.findMany({
    where: { assetId },
    include: { user: true },
    orderBy: { timestamp: "desc" }
  });
};
