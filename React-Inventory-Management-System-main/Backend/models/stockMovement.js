const mongoose = require("mongoose");

const StockMovementSchema = new mongoose.Schema(
  {
    ownerID: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true, index: true },
    productID: { type: mongoose.Schema.Types.ObjectId, ref: "product", required: true, index: true },
    locationID: { type: mongoose.Schema.Types.ObjectId, ref: "location", required: true, index: true },
    type: {
      type: String,
      required: true,
      enum: ["Purchase", "Sale", "Transfer in", "Transfer out", "Adjustment", "Reversal"],
    },
    quantityChange: { type: Number, required: true },
    reason: { type: String, trim: true, default: "" },
    referenceID: { type: mongoose.Schema.Types.ObjectId, default: null },
    performedBy: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true },
  },
  { timestamps: true }
);

StockMovementSchema.index({ ownerID: 1, locationID: 1, productID: 1, createdAt: -1 });

module.exports = mongoose.model("stockMovement", StockMovementSchema);
