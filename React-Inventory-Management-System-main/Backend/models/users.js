const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    organizationID: { type: mongoose.Schema.Types.ObjectId, ref: "organization", default: null },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    password: { type: String, required: true },
    phoneNumber: { type: String, trim: true, default: "" },
    imageUrl: { type: String, trim: true, default: "" },
    role: { type: String, enum: ["Administrator", "Manager", "Staff"], default: "Staff" },
    assignedLocationIDs: [{ type: mongoose.Schema.Types.ObjectId, ref: "location" }],
    status: { type: String, enum: ["Active", "Invited", "Inactive"], default: "Active" },
}, { timestamps: true });

UserSchema.index({ organizationID: 1, email: 1 }, { unique: true, sparse: true });

const User = mongoose.model("users", UserSchema);
module.exports = User;