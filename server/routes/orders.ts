import express from "express";
import { Order } from "../models/Order.ts";
import { authMiddleware, adminMiddleware } from "../middleware/auth.ts";

const router = express.Router();

// Create order
router.post("/", authMiddleware, async (req: any, res) => {
  try {
    const order = new Order({ ...req.body, user: req.user.id });
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// User: Get orders
router.get("/my-orders", authMiddleware, async (req: any, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).populate("items.product");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Admin: Get all orders
router.get("/", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "name email").populate("items.product");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Admin: Update order status
router.put("/:id/status", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
