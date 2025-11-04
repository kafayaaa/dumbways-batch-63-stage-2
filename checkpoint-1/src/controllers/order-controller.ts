import { Request, Response } from "express";
import { orders, Order } from "../models/order-model";
import { products } from "../models/product-model";

export const getOrders = (req: Request, res: Response) => {
  res.json(orders);
};

export const createOrder = (req: Request, res: Response) => {
  const { productId, quantity } = req.body;
  const product = products.find((p) => p.id === productId);
  if (product) {
    const newOrder: Order = {
      id: orders.length + 1,
      productId,
      quantity,
      totalPrice: product.price * quantity,
    };
    orders.push(newOrder);
    res.status(201).json(newOrder);
  }
};

export const updateOrder = (req: Request, res: Response) => {
  const { id } = req.params;
  const { productId, quantity } = req.body;
  const order = orders.find((o) => o.id === parseInt(id));
  const product = products.find((p) => p.id === productId);
  if (order && product) {
    order.productId = productId;
    order.quantity = quantity;
    order.totalPrice = product.price * quantity;
    res.json({ message: "Order updated", updatedData: order });
  } else {
    res.status(404).json({ message: "Order or Product not found" });
  }
};

export const deleteOrder = (req: Request, res: Response) => {
  const { id } = req.params;
  const orderIndex = orders.findIndex((o) => o.id === parseInt(id));
  if (orderIndex !== -1) {
    orders.splice(orderIndex, 1);
    res.json({ message: "Order deleted" });
  }
};
