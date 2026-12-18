import mongoose from "mongoose";

const eventschema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Event title is required"],
      trim: true,
    },
    description: { type: String, default: "", trim: true },
    date: { type: Date, required: [true, "Event date is required"] },
    venue: { type: String, default: "", trim: true },
    createdby: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "sampleUser",
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("event", eventschema);
