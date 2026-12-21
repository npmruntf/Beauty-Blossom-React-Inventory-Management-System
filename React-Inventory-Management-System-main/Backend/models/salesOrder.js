const mongoose = require("mongoose");

const SalesOrderLineSchema = new mongoose.Schema(
  {
    productID: { type: mongoose.Schema.Types.ObjectId, ref: "product", required: true },
    quantity: { type: Number, required: true, min: 1 },
    unitPrice: { type: Number, required: true, min: 0 },
    lineTotal: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const SalesOrderSchema = new mongoose.Schema(
  {
    ownerID: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true, index: true },
    orderNumber: { type: String, required: true, trim: true },
    customerID: { type: mongoose.Schema.Types.ObjectId, ref: "customer", required: true },
    locationID: { type: mongoose.Schema.Types.ObjectId, ref: "location", required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true },
    status: { type: String, enum: ["Draft", "Confirmed", "Completed", "Cancelled"], default: "Confirmed" },
    lines: { type: [SalesOrderLineSchema], required: true, validate: [(lines) => lines.length > 0, "At least one line is required."] },
    orderTotal: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

SalesOrderSchema.index({ ownerID: 1, orderNumber: 1 }, { unique: true });

module.exports = mongoose.model("salesOrder", SalesOrderSchema);
