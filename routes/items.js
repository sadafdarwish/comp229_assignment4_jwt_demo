const express = require("express");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

// In-memory list simulating database items
let items = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Phone", price: 800 },
  { id: 3, name: "Headphones", price: 150 },
];

// Protected GET /api/items
router.get("/items", authMiddleware, (req, res) => {
  // Example: allow all authenticated users to read
  res.json({
    message: "Protected GET /items successful",
    user: req.user,
    data: items,
  });
});

// Protected DELETE /api/items/:id
router.delete("/items/:id", authMiddleware, (req, res) => {
  const id = parseInt(req.params.id, 10);

  // Example rule: only admin can delete
  if (req.user.role !== "admin") {
    return res
      .status(403)
      .json({ message: "Forbidden: only admin users can delete items" });
  }

  const index = items.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: `Item with id ${id} not found` });
  }

  const deleted = items.splice(index, 1)[0];

  res.json({
    message: `Item with id ${id} deleted successfully`,
    deletedItem: deleted,
    user: req.user,
  });
});

module.exports = router;
