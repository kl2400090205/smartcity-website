const express = require("express");
const cors = require("cors");

const app = express();

// IMPORT DATABASE
const db = require("./db");

// IMPORT ROUTES
const authRoutes = require("./routes/auth");

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// CHECK DB CONNECTION (IMPORTANT 🔥)
db.connect((err) => {
  if (err) {
    console.log("Database connection failed ❌", err);
  } else {
    console.log("MySQL Connected ✅");
  }
});

// ROUTES
app.use("/api", authRoutes);

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

// HANDLE UNKNOWN ROUTES (GOOD PRACTICE)
app.use((req, res) => {
  res.status(404).json({ message: "Route not found ❌" });
});

// START SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});