import express from "express";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/product-controller";
import { authenticate, authorize } from "../middleware/auth";
import limiter from "../middleware/rate-limiter";

const router = express.Router();

router.get("/products", limiter, getProducts);
router.post("/product", authenticate, authorize("admin"), createProduct);
router.put("/product/:id", authenticate, authorize("admin"), updateProduct);
router.delete("/product/:id", authenticate, authorize("admin"), deleteProduct);

export default router;
