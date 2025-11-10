import { Request, Response } from "express";
import { products, Product } from "../models/product-model";
import { prisma } from "../prisma/client";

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
  const { name, price, stock } = req.body;
  const image = req.file?.filename;
  if (!image) return res.status(400).json({ error: "Image is required" });
  try {
    const product = await prisma.product.create({
      data: {
        name,
        price: parseFloat(price),
        stock: parseInt(stock),
        supplier: { connect: { id: 1 } },
        image,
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

export const createProductwithImage = async (req: Request, res: Response) => {
  const { name, price, stock } = req.body;
  const image = req.file?.filename;
  if (!image) return res.status(400).json({ error: "Image is required" });
  try {
    const product = await prisma.product.create({
      data: {
        name,
        price: parseFloat(price),
        stock: parseInt(stock),
        supplier: { connect: { id: 1 } },
        image,
      },
    });
    res.status(201).json({ message: "Product created", data: product });
  } catch (error) {
    res.status(500).json({ error: "Failed to create product" });
  }
};
