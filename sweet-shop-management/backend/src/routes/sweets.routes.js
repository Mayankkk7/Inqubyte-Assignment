const express = require("express");
const Sweet = require("../models/Sweet");
const { authMiddleware, adminOnly } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", async (req, res) => {
  const sweets = await Sweet.find();
  res.json(sweets);
});

router.get("/search", async (req, res) => {
  const { name, category, min, max } = req.query;

  const filter = {};
  if (name) filter.name = new RegExp(name, "i");
  if (category) filter.category = category;
  if (min || max) filter.price = { $gte: min || 0, $lte: max || Infinity };

  const sweets = await Sweet.find(filter);
  res.json(sweets);
});

router.post("/", authMiddleware, adminOnly, async (req, res) => {
  const sweet = await Sweet.create(req.body);
  res.status(201).json(sweet);
});

router.put("/:id", authMiddleware, adminOnly, async (req, res) => {
  const updated = await Sweet.findByIdAndUpdate(req.params.id, req.body, {
    new: true
  });
  res.json(updated);
});

router.delete("/:id", authMiddleware, adminOnly, async (req, res) => {
  await Sweet.findByIdAndDelete(req.params.id);
  res.json({ message: "Sweet deleted" });
});

router.post("/:id/purchase", authMiddleware, async (req, res) => {
  const sweet = await Sweet.findById(req.params.id);

  if (sweet.quantity <= 0) {
    return res.status(400).json({ message: "Out of stock" });
  }

  sweet.quantity -= 1;
  await sweet.save();

  res.json({ message: "Purchase successful", sweet });
});

router.post("/:id/restock", authMiddleware, adminOnly, async (req, res) => {
  const sweet = await Sweet.findById(req.params.id);
  sweet.quantity += req.body.amount || 1;
  await sweet.save();

  res.json({ message: "Restocked successfully", sweet });
});

module.exports = router;
