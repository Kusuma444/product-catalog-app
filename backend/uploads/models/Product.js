const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  ecoFriendly: Boolean,
  description: String,   // ✅ added
  image: String          // ✅ VERY IMPORTANT
});

module.exports = mongoose.model("Product", productSchema);