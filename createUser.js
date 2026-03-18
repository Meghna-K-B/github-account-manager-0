const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/User");

// Connect DB
mongoose.connect("mongodb://127.0.0.1:27017/githubManager", {

});

async function createAdmin() {
  const hashedPassword = await bcrypt.hash("admin123", 10);

  await User.create({
    email: "admin@gmail.com",
    password: hashedPassword,
  });

  console.log("Admin user created");
  mongoose.connection.close();
}

createAdmin();
