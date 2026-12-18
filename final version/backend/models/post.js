import mongoose from "mongoose";

const postschema = new mongoose.Schema(
  {
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: [500, "post text must be 500 chars or fewer"],
    },
    image: { type: String, default: "" },
    imagetype: { type: String, default: null },
    imagebufferdata: { type: Buffer },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "sampleUser",
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("post", postschema);
