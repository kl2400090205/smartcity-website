const express = require("express");
const router = express.Router();
const db = require("../db");
const bcrypt = require("bcryptjs");


// ================= REGISTER =================
router.post("/register", async (req, res) => {
  try {
    console.log("Incoming Data:", req.body);

    const { name, email, password } = req.body;

    // VALIDATION
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    // CHECK IF USER ALREADY EXISTS
    db.query(
      "SELECT * FROM users WHERE email = ?",
      [email],
      async (err, result) => {
        if (err) {
          console.log("DB ERROR:", err);
          return res.status(500).json({ message: "Database error" });
        }

        if (result.length > 0) {
          return res.status(400).json({ message: "User already exists ❌" });
        }

        // HASH PASSWORD
        const hashedPassword = await bcrypt.hash(password, 10);

        // INSERT USER
        db.query(
          "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
          [name, email, hashedPassword],
          (err, result) => {
            if (err) {
              console.log("INSERT ERROR:", err);
              return res.status(500).json({ message: "Insert failed" });
            }

            res.status(200).json({
              message: "User Registered Successfully ✅",
            });
          }
        );
      }
    );
  } catch (error) {
    console.log("SERVER ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});


// ================= LOGIN =================
router.post("/login", (req, res) => {
  try {
    console.log("Login Data:", req.body);

    const { email, password } = req.body;

    // VALIDATION
    if (!email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    // CHECK USER
    db.query(
      "SELECT * FROM users WHERE email = ?",
      [email],
      async (err, result) => {
        if (err) {
          console.log("DB ERROR:", err);
          return res.status(500).json({ message: "Database error" });
        }

        if (result.length === 0) {
          return res.status(400).json({ message: "User not found ❌" });
        }

        const user = result[0];

        // COMPARE PASSWORD
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
          return res.status(400).json({ message: "Wrong password ❌" });
        }

        res.status(200).json({
          message: "Login Successful ✅",
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
          },
        });
      }
    );
  } catch (error) {
    console.log("SERVER ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;