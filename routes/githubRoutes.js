const express = require("express");
const router = express.Router();

const GithubAccount = require("../models/GithubAccount");
const authMiddleware = require("../middleware/authMiddleware");

// Dashboard
router.get("/dashboard", authMiddleware, async (req, res) => {
  const accounts = await GithubAccount.find({
    addedBy: req.session.userId,
  });

  res.render("dashboard", { accounts });
});

// Show add account page
router.get("/add", authMiddleware, (req, res) => {
  res.render("addAccount");
});

// Add account
router.post("/add", authMiddleware, async (req, res) => {
  const { name, githubUsername } = req.body;

  await GithubAccount.create({
    name,
    githubUsername,
    addedBy: req.session.userId,
  });

  res.redirect("/github/dashboard");
});

// Delete account
router.post("/delete/:id", authMiddleware, async (req, res) => {
  try {
    await GithubAccount.deleteOne({
      _id: req.params.id,
      addedBy: req.session.userId, // security check
    });

    res.redirect("/github/dashboard");
  } catch (error) {
    res.send("Failed to delete account");
  }
});

module.exports = router;
