import { Request, Response } from "express";
import { AssetService } from "./asset.service";

const createAsset = async (req: Request, res: Response) => {
  try {
    console.log("CREATE BODY:", req.body);
    const asset = await AssetService.createAsset(req.body);

    res.status(201).json({
      success: true,
      message: "Asset created successfully",
      data: asset,
    });
  } catch (error) {
    console.error("Error creating asset:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create asset",
      error,
    });
  }
};

const getAllAssets = async (req: Request, res: Response) => {
  try {
    const assets = await AssetService.getAllAssets();

    res.status(200).json({
      success: true,
      count: assets.length,
      data: assets,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch assets",
      error,
    });
  }
};

const getAssetById = async (req: Request, res: Response) => {
  try {
    const asset = await AssetService.getAssetById(
      req.params.id as string
    );

    if (!asset) {
      return res.status(404).json({
        success: false,
        message: "Asset not found",
      });
    }

    res.status(200).json({
      success: true,
      data: asset,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch asset",
      error,
    });
  }
};

const updateAsset = async (req: Request, res: Response) => {
  try {
    const asset = await AssetService.updateAsset(
      req.params.id as string,
      req.body
    );

    if (!asset) {
      return res.status(404).json({
        success: false,
        message: "Asset not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Asset updated successfully",
      data: asset,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update asset",
      error,
    });
  }
};

const deleteAsset = async (req: Request, res: Response) => {
  try {
    const asset = await AssetService.deleteAsset(
      req.params.id as string
    );

    if (!asset) {
      return res.status(404).json({
        success: false,
        message: "Asset not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Asset deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete asset",
      error,
    });
  }
};

export const AssetController = {
  createAsset,
  getAllAssets,
  getAssetById,
  updateAsset,
  deleteAsset,
};