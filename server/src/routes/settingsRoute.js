const express = require("express");
const { Settings } = require("../models/settingsModel.js");
const { Product } = require("../models/productModel.js");
const { Order } = require("../models/orderModel.js");
const { seedIfEmpty } = require("../seed.js");

const settingsRouter = express.Router();

async function getSettings() {
  return (await Settings.findOne()) || (await Settings.create({}));
}

settingsRouter.get("/settings", async (req, res) => {
  try {
    res.json(await getSettings());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

settingsRouter.patch("/settings", async (req, res) => {
  try {
    const settings = await getSettings();
    const { storeName, currency, lowStockAlert } = req.body;
    if (storeName !== undefined) settings.storeName = storeName;
    if (currency !== undefined) settings.currency = currency;
    if (lowStockAlert !== undefined) settings.lowStockAlert = lowStockAlert;
    await settings.save();
    res.json(settings);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

settingsRouter.delete("/data", async (req, res) => {
  try {
    await Promise.all([Product.deleteMany(), Order.deleteMany(), Settings.deleteMany()]);
    await seedIfEmpty();
    res.json({ message: "Ma'lumotlar bosh holatga qaytarildi" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = settingsRouter;
