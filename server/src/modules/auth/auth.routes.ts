import { Router } from "express";
import { register, login } from "./auth.controller";
import { verifyToken, AuthRequest } from "../../middleware/auth.middleware";

const router = Router();

console.log("AUTH ROUTES LOADED");

router.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Auth route is working!",
  });
});

router.post("/register", register);

router.post("/login", login);

router.get("/profile", verifyToken, (req: AuthRequest, res) => {
  res.json({
    success: true,
    message: "Protected profile accessed!",
    user: req.user,
  });
});

export default router;