import Asset from "./asset.model";
import { IAsset } from "./asset.interface";

const createAsset = async (payload: IAsset) => {
  const asset = await Asset.create(payload);
  return asset;
};

const getAllAssets = async () => {
  return await Asset.find();
};

const getAssetById = async (id: string) => {
  const asset = await Asset.findById(id);
  return asset;
};

const updateAsset = async (id: string, payload: Partial<IAsset>) => {
  const asset = await Asset.findByIdAndUpdate(
    id,
    payload,
    {
      new: true,
      runValidators: true,
    }
  );

  return asset;
};

const deleteAsset = async (id: string) => {
  const asset = await Asset.findByIdAndDelete(id);
  return asset;
};

export const AssetService = {
  createAsset,
  getAllAssets,
  getAssetById,
  updateAsset,
  deleteAsset,
};