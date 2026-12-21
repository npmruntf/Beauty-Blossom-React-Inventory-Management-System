const mongoose = require("mongoose");

const StockTransferSchema = new mongoose.Schema(
  {
    ownerID: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true, index: true },
    transferNumber: { type: String, required: true, trim: true },
    sourceLocationID: { type: mongoose.Schema.Types.ObjectId, ref: "location", required: true },
    destinationLocationID: { type: mongoose.Schema.Types.ObjectId, ref: "location", required: true },
    productID: { type: mongoose.Schema.Types.ObjectId, ref: "product", required: true },
    quantity: { type: Number, required: true, min: 1 },
    status: { type: String, enum: ["Draft", "In transit", "Completed", "Cancelled"], default: "Draft" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true },
  },
  { timestamps: true }
);

StockTransferSchema.index({ ownerID: 1, transferNumber: 1 }, { unique: true });

module.exports = mongoose.model("stockTransfer", StockTransferSchema);
