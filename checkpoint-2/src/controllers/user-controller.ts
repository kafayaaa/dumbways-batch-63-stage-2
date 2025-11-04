import { Request, Response } from "express";
import { prisma } from "../connection/client";

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving users", error });
  }
};

export const createUser = async (req: Request, res: Response) => {
  const { username } = req.body;
  try {
    const user = await prisma.user.create({
      data: {
        username,
      },
    });
    res.status(201).json({ message: "User created", data: user });
  } catch (error) {
    res.status(500).json({ message: "Error creating user", error });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { username } = req.body;
  try {
    const user = await prisma.user.update({
      where: { id: parseInt(id) },
      data: {
        username,
      },
    });
    res.status(200).json({ message: "User updated", data: user });
  } catch (error) {
    res.status(500).json({ message: "Error updating user", error });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const user = await prisma.user.delete({
      where: { id: parseInt(id) },
    });
    res.status(200).json({ message: "User deleted", user });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user", error });
  }
};
