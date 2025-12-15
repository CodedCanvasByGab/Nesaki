import mongoose from "mongoose";

const waitlistSchema = mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "User" },
    client: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String },
    category: { type: String, required: true },
    description: { type: String, required: true },
    referenceURL: { type: String, default: "" },
    basePriceUSD: { type: Number },
    status: {
      type: String,
      required: true,
      default: "PENDING",
      enum: ["PENDING", "READY", "WORK IN PROGRESS", "COMPLETED"],
    },
  },
  { timestamps: true }
);

const Waitlist = mongoose.model("Waitlist", waitlistSchema);
export default Waitlist;
