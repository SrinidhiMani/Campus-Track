const mongoose = require("mongoose");

// Lost/Found item model
const itemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    // type: "lost" or "found"
    type: { type: String, enum: ["lost", "found"], required: true },
    location: { type: String, required: true, trim: true },
    date: { type: Date, required: true },
    // Store an image as a base64 data URL for simplicity (beginner-friendly)
    image: { type: String, default: "" },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Item", itemSchema);
