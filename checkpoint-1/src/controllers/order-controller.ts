import { Request, Response } from "express";
import { orders, Order } from "../models/order-model";
import { products } from "../models/product-model";
import { PrismaClient, Prisma } from "@prisma/client";

const prisma = new PrismaClient();

export const getOrders = (req: Request, res: Response) => {
  res.json(orders);
};

export const getOrdersSummary = async (req: Request, res: Response) => {
  const { groupBy, order, limit, offset } = req.query;

  try {
    const validFields: Prisma.OrderScalarFieldEnum[] = [
      "id",
      "userId",
      "productId",
      "quantity",
      "orderDate",
    ];

    if (!groupBy || !validFields.includes(groupBy as any)) {
      return res.status(400).json({
        error:
          "Invalid 'groupBy'. Allowed values: id, userId, productId, quantity, orderDate",
      });
    }

    const field = groupBy as Prisma.OrderScalarFieldEnum;
    const sort = order === "desc" ? "desc" : "asc";

    const orders = await prisma.order.groupBy({
      by: [field],
      orderBy: [{ [field]: sort }],
      take: limit ? Number(limit) : undefined,
      skip: offset ? Number(offset) : undefined,
      _count: { _all: true },
    } as any);

    const total = await prisma.order.count();

    res.status(200).json({
      message: "Succeeded to fetch grouped orders",
      data: orders,
      total,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
};

export const createOrder = async (req: Request, res: Response) => {
  const { userId, productId, quantity } = req.body;
  try {
    const order = await prisma.order.create({
      data: {
        userId,
        productId,
        quantity: parseInt(quantity),
      },
    });
    res.status(201).json({ message: "Order created", data: order });
  } catch (error) {
    res.status(500).json({ error: "Failed to create order" });
  }
};

export const updateOrder = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { userId, productId, quantity } = req.body;
  try {
    const updateOrder = await prisma.order.update({
      where: { id: parseInt(id) },
      data: { userId, productId, quantity: parseInt(quantity) },
    });
    res.status(200).json({ message: "Order updated", data: updateOrder });
  } catch (error) {
    res.status(500).json({ error: "Failed to update order" });
  }
};

export const deleteOrder = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const deleteOrder = await prisma.order.delete({
      where: { id: parseInt(id) },
    });
    res.status(200).json({ message: "Order deleted", data: deleteOrder });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete order" });
  }
};
