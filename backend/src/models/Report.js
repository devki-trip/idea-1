import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    reporterSocketId: { type: String, required: true, index: true },
    reportedSocketId: { type: String, required: true, index: true },
    reason: { type: String, default: "unspecified", trim: true },
    metadata: {
      country: { type: String, default: "unknown" },
      ip: { type: String, default: "unknown" },
      source: { type: String, default: "socket" },
    },
    moderationStatus: {
      type: String,
      enum: ["pending", "reviewed", "actioned"],
      default: "pending",
    },
    // Placeholder for future AI moderation signal.
    aiFlags: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const Report = mongoose.model("Report", reportSchema);
