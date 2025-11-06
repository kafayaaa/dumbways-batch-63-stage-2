import { Request, Response } from "express";
import { posts, Post } from "../models/post-model";
import { PrismaClient, Prisma } from "@prisma/client";

const prisma = new PrismaClient();

export const getPosts = async (req: Request, res: Response) => {
  const { category, sortBy, order, limit, offset } = req.query;

  const filters: any = {};
  if (category) {
    filters.categories = {
      some: {
        name: {
          equals: category as string,
          mode: "insensitive",
        },
      },
    };
  }
  try {
    const posts = await prisma.post.findMany({
      where: filters,
      orderBy: { [sortBy as string]: order as "asc" | "desc" },
      take: Number(limit),
      skip: Number(offset),
    });
    const total = await prisma.post.count({ where: filters });
    res
      .status(200)
      .json({ message: "Successed to fetch datas", data: posts, total });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving posts", error });
  }
};

export const getPostComments = async (req: Request, res: Response) => {
  const postId = parseInt(req.params.id);
  const { limit, offset } = req.query;

  try {
    const comments = await prisma.comment.findMany({
      where: { postId },
      take: Number(limit),
      skip: Number(offset),
    });
    const total = await prisma.comment.count({ where: { postId } });

    res
      .status(200)
      .json({ message: "Succeeded to fetch comments", data: comments, total });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving posts", error });
  }
};

export const getCommentsSummary = async (req: Request, res: Response) => {
  const { groupBy } = req.query;

  try {
    const validFields: Prisma.PostScalarFieldEnum[] = [
      "id",
      "authorId",
      "title",
      "content",
      "createdAt",
    ];

    if (!groupBy || !validFields.includes(groupBy as any)) {
      return res.status(400).json({
        message:
          "Invalid 'groupBy'. Allowed values: id, authorId, title, content, createdAt",
      });
    }

    const field = groupBy as Prisma.PostScalarFieldEnum;

    const posts = await prisma.post.groupBy({
      by: [field],
      _count: { _all: true },
    });

    const commentsCount = await prisma.comment.groupBy({
      by: ["postId"],
      _count: { postId: true },
    });

    const result = posts.map((post) => {
      const comment = commentsCount.find(
        (c) => c.postId === post.id || c.postId === post[field]
      );
      return {
        ...post,
        totalComments: comment?._count.postId || 0,
      };
    });

    const total = await prisma.post.count();

    res.status(200).json({
      message: "Succeeded to fetch grouped posts",
      data: result,
      total,
    });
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
