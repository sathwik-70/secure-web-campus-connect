import mongoose from "mongoose";
import Comment from "../models/comment.js";
import Post from "../models/post.js";

export const createCommentController = async (req, res) => {
  try {
    const { postId } = req.params;
    const { text } = req.body || {};
    const userId = req.user?.id;

    if (!mongoose.isValidObjectId(postId)) {
      return res.status(400).json({ status: false, message: "Invalid post ID format." });
    }
    if (!text || !text.trim()) {
      return res.status(400).json({ status: false, message: "Comment text is required." });
    }

    const targetPost = await Post.findById(postId);
    if (!targetPost) {
      return res.status(404).json({ status: false, message: "Post not found." });
    }

    const created = await Comment.create({
      text: text.trim(),
      post: postId,
      author: userId,
    });

    const populated = await created.populate("author", "name email role");

    return res.status(201).json({
      status: true,
      message: "Comment added successfully.",
      data: populated,
    });
  } catch (error) {
    return res.status(400).json({ status: false, message: error.message });
  }
};

export const getCommentsByPostController = async (req, res) => {
  try {
    const { postId } = req.params;
    if (!mongoose.isValidObjectId(postId)) {
      return res.status(400).json({ status: false, message: "Invalid post ID format." });
    }

    const comments = await Comment.find({ post: postId })
      .populate("author", "name email role")
      .sort({ createdAt: 1 });

    return res.status(200).json({
      status: true,
      message: "Comments fetched successfully.",
      data: comments,
    });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};
