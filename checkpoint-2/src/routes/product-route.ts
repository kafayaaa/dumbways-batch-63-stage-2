import express from "express";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/product-controller";
import { authenticate, authorize } from "../middleware/auth";

const router = express.Router();

router.get("/products", authenticate, authorize("admin"), getProducts);
router.post("/product", authenticate, authorize("admin"), createProduct);
router.put(
  "/product/:id",
  authenticate,
  authorize("admin", "supplier"),
  updateProduct
);
router.delete("/product/:id", authenticate, authorize("admin"), deleteProduct);

export default router;
