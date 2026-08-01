import express from "express";
import cors from "cors";

import authRoutes from "./modules/auth/auth.routes";
import assetRoutes from "./modules/asset/asset.routes";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Request logger (for debugging routes)
app.use((req, res, next) => {
  console.log("REQUEST:", req.method, req.originalUrl);
  next();
});

// Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/assets", assetRoutes);

export default app;