import React from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreProvider.jsx";

export default function Header() {
  const { cart } = useStore();
  const count = cart?.items?.reduce((a, b) => a + (b.qty || 0), 0) || 0;
  return (
    <header style={{display:"flex",gap:16,alignItems:"center",padding:12,borderBottom:"1px solid #ddd"}}>
      <Link to="/">Home</Link>
      <Link to="/cart">Cart ({count})</Link>
      <Link to="/checkout">Checkout</Link>
      <Link to="/dashboard">My Orders</Link>
      <Link to="/admin/products">Admin: Products</Link>
      <Link to="/admin/orders">Admin: Orders</Link>
    </header>
  );
}
