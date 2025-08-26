import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "../db.js";
import Product from "../models/Product.js";
import Category from "../models/Category.js";
import User from "../models/User.js";

await connectDB(process.env.MONGODB_URI);

await Promise.all([Product.deleteMany({}), Category.deleteMany({}), User.deleteMany({})]);

const cat = await Category.create({ name: "T-Shirts", slug: "t-shirts" });
const u1 = await User.create({ name: "Demo User", email: "demo@example.com", isAdmin: true });

await Product.create([
  {
    title: "Basic Tee",
    description: "Soft cotton tee",
    category: cat._id,
    variants: [
      { sku: "TEE-BLK-S", size: "S", color: "Black", price: 15, stock: 20, images: [] },
      { sku: "TEE-BLK-M", size: "M", color: "Black", price: 15, stock: 30, images: [] },
      { sku: "TEE-WHT-S", size: "S", color: "White", price: 15, stock: 10, images: [] }
    ]
  },
  {
    title: "Logo Tee",
    description: "Branded logo tee",
    category: cat._id,
    variants: [
      { sku: "LOGO-RED-M", size: "M", color: "Red", price: 20, stock: 15, images: [] },
      { sku: "LOGO-RED-L", size: "L", color: "Red", price: 20, stock: 10, images: [] }
    ]
  }
]);

console.log("✅ Seeded products, category, and a demo user.");
process.exit(0);
