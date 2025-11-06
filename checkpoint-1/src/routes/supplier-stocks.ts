import express from "express";
import { supplierStocks } from "../controllers/supplier-stocks";

const router = express.Router();

router.post("/suppliers/stock", supplierStocks);

export default router;
