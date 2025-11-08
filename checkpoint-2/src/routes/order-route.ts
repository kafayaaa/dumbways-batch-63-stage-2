import express from "express";
import {
  getOrders,
  getOrdersSummary,
  createOrder,
  updateOrder,
  deleteOrder,
} from "../controllers/order-controller";

const router = express.Router();

router.get("/orders", getOrders);
router.get("/orders/summary", getOrdersSummary);
router.post("/order", createOrder);
router.put("/order/:id", updateOrder);
router.delete("/order/:id", deleteOrder);

export default router;
