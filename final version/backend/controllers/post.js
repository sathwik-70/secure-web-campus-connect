import mongoose from "mongoose";
import post from "../models/post.js";
import Comment from "../models/comment.js";

function formatPost(doc) {
  const imageUrl =
    doc.imagebufferdata && doc.imagetype
      ? `data:${doc.imagetype};base64,${doc.imagebufferdata.toString("base64")}`
      : doc.image || "";

  return {
    _id: doc._id,
    description: doc.description,
    imageUrl,
    imagetype: doc.imagetype,
    author: doc.author,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export const createPostcontroller = async (req, res) => {
  try {
    const { description } = req.body || {};
    const userId = req.user?.id;

    if (!description || !description.trim()) {
      return res.status(400).json({ status: false, message: "Description is missing." });
    }
    if (!userId) {
      return res.status(401).json({ status: false, message: "User ID is missing." });
    }

    const imagebufferdata = req.file ? req.file.buffer : undefined;
    const imagetype = req.file ? req.file.mimetype : null;

    const postdata = await post.create({
      description: description.trim(),
      imagebufferdata,
      imagetype,
      author: userId,
    });

    const populated = await postdata.populate("author", "name email role");

    return res.status(201).json({
      status: true,
      message: "Post created successfully.",
      data: formatPost(populated),
    });
  } catch (error) {
    return res.status(400).json({ status: false, message: error.message });
  }
};

export const getAllPostsController = async (req, res) => {
  try {
    const posts = await post
      .find()
      .populate("author", "name email role")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      status: true,
      message: "Posts fetched successfully.",
      data: posts.map(formatPost),
    });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

export const deletePostController = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ status: false, message: "Invalid post ID format." });
    }

    const existing = await post.findById(id);
    if (!existing) {
      return res.status(404).json({ status: false, message: "Post not found." });
    }

    if (
      existing.author.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ status: false, message: "Not authorized to delete this post." });
    }

    await Comment.deleteMany({ post: id });
    await post.findByIdAndDelete(id);
    return res.status(200).json({ status: true, message: "Post deleted successfully." });
  } catch (error) {
    return res.status(400).json({ status: false, message: error.message });
  }
};
