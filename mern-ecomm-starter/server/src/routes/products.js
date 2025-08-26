import express from "express";
import Product from "../models/Product.js";
import Category from "../models/Category.js";
import { requireAdmin } from "../middleware/mockAuth.js";
import { paginate } from "../utils/pagination.js";

const router = express.Router();

// GET /api/products - list with search/filter/pagination
router.get("/", async (req, res) => {
  const { search, category, size, color, minPrice, maxPrice, page, limit } = req.query;
  const filter = { active: true };

  if (search) filter.$text = { $search: search };
  if (category) filter.category = category;
  if (size) filter["variants.size"] = size;
  if (color) filter["variants.color"] = color;
  if (minPrice || maxPrice) {
    filter["variants.price"] = {};
    if (minPrice) filter["variants.price"].$gte = Number(minPrice);
    if (maxPrice) filter["variants.price"].$lte = Number(maxPrice);
  }

  const { p, l, skip } = paginate({ page, limit });
  const [items, total] = await Promise.all([
    Product.find(filter).skip(skip).limit(l).lean(),
    Product.countDocuments(filter)
  ]);
  res.json({ items, page: p, limit: l, total });
});

// GET /api/products/:id
router.get("/:id", async (req, res) => {
  const prod = await Product.findById(req.params.id).lean();
  if (!prod) return res.status(404).json({ message: "Product not found" });
  res.json(prod);
});

// --- Admin endpoints ---
// POST /api/products
router.post("/", requireAdmin, async (req, res) => {
  const prod = await Product.create(req.body);
  res.status(201).json(prod);
});

// PUT /api/products/:id
router.put("/:id", requireAdmin, async (req, res) => {
  const prod = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(prod);
});

// DELETE /api/products/:id
router.delete("/:id", requireAdmin, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

// Categories (bonus)
router.get("/category/all/list", async (_req, res) => {
  const cats = await Category.find().lean();
  res.json(cats);
});

export default router;
