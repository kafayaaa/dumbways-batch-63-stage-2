import express from "express";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  createProductwithImage,
} from "../controllers/product-controller";
import { authenticate, authorize } from "../middleware/auth";
import limiter from "../middleware/rate-limiter";
import { upload } from "../utils/multer";

const router = express.Router();

router.get("/products", limiter, getProducts);
router.post("/product", authenticate, authorize("admin"), createProduct);
router.put("/product/:id", authenticate, authorize("admin"), updateProduct);
router.delete("/product/:id", authenticate, authorize("admin"), deleteProduct);

router.post(
  "/products/upload-image",
  limiter,
  upload.single("image"),
  createProductwithImage
);

export default router;
