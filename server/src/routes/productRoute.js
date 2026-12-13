const express = require("express");
const mongoose = require("mongoose");
const { Product } = require("../models/productModel.js");

const productRouter = express.Router();

productRouter.get("/products", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

productRouter.get("/products/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: "Tovar topilmadi" });
    }
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Tovar topilmadi" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

productRouter.post("/products", async (req, res) => {
  try {
    const { name, brand, category, buyPrice, sellPrice, stock } = req.body;
    const product = await Product.create({ name, brand, category, buyPrice, sellPrice, stock });
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

productRouter.patch("/products/:id", async (req, res) => {
  try {
    const allowed = ["name", "brand", "category", "buyPrice", "sellPrice", "stock"];
    const data = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) data[key] = req.body[key];
    }
    const product = await Product.findByIdAndUpdate(req.params.id, data, {
      runValidators: true,
      returnDocument: "after",
    });
    if (!product) return res.status(404).json({ message: "Tovar topilmadi" });
    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

productRouter.delete("/products/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Tovar topilmadi" });
    res.json({ message: "Tovar o'chirildi" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = productRouter;
