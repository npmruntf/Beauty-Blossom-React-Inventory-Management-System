const mongoose = require("mongoose");

const OrganizationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, default: "Beauty Blossom" },
    currency: { type: String, required: true, enum: ["USD", "GBP", "EUR"], default: "USD" },
    ownerID: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("organization", OrganizationSchema);
