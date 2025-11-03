import { Request, Response } from "express";
import { products, Product } from "../models/product-model";

export const getProducts = (req: Request, res: Response) => {
  res.json(products);
};

export const createProduct = (req: Request, res: Response) => {
  const { name, price } = req.body;
  const newProduct: Product = {
    id: products.length + 1,
    name,
    price,
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
};

export const updateProduct = (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, price } = req.body;
  const product = products.find((p) => p.id === parseInt(id));
  if (product) {
    product.name = name;
    product.price = price;
    res.json({ message: "Product updated", updatedData: product });
  } else {
    res.status(404).json({ message: "Product not found" });
  }
};

export const deleteProduct = (req: Request, res: Response) => {
  const { id } = req.params;
  const productIndex = products.findIndex((p) => p.id === parseInt(id));
  if (productIndex !== -1) {
    products.splice(productIndex, 1);
    res.json({ message: "Product deleted" });
  }
};
