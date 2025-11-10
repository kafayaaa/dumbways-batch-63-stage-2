import express from "express";
import {
  handleRegister,
  handleLogin,
  handleRequestPasswordReset,
  handlePasswordReset,
} from "../controllers/auth";
import { upload } from "../utils/multer";
import limiter from "../middleware/rate-limiter";

const router = express.Router();

router.post("/register", upload.single("profile"), handleRegister);
router.post("/login", handleLogin);
router.post("/request-password-reset", handleRequestPasswordReset);
router.post("/password-reset", handlePasswordReset);
router.post(
  "/upload-profile-picture",
  upload.single("profile"),
  handleRegister
);

export default router;
