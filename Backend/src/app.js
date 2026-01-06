const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");
const applicationRoutes = require("./routes/application.routes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.use("/api/applications", applicationRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Something went wrong" });
});

module.exports = app;
