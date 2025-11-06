import express from "express";
import {
  getPosts,
  getPostComments,
  getCommentsSummary,
  createPost,
  updatePost,
  deletePost,
} from "../controllers/post-controller";

const router = express.Router();

router.get("/posts", getPosts);
router.get("/post/:id/comments", getPostComments);
router.get("/posts/comments-summary", getCommentsSummary);
router.post("/post", createPost);
router.put("/post/:id", updatePost);
router.delete("/post/:id", deletePost);

export default router;
