import mongoose from "mongoose";
const VariantSchema = new mongoose.Schema({
  sku: { type: String, required: true, unique: true },
  size: { type: String },
  color: { type: String },
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 },
  images: [{ type: String }]
}, { _id: false });

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  variants: [VariantSchema],
  attributes: { type: Map, of: String }, // extra attributes if needed
  active: { type: Boolean, default: true }
}, { timestamps: true });

ProductSchema.index({ title: "text", description: "text" });
export default mongoose.model("Product", ProductSchema);
