const mongoose = require("mongoose");

const LocationSchema = new mongoose.Schema(
  {
    ownerID: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true, index: true },
    name: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    managerID: { type: mongoose.Schema.Types.ObjectId, ref: "users", default: null },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

LocationSchema.index({ ownerID: 1, name: 1 }, { unique: true });

module.exports = mongoose.model("location", LocationSchema);
