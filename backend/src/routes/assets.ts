import { Router } from "express";
import {
  approveAsset,
  createAsset,
  getAssetAudit,
  listAssets,
  rejectAsset
} from "../controllers/assetsController";
import { optionalAuth, requireAuth, requireRole } from "../middleware/auth";

const router = Router();

router.post("/", requireAuth, createAsset);
router.get("/", optionalAuth, listAssets);
router.put("/:id/approve", requireAuth, requireRole("KNOWLEDGE_CHAMPION"), approveAsset);
router.put("/:id/reject", requireAuth, requireRole("KNOWLEDGE_CHAMPION"), rejectAsset);
router.get("/:id/audit", requireAuth, getAssetAudit);

export default router;
