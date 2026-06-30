const express = require("express");
const Item = require("../models/Item");
const auth = require("../middleware/auth");

const router = express.Router();

// POST /items/add (protected)
router.post("/add", auth, async (req, res) => {
  try {
    const { name, description, type, location, date, image } = req.body;

    if (!name || !type || !location || !date) {
      return res.status(400).json({ message: "name, type, location, and date are required" });
    }

    const item = await Item.create({
      name,
      description: description || "",
      type,
      location,
      date: new Date(date),
      image: image || "",
      userId: req.user.id
    });

    return res.status(201).json({ message: "Item added", item });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
});

// GET /items (public) - supports ?search=keyword
router.get("/", async (req, res) => {
  try {
    const search = (req.query.search || "").trim();

    const query = search
      ? { name: { $regex: search, $options: "i" } }
      : {};

    const items = await Item.find(query)
      .sort({ createdAt: -1 })
      .populate("userId", "name email");

    return res.json({ items });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;
