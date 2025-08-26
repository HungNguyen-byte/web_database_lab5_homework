import express from "express";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import { requireUser } from "../middleware/mockAuth.js";

const router = express.Router();

// helper to get or create cart
async function getCart(userId) {
  let cart = await Cart.findOne({ user: userId });
  if (!cart) cart = await Cart.create({ user: userId, items: [] });
  return cart;
}

// GET /api/cart
router.get("/", requireUser, async (req, res) => {
  const cart = await getCart(req.userId);
  res.json(cart);
});

// POST /api/cart/add { productId, variantSku, qty }
router.post("/add", requireUser, async (req, res) => {
  const { productId, variantSku, qty = 1 } = req.body;
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: "Product not found" });
  const variant = product.variants.find(v => v.sku === variantSku);
  if (!variant) return res.status(400).json({ message: "Invalid variant SKU" });
  if (variant.stock < qty) return res.status(400).json({ message: "Not enough stock" });

  const cart = await getCart(req.userId);
  const idx = cart.items.findIndex(i => i.variantSku === variantSku);
  if (idx >= 0) {
    cart.items[idx].qty += qty;
  } else {
    cart.items.push({
      product: product._id,
      variantSku,
      qty,
      priceSnapshot: variant.price
    });
  }
  await cart.save();
  res.json(cart);
});

// PUT /api/cart/item { variantSku, qty }
router.put("/item", requireUser, async (req, res) => {
  const { variantSku, qty } = req.body;
  const cart = await getCart(req.userId);
  const item = cart.items.find(i => i.variantSku == variantSku);
  if (!item) return res.status(404).json({ message: "Item not found" });
  if (qty <= 0) {
    cart.items = cart.items.filter(i => i.variantSku !== variantSku);
  } else {
    item.qty = qty;
  }
  await cart.save();
  res.json(cart);
});

// DELETE /api/cart/item/:sku
router.delete("/item/:sku", requireUser, async (req, res) => {
  const cart = await getCart(req.userId);
  cart.items = cart.items.filter(i => i.variantSku !== req.params.sku);
  await cart.save();
  res.json(cart);
});

// DELETE /api/cart/clear
router.delete("/clear", requireUser, async (req, res) => {
  const cart = await getCart(req.userId);
  cart.items = [];
  await cart.save();
  res.json(cart);
});

export default router;
