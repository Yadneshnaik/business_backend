const mongoose = require("mongoose");

const webDevSchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: String, required: true },
  description: { type: String, required: true },
  includes: { type: [String], required: true },
});

module.exports = mongoose.model("WebDev", webDevSchema);
