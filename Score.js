import mongoose from "mongoose";

const scoreSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    wpm: Number,
    accuracy: Number,
    rawWpm: Number,
    time: Number,
  },
  { timestamps: true }
);

export default mongoose.model("Score", scoreSchema);
