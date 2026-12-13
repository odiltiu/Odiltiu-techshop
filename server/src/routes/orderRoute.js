const express = require("express");
const mongoose = require("mongoose");
const { Product } = require("../models/productModel.js");
const { Order } = require("../models/orderModel.js");

const orderRouter = express.Router();

orderRouter.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

async function nextOrderNumber() {
  const last = await Order.findOne().sort({ createdAt: -1 });
  const lastNumber = last ? Number(last.orderNumber.replace("ORD-", "")) : 100;
  return `ORD-${lastNumber + 1}`;
}

orderRouter.post("/orders", async (req, res) => {
  const { items, customer, phone, source } = req.body;
  const taken = [];

  try {
    if (!Array.isArray(items) || items.length === 0) {
      throw new Error("Kamida bitta tovar kerak");
    }

    const orderItems = [];
    const updatedProducts = [];

    for (const item of items) {
      const qty = Number(item.qty);
      if (!mongoose.isValidObjectId(item.productId)) {
        throw new Error("Tovar topilmadi");
      }
      if (!Number.isInteger(qty) || qty < 1) {
        throw new Error("Soni kamida 1 ta butun son bo'lishi kerak");
      }

      const product = await Product.findOneAndUpdate(
        { _id: item.productId, stock: { $gte: qty } },
        { $inc: { stock: -qty, sold: qty } },
        { returnDocument: "after" },
      );

      if (!product) {
        throw new Error("Tovar topilmadi yoki omborda yetarli qoldiq yo'q");
      }

      taken.push({ productId: product._id, qty });
      updatedProducts.push(product);
      orderItems.push({ productId: product._id, name: product.name, price: product.sellPrice, qty });
    }

    const total = orderItems.reduce((sum, i) => sum + i.price * i.qty, 0);

    const order = await Order.create({
      orderNumber: await nextOrderNumber(),
      customer: customer || undefined,
      phone,
      source,
      items: orderItems,
      total,
    });

    res.status(201).json({ order, products: updatedProducts });
  } catch (error) {
    for (const t of taken) {
      await Product.updateOne({ _id: t.productId }, { $inc: { stock: t.qty, sold: -t.qty } });
    }
    res.status(400).json({ message: error.message });
  }
});

module.exports = orderRouter;
