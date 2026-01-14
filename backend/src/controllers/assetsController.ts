import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import {
  approveAssetById,
  createAssetForUser,
  getAuditForAsset,
  listAssetsForQuery,
  rejectAssetById
} from "../services/assetsService";

export const createAsset = async (req: AuthRequest, res: Response) => {
  try {
    const user = req.user;
    if (!user) {
      return res.status(401).json({ error: "Missing auth token" });
    }

    const result = await createAssetForUser(user.id, req.body);
    if (result.error) {
      return res.status(result.status || 400).json({ error: result.error });
    }

    return res.status(201).json(result.data);
  } catch (err) {
    console.error("Create asset error", err);
    return res.status(500).json({ error: "Server error" });
  }
};

export const listAssets = async (req: AuthRequest, res: Response) => {
  try {
    const status = req.query.status ? String(req.query.status) : undefined;
    if (status && !req.user) {
      return res.status(401).json({ error: "Status filter requires login" });
    }

    const result = await listAssetsForQuery({
      keyword: req.query.query ? String(req.query.query) : undefined,
      tags: req.query.tags ? String(req.query.tags) : undefined,
      status
    });

    return res.status(200).json(result);
  } catch (err) {
    console.error("List assets error", err);
    return res.status(500).json({ error: "Server error" });
  }
};

export const approveAsset = async (req: AuthRequest, res: Response) => {
  try {
    const user = req.user;
    if (!user) {
      return res.status(401).json({ error: "Missing auth token" });
    }

    const result = await approveAssetById(req.params.id, user.id);
    if (result.error) {
      return res.status(result.status || 400).json({ error: result.error });
    }

    return res.status(200).json(result.data);
  } catch (err) {
    console.error("Approve asset error", err);
    return res.status(500).json({ error: "Server error" });
  }
};

export const rejectAsset = async (req: AuthRequest, res: Response) => {
  try {
    const user = req.user;
    if (!user) {
      return res.status(401).json({ error: "Missing auth token" });
    }

    const result = await rejectAssetById(req.params.id, user.id, req.body?.notes);
    if (result.error) {
      return res.status(result.status || 400).json({ error: result.error });
    }

    return res.status(200).json(result.data);
  } catch (err) {
    console.error("Reject asset error", err);
    return res.status(500).json({ error: "Server error" });
  }
};

export const getAssetAudit = async (req: AuthRequest, res: Response) => {
  try {
    const result = await getAuditForAsset(req.params.id);
    if (result.error) {
      return res.status(result.status || 400).json({ error: result.error });
    }

    return res.status(200).json(result.data);
  } catch (err) {
    console.error("Audit fetch error", err);
    return res.status(500).json({ error: "Server error" });
  }
};
