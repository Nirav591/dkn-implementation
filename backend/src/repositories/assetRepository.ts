import prisma from "../db";
import { AssetStatus } from "@prisma/client";

export const createAsset = async (input: {
  title: string;
  description: string | null;
  domain: string;
  fileUrl: string;
  isSensitive: boolean;
  ownerId: string;
  tags: string[];
}) => {
  return prisma.knowledgeAsset.create({
    data: {
      title: input.title,
      description: input.description,
      domain: input.domain,
      fileUrl: input.fileUrl,
      isSensitive: input.isSensitive,
      ownerId: input.ownerId,
      status: AssetStatus.PENDING,
      tagList: {
        create: {
          tags: input.tags
        }
      }
    },
    include: {
      tagList: true,
      owner: true
    }
  });
};

export const findAssets = async (input: {
  keyword?: string;
  tags?: string[];
  status?: AssetStatus;
}) => {
  const keyword = input.keyword?.trim();
  const tags = input.tags || [];

  return prisma.knowledgeAsset.findMany({
    where: {
      status: input.status || AssetStatus.PUBLISHED,
      AND: [
        keyword
          ? {
              OR: [
                { title: { contains: keyword, mode: "insensitive" } },
                { description: { contains: keyword, mode: "insensitive" } },
                { domain: { contains: keyword, mode: "insensitive" } }
              ]
            }
          : {},
        tags.length > 0
          ? {
              tagList: {
                tags: {
                  hasEvery: tags
                }
              }
            }
          : {}
      ]
    },
    include: {
      tagList: true,
      owner: true
    },
    orderBy: { createdAt: "desc" }
  });
};

export const findAssetById = async (id: string) => {
  return prisma.knowledgeAsset.findUnique({
    where: { id },
    include: { tagList: true, owner: true }
  });
};

export const updateAssetStatus = async (id: string, status: AssetStatus) => {
  return prisma.knowledgeAsset.update({
    where: { id },
    data: { status },
    include: { tagList: true, owner: true }
  });
};
