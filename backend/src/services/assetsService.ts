import { AssetStatus } from "@prisma/client";
import {
  createAsset,
  findAssetById,
  findAssets,
  updateAssetStatus
} from "../repositories/assetRepository";
import { createAuditEntry, getAuditEntriesForAsset } from "../repositories/auditRepository";

const parseTags = (raw: unknown) => {
  if (Array.isArray(raw)) {
    return raw.map((tag) => String(tag).trim()).filter(Boolean);
  }
  if (typeof raw === "string") {
    return raw
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
  }
  return [] as string[];
};

export const createAssetForUser = async (userId: string, body: any) => {
  const tags = parseTags(body.tags);
  if (!body.title || !body.domain || tags.length === 0) {
    return { error: "Title, domain, and tags are required", status: 400 } as const;
  }

  const asset = await createAsset({
    title: String(body.title),
    description: body.description ? String(body.description) : null,
    domain: String(body.domain),
    fileUrl: body.fileUrl ? String(body.fileUrl) : "",
    isSensitive: Boolean(body.isSensitive),
    ownerId: userId,
    tags
  });

  await createAuditEntry({
    assetId: asset.id,
    userId,
    actionType: "UPLOAD"
  });

  return { data: asset } as const;
};

export const listAssetsForQuery = async (input: {
  keyword?: string;
  tags?: string;
  status?: string;
}) => {
  const tags = input.tags
    ? input.tags.split(",").map((tag) => tag.trim()).filter(Boolean)
    : [];
  const status = input.status ? (input.status as AssetStatus) : undefined;

  return await findAssets({
    keyword: input.keyword,
    tags,
    status
  });
};

export const approveAssetById = async (assetId: string, userId: string) => {
  const asset = await findAssetById(assetId);
  if (!asset) {
    return { error: "Asset not found", status: 404 } as const;
  }

  const updated = await updateAssetStatus(assetId, AssetStatus.PUBLISHED);
  await createAuditEntry({
    assetId,
    userId,
    actionType: "APPROVE"
  });

  return { data: updated } as const;
};

export const rejectAssetById = async (
  assetId: string,
  userId: string,
  notes?: string
) => {
  const asset = await findAssetById(assetId);
  if (!asset) {
    return { error: "Asset not found", status: 404 } as const;
  }

  const updated = await updateAssetStatus(assetId, AssetStatus.REJECTED);
  await createAuditEntry({
    assetId,
    userId,
    actionType: "REJECT",
    notes: notes ? String(notes) : null
  });

  return { data: updated } as const;
};

export const getAuditForAsset = async (assetId: string) => {
  const asset = await findAssetById(assetId);
  if (!asset) {
    return { error: "Asset not found", status: 404 } as const;
  }

  const entries = await getAuditEntriesForAsset(assetId);
  return { data: entries } as const;
};
