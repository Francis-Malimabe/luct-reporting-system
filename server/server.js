// server.js

const express = require("express");
const cors = require("cors");
const mysql = require("mysql");
require("dotenv").config();

const studentRoutes = require("./routes/studentRoutes");
const classRoutes = require("./routes/classRoutes");
const reportRoutes = require("./routes/reportRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "luct database",
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL database");
  }
});



// Routes
app.use("/api/students", studentRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/auth", authRoutes);

// Example product route
app.post("/api/products", (req, res) => {
  const { name, price, category } = req.body;
  const query = "INSERT INTO products (name, price, category) VALUES (?, ?, ?)";
  db.query(query, [name, price, category], (err, result) => {
    if (err) {
      console.error("❌ Failed to add product:", err);
      res.status(500).json({ error: "Failed to add product" });
    } else {
      res.status(200).json({ message: "✅ Product added successfully" });
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
