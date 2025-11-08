import { Request, Response } from "express";
import { products, Product } from "../models/product-model";
import { prisma } from "../prisma/client";
import { productSchema } from "../validation/product";

export const getProducts = async (req: Request, res: Response) => {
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

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { error } = productSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.message });
    }
    const { name, price, stock } = req.body;
    const product = await prisma.product.create({
      data: {
        name,
        price: parseFloat(price),
        stock: parseInt(stock),
        supplier: { connect: { id: 1 } },
      },
    });
    res.status(201).json({ message: "Product created", data: product });
  } catch (error) {
    res.status(500).json({ error: "Failed to create product" });
  }
};

// export const updateProduct = async (req: Request, res: Response) => {
//   const { id } = req.params;
//   const { name, price } = req.body;
//   try {
//     const updateProduct = await prisma.product.update({
//       where: { id: parseInt(id) },
//       data: { name, price: parseFloat(price) },
//     });
//     res.status(200).json({ message: "Product updated", data: updateProduct });
//   } catch (error) {
//     res.status(500).json({ error: "Failed to update product" });
//   }
// };

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, price, stock } = req.body;
    const user = (req as any).user;

    if (!user || user.role !== "supplier") {
      return res.status(403).json({ message: "Access denied: supplier only" });
    }

    const product = await prisma.product.findUnique({
      where: { id: Number(id) },
      include: { supplier: true },
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.supplierId !== user.id) {
      return res
        .status(403)
        .json({ message: "You are not authorized to update this product" });
    }

    const updated = await prisma.product.update({
      where: { id: Number(id) },
      data: { name, price, stock },
    });

    return res
      .status(200)
      .json({ message: "Product updated successfully", data: updated });
  } catch (error) {
    console.error("Error updating product:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const deleteProduct = await prisma.product.delete({
      where: { id: parseInt(id) },
    });
    res.status(200).json({ message: "Product deleted", data: deleteProduct });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete product" });
  }
};
