import express from "express";
import { supplierStocks } from "../controllers/supplier-stocks";
import { suppliersProducts } from "../controllers/suppliers-products";
import { authenticate, authorize } from "../middleware/auth";

const router = express.Router();

router.post("/suppliers/stock", supplierStocks);
router.get(
  "/suppliers/products",
  authenticate,
  authorize("supplier"),
  suppliersProducts
);

export default router;
