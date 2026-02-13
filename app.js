const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/home_work_68";

let dbStatus = "disconnected";

const connectWithRetry = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    dbStatus = "connected";
    console.log("MongoDB connected");
  } catch (err) {
    dbStatus = "error";
    console.error("MongoDB connection error:", err.message);
    setTimeout(connectWithRetry, 5000);
  }
};

connectWithRetry();

app.get("/", (req, res) => {
  res.send(
    `Hello from Express in Docker! MongoDB status: ${dbStatus}. Timestamp: ${new Date().toISOString()}`
  );
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
