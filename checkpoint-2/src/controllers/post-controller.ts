import { Request, Response } from "express";
import { prisma } from "../connection/client";
import { posts, Post } from "../models/post-model";

export const getPosts = async (req: Request, res: Response) => {
  try {
    const posts = await prisma.post.findMany();
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving posts", error });
  }
};

export const createPost = async (req: Request, res: Response) => {
  const { title, content, authorId } = req.body;
  try {
    const authorCheck = await prisma.user.findUnique({
      where: { id: authorId },
    });
    if (!authorCheck) {
      return res.status(400).json({ message: "Author not found" });
    }
    const post = await prisma.post.create({
      data: {
        title,
        content,
        authorId,
      },
    });
    res.status(201).json({ message: "Post created", data: post });
  } catch (error) {
    res.status(500).json({ message: "Error creating post", error });
  }
};

export const updatePost = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, content, authorId } = req.body;
  try {
    const authorCheck = await prisma.user.findUnique({
      where: { id: authorId },
    });
    if (!authorCheck) {
      return res.status(400).json({ message: "Author not found" });
    }
    const post = await prisma.post.update({
      where: { id: parseInt(id) },
      data: {
        title,
        content,
        authorId,
      },
    });
    res.status(200).json({ message: "Post updated", data: post });
  } catch (error) {
    res.status(500).json({ message: "Error updating post", error });
  }
};

export const deletePost = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const post = await prisma.post.delete({
      where: { id: parseInt(id) },
    });
    res.status(200).json({ message: "Post deleted", post });
  } catch (error) {
    res.status(500).json({ message: "Error deleting post", error });
  }
};
