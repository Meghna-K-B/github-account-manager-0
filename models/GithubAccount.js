const mongoose = require("mongoose");

const githubAccountSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  githubUsername: {
    type: String,
    required: true,
  },
  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

module.exports = mongoose.model("GithubAccount", githubAccountSchema);
