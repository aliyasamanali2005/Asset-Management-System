import { Router } from "express";
import { AssetController } from "./asset.controller";
import { verifyToken } from "../../middleware/auth.middleware";

console.log("ASSET ROUTES LOADED");

const router = Router();

// Test route
router.get("/test", (req, res) => {
  console.log("ASSET TEST ROUTE HIT");

  res.json({
    success: true,
    message: "Asset routes are working!",
  });
});

// Debug route
router.get("/hello/:id", (req, res) => {
  console.log("HELLO ROUTE HIT:", req.params.id);

  res.json({
    success: true,
    id: req.params.id,
  });
});

// Get all assets
router.get("/", verifyToken, AssetController.getAllAssets);

// Get single asset
router.get("/:id", verifyToken, AssetController.getAssetById);

// Create asset
router.post("/", verifyToken, AssetController.createAsset);

// Update asset
router.put("/:id", verifyToken, AssetController.updateAsset);

// Delete asset
router.delete("/:id", verifyToken, AssetController.deleteAsset);

console.log("Asset CRUD routes registered");

export default router;