import React from "react";
import { Routes, Route } from "react-router-dom";
import StoreProvider from "./context/StoreProvider.jsx";
import Header from "./components/Header.jsx";
import Products from "./pages/Products.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import AdminProducts from "./pages/AdminProducts.jsx";
import AdminOrders from "./pages/AdminOrders.jsx";

export default function App() {
  return (
    <StoreProvider>
      <Header/>
      <Routes>
        <Route path="/" element={<Products/>}/>
        <Route path="/product/:id" element={<ProductDetail/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/checkout" element={<Checkout/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/admin/products" element={<AdminProducts/>}/>
        <Route path="/admin/orders" element={<AdminOrders/>}/>
      </Routes>
    </StoreProvider>
  );
}
