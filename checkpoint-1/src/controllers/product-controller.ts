import { Request, Response } from "express";
import { products, Product } from "../models/product-model";
import { prisma } from "../connection/client";

export const getProducts = async (req: Request, res: Response) => {
  try {
    const products = await prisma.product.findMany();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch datas" });
  }
};

export const createProduct = async (req: Request, res: Response) => {
  const { name, price } = req.body;
  try {
    const product = await prisma.product.create({
      data: {
        name,
        price: parseFloat(price),
      },
    });
    res.status(201).json({ message: "Product created", data: product });
  } catch (error) {
    res.status(500).json({ error: "Failed to create product" });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, price } = req.body;
  try {
    const updateProduct = await prisma.product.update({
      where: { id: parseInt(id) },
      data: { name, price: parseFloat(price) },
    });
    res.status(200).json({ message: "Product updated", data: updateProduct });
  } catch (error) {
    res.status(500).json({ error: "Failed to update product" });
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
