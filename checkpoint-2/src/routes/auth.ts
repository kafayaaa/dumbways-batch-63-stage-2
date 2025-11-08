import express from "express";
import {
  handleRegister,
  handleLogin,
  handleRequestPasswordReset,
  handlePasswordReset,
  handleSupplierRegister,
  handleSupplierLogin,
} from "../controllers/auth";

const router = express.Router();

router.post("/register", handleRegister);
router.post("/login", handleLogin);
router.post("/request-password-reset", handleRequestPasswordReset);
router.post("/password-reset", handlePasswordReset);

router.post("/supplier-register", handleSupplierRegister);
router.post("/suppliers/login", handleSupplierLogin);

export default router;
