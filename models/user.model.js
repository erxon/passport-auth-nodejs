const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  googleId: String,
  name: {
    first: String,
    last: String,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    validate: {
      validator: function (email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      },
      message: "Invalid email format",
    },
  },
  hash: { type: String, required: true },
  authMethod: {
    type: String,
    enum: ["local", "google"],
    default: "local",
  },
  createdAt: Date,
  updatedAt: {
    type: Date,
    default: Date.now,
  }
});

userSchema.virtual("fullName").get(function () {
  return `${this.name.first} ${this.name.last}`;
});

const User = mongoose.model("Users", userSchema);
module.exports = User;
