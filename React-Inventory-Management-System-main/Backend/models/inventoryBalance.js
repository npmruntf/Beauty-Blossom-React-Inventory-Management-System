const mongoose = require("mongoose");

const InventoryBalanceSchema = new mongoose.Schema(
  {
    ownerID: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true, index: true },
    productID: { type: mongoose.Schema.Types.ObjectId, ref: "product", required: true, index: true },
    locationID: { type: mongoose.Schema.Types.ObjectId, ref: "location", required: true, index: true },
    quantity: { type: Number, required: true, min: 0, default: 0 },
  },
  { timestamps: true }
);

InventoryBalanceSchema.index({ ownerID: 1, productID: 1, locationID: 1 }, { unique: true });

module.exports = mongoose.model("inventoryBalance", InventoryBalanceSchema);
