const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  image: { type: String, required: true },
  description: { type: String },
  // ⚡ NEW VARIANT FIELDS (Arrays of strings)
  colors: [{ type: String }], 
  sizes: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);