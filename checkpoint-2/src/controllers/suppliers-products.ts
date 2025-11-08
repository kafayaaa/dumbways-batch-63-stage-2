import { Request, Response } from "express";
import { prisma } from "../prisma/client";

export const suppliersProducts = async (req: Request, res: Response) => {
  const { sortBy, order, minPrice, maxPrice, limit, offset } = req.query;

  const filters: any = {};
  if (minPrice) filters.price = { gte: parseFloat(minPrice as string) };
  if (maxPrice) {
    filters.price = {
      ...(filters.price || {}),
      lte: parseFloat(maxPrice as string),
    };
  }

  const sortField = (sortBy as string) || "id";
  const sortOrder = (order as string) === "desc" ? "desc" : "asc";

  try {
    const products = await prisma.product.findMany({
      where: filters,
      orderBy: { [sortField]: sortOrder },
      take: limit ? Number(limit) : undefined,
      skip: offset ? Number(offset) : undefined,
    });
    const total = await prisma.product.count({ where: filters });
    res
      .status(200)
      .json({ message: "Successed to fetch datas", data: products, total });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch datas" });
  }
};
