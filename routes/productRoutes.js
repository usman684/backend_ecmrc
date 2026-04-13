const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// GET ALL
router.get("/users", async (req, res) => {
  const data = await Product.find();
  res.json(data);
});

// GET SINGLE
router.get("/users/:id", async (req, res) => {
  const data = await Product.findById(req.params.id);
  res.json(data);
});

// ADD
router.post("/users", async (req, res) => {
  try {
    console.log("🔥 BODY RECEIVED:", req.body);

    const newProduct = await Product.create(req.body);

    console.log("✅ SAVED:", newProduct);

    res.json(newProduct);
  } catch (err) {
    console.log("❌ ERROR:", err.message);
    res.status(500).json({ message: err.message });
  }
});
// UPDATE
router.put("/users/:id", async (req, res) => {
  const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
});

// DELETE
router.delete("/users/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
