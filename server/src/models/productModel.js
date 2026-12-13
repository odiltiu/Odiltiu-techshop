const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minLength: 2 },
    brand: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    buyPrice: { type: Number, required: true, min: 0 },
    sellPrice: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0 },
    sold: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true, toJSON: { virtuals: true, versionKey: false } },
);

const Product = mongoose.model("product", productSchema);

module.exports = { Product };
