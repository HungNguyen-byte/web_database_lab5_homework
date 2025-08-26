import mongoose from "mongoose";
const AddressSchema = new mongoose.Schema({
  fullName: String,
  phone: String,
  line1: String,
  line2: String,
  city: String,
  state: String,
  postalCode: String,
  country: String,
  default: { type: Boolean, default: false }
}, { _id: true });

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, sparse: true },
  isAdmin: { type: Boolean, default: false },
  addresses: [AddressSchema]
}, { timestamps: true });

export default mongoose.model("User", UserSchema);
