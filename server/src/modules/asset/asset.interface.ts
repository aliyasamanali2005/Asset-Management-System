export interface IAsset {
  assetId: string;
  name: string;
  category: string;
  manufacturer: string;
  model: string;
  purchaseDate: Date;
  purchaseCost: number;
  status: "Available" | "Assigned" | "Maintenance" | "Retired";
}