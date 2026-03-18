const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");

const User = require("../models/User");

/* =====================================================
   TEMPORARY ROUTE: CREATE FIRST USER (RUN ONCE ONLY)
   URL: http://localhost:5000/create-first-user
   REMOVE THIS ROUTE AFTER FIRST LOGIN
===================================================== */
/*router.get("/create-first-user", async (req, res) => {
  try {
    const existingUser = await User.findOne({ email: "admin@gmail.com" });
    if (existingUser) {
      return res.send("User already exists");
    }

    const hashedPassword = await bcrypt.hash("admin123", 10);

    await User.create({
      email: "admin@gmail.com",
      password: hashedPassword,
    });

    res.send("First user created successfully");
  } catch (error) {
    console.error(error);
    res.send("Error creating first user");
  }
});

/* ======================
   LOGIN PAGE
====================== */
router.get("/", (req, res) => {
  res.render("login");
});

/* ======================
   LOGIN LOGIC
====================== */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.send("User not found");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.send("Incorrect password");
    }

    req.session.userId = user._id;
    res.redirect("/github/dashboard");
  } catch (error) {
    console.error(error);
    res.send("Login failed");
  }
});

/* ======================
   LOGOUT
====================== */
router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
});

module.exports = router;
