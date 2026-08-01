import { Schema, model } from "mongoose";
import { IAsset } from "./asset.interface";

const assetSchema = new Schema<IAsset>(
  {
    assetId: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    manufacturer: {
      type: String,
      required: true,
    },
    model: {
      type: String,
      required: true,
    },
    purchaseDate: {
      type: Date,
      required: true,
    },
    purchaseCost: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["Available", "Assigned", "Maintenance", "Retired"],
      default: "Available",
    },
  },
  {
    timestamps: true,
  }
);

const Asset = model<IAsset>("Asset", assetSchema);

export default Asset;