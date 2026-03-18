const express = require("express");
const router = express.Router();

const {
  createUser,
  getUsers
} = require("../controllers/userController");

// test route
router.get("/test", (req, res) => {
  res.send("Users route working");
});

router.post("/", createUser);
router.get("/", getUsers);

module.exports = router;
