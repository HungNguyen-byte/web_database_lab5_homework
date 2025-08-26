import express from "express";
import Cart from "../models/Cart.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { requireUser, requireAdmin } from "../middleware/mockAuth.js";

const router = express.Router();

// POST /api/orders/checkout { shipTo }
router.post("/checkout", requireUser, async (req, res) => {
  const { shipTo } = req.body;
  const cart = await Cart.findOne({ user: req.userId }).lean();
  if (!cart || cart.items.length === 0) return res.status(400).json({ message: "Cart is empty" });

  // Build order items with current product/variant info
  const variantMap = new Map();
  const prods = await Product.find({ _id: { $in: cart.items.map(i => i.product) } });
  prods.forEach(p => p.variants.forEach(v => variantMap.set(v.sku, { p, v })));

  let subtotal = 0;
  const items = cart.items.map(i => {
    const { p, v } = variantMap.get(i.variantSku) || {};
    if (!p || !v) return null;
    subtotal += v.price * i.qty;
    return {
      product: p._id,
      variantSku: v.sku,
      title: p.title,
      size: v.size,
      color: v.color,
      qty: i.qty,
      price: v.price
    };
  }).filter(Boolean);

  const shippingFee = subtotal > 100 ? 0 : 5;
  const total = subtotal + shippingFee;

  const order = await Order.create({
    user: req.userId,
    items, subtotal, shippingFee, total,
    status: "pending",
    shipTo,
    payment: { method: "cod" }
  });

  // Decrement inventory
  for (const it of items) {
    const prod = prods.find(p => String(p._id) === String(it.product));
    const variant = prod.variants.find(v => v.sku === it.variantSku);
    variant.stock = Math.max(0, (variant.stock || 0) - it.qty);
    await prod.save();
  }

  // Clear cart
  await Cart.findOneAndUpdate({ user: req.userId }, { items: [] });

  res.status(201).json(order);
});

// GET /api/orders/my
router.get("/my", requireUser, async (req, res) => {
  const orders = await Order.find({ user: req.userId }).sort({ createdAt: -1 }).lean();
  res.json(orders);
});

// --- Admin ---
router.get("/", requireAdmin, async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 }).lean();
  res.json(orders);
});

router.put("/:id/status", requireAdmin, async (req, res) => {
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  res.json(order);
});

export default router;
