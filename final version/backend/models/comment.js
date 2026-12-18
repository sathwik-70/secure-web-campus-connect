import mongoose from "mongoose";

const commentschema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: [true, "Comment text is required"],
      trim: true,
      maxlength: [300, "Comment must be 300 chars or fewer"],
    },
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "post",
      required: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "sampleUser",
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("comment", commentschema);
