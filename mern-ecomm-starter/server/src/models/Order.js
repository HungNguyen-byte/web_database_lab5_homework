import mongoose from "mongoose";

const OrderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  variantSku: { type: String, required: true },
  title: String,
  size: String,
  color: String,
  qty: { type: Number, required: true },
  price: { type: Number, required: true }
}, { _id: false });

const OrderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [OrderItemSchema],
  subtotal: Number,
  shippingFee: Number,
  total: Number,
  status: { type: String, enum: ["pending", "paid", "shipped", "delivered", "cancelled"], default: "pending" },
  shipTo: {
    fullName: String, phone: String,
    line1: String, line2: String,
    city: String, state: String, postalCode: String, country: String
  },
  payment: {
    method: { type: String, default: "cod" },
    txId: String
  }
}, { timestamps: true });

export default mongoose.model("Order", OrderSchema);
