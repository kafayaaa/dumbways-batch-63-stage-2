import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const supplierStocks = async (
  req: Request,
  res: Response,
  next: any
) => {
  const { senders, receivers, amounts } = req.body;

  try {
    if (
      !Array.isArray(senders) ||
      !Array.isArray(receivers) ||
      !Array.isArray(amounts)
    ) {
      throw {
        status: 400,
        message: "senders, receivers, and amounts must be arrays",
      };
    }

    if (
      senders.length !== receivers.length ||
      senders.length !== amounts.length
    ) {
      throw { status: 400, message: "All arrays must have the same length" };
    }

    await prisma.$transaction(async (tx) => {
      for (let i = 0; i < senders.length; i++) {
        const senderId = senders[i];
        const receiverId = receivers[i];
        const amount = amounts[i];

        if (amount <= 0)
          throw { status: 400, message: "Amount must be greater than zero" };

        const [supplier, product] = await Promise.all([
          tx.supplier.findUnique({ where: { id: senderId } }),
          tx.product.findUnique({ where: { id: receiverId } }),
        ]);

        if (!supplier)
          throw { status: 404, message: `Supplier ${senderId} not found` };
        if (!product)
          throw { status: 404, message: `Product ${receiverId} not found` };

        if (supplier.stocks < amount) {
          throw {
            status: 400,
            message: `Supplier ${supplier.username} has insufficient stock`,
          };
        }

        await Promise.all([
          tx.supplier.update({
            where: { id: senderId },
            data: { stocks: supplier.stocks - amount }, // langsung kurangi nilai
          }),
          tx.product.update({
            where: { id: receiverId },
            data: { stock: product.stock + amount }, // langsung tambahkan nilai
          }),
        ]);
      }
    });

    res.status(200).json({ message: "✅ All stock transfers successful" });
  } catch (error) {
    next(error);
  }
};
