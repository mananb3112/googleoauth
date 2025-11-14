// models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    googleId: { type: String, required: true, unique: true },
    name: { type: String },
    email: { type: String, required: true, unique: true },
    picture: { type: String },

    // Business setup fields
    businessType: { type: String, enum: ["retailer", "seller"], default: null },

    businessName: { type: String, default: null },
    ownerName: { type: String, default: null },
    category: { type: String, default: null },
    address: { type: String, default: null },
    pincode: { type: String, default: null },
    city: { type: String, default: null },
    language: { type: String, default: "en" },
    currency: { type: String, default: "INR" },
    gstin: { type: String, default: null },

    isBusinessCompleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
