const mongoose = require("mongoose");

const settingsSchema = new mongoose.Schema({
  storeName: { type: String, default: "iStore Aksessuarlar", trim: true },
  currency: { type: String, default: "so'm", trim: true },
  lowStockAlert: { type: Number, default: 5, min: 0 },
}, { toJSON: { virtuals: true, versionKey: false } });

const Settings = mongoose.model("settings", settingsSchema);

module.exports = { Settings };
