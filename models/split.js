const mongoose = require("mongoose");

const splitSchema = new mongoose.Schema({
  userId: String,
  totalAmount: Number,
  scheme: String,
  needs: Number,
  wants: Number,
  savings: Number,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Split", splitSchema);
