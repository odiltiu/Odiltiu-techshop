const mongoose = require("mongoose");

async function connectToDatabase() {
  if (!process.env.DATABASE_URL) {
    throw new Error(".env faylida DATABASE_URL topilmadi");
  }
  await mongoose.connect(process.env.DATABASE_URL);
  console.log("Bazaga ulandi");
}

module.exports = { connectToDatabase };
