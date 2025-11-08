import { Request, Response } from "express";
import { prisma } from "../prisma/client";

export const transferPoints = async (
  req: Request,
  res: Response,
  next: any
) => {
  const { amount, senderId, receiverId } = req.body;

  try {
    if (amount <= 0) {
      throw { status: 400, message: "Amount must be greater than zero" };
    }

    const [sender, receiver] = await Promise.all([
      prisma.user.findUnique({ where: { id: senderId } }),
      prisma.user.findUnique({ where: { id: receiverId } }),
    ]);

    if (!sender) {
      res.status(400).json({ message: "Sender is not found!" });
      return;
    }
    if (!receiver) {
      res.status(400).json({ message: "Receiver is not found!" });
      return;
    }

    if (sender.point < amount) {
      res.status(400).json({ message: "Insufficient points" });
      return;
    }

    await prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: senderId },
        data: { point: { decrement: amount } },
      });
      await tx.user.update({
        where: { id: receiverId },
        data: { point: { increment: amount } },
      });
      res.status(200).json({ message: "Transfer successful" });
    });
  } catch (error) {
    res.status(500).json({ message: "Transfer failed", error });
    return;
  }
};

export const userPoints = async (req: Request, res: Response, next: any) => {
  try {
    const userId = Number(req.params.id);
    const userPoints = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, point: true },
    });
    res.status(200).json({ message: "Data found", data: userPoints });
  } catch (error) {
    next(error);
  }
};
