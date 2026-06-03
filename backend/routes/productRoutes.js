const express = require("express");
const router = express.Router();
// Aapke models folder ke mutabik Product model ka correct relative path (verify if needed)
const Product = require("../models/Product");


router.get("/", async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error while fetching products", 
      error: error.message 
    });
  }
});

router.post("/add", async (req, res) => {
  try {
    const { name, price, category, image, description, colors, sizes } = req.body;

    if (!name || !price || !category || !image) {
      return res.status(400).json({ success: false, message: "Missing mandatory fields." });
    }

    const newProduct = new Product({
      name: name.trim(),
      price: Number(price),
      category: category.trim(),
      image: image.trim(),
      description: description ? description.trim() : "",
      // Front-end se aane wale comma-separated string ko array me convert karega backend automatically
      colors: colors ? colors.split(",").map(c => c.trim()) : [],
      sizes: sizes ? sizes.split(",").map(s => s.trim()) : []
    });

    await newProduct.save();
    res.status(201).json({ success: true, message: "⚡ Product with variants launched!", data: newProduct });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});


module.exports = router;