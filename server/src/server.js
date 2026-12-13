const express = require("express");
const cors = require("cors");
const { connectToDatabase } = require("./database/database.js");
const productRouter = require("./routes/productRoute.js");
const orderRouter = require("./routes/orderRoute.js");
const settingsRouter = require("./routes/settingsRoute.js");
const { seedIfEmpty } = require("./seed.js");

const app = express();

app.use(express.json());
app.use(cors({ origin: ["http://localhost:5173"] }));

app.get("/health", (req, res) => {
  res.send("Server is healthy");
});

app.use("/api", productRouter);
app.use("/api", orderRouter);
app.use("/api", settingsRouter);

async function setup() {
  try {
    await connectToDatabase();
    await seedIfEmpty();
    const port = process.env.PORT || 7777;
    app.listen(port, () => console.log(`Server ${port}-portda ishlayapti`));
  } catch (error) {
    console.error("Server ishga tushmadi:", error.message);
    process.exit(1);
  }
}

setup();
