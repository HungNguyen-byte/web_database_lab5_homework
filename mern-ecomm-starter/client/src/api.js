const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";
const USER_ID = localStorage.getItem("uid") || "000000000000000000000001"; // mock
const ADMIN = localStorage.getItem("admin") === "true";

async function req(path, options = {}) {
  const res = await fetch(API_BASE + path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "x-user-id": USER_ID,
      "x-admin": ADMIN ? "true" : "false",
      ...(options.headers || {})
    }
  });
  if (!res.ok) throw new Error((await res.json()).message || "Request failed");
  return res.json();
}

export const api = {
  products: (params = "") => req(`/api/products${params}`),
  product: (id) => req(`/api/products/${id}`),
  cart: () => req(`/api/cart`),
  cartAdd: (payload) => req(`/api/cart/add`, { method: "POST", body: JSON.stringify(payload) }),
  cartUpdate: (payload) => req(`/api/cart/item`, { method: "PUT", body: JSON.stringify(payload) }),
  cartRemove: (sku) => req(`/api/cart/item/${sku}`, { method: "DELETE" }),
  checkout: (shipTo) => req(`/api/orders/checkout`, { method: "POST", body: JSON.stringify({ shipTo }) }),
  myOrders: () => req(`/api/orders/my`),
  adminOrders: () => req(`/api/orders`),
  adminUpdateOrder: (id, status) => req(`/api/orders/${id}/status`, { method: "PUT", body: JSON.stringify({ status }) }),
  adminCreateProduct: (payload) => req(`/api/products`, { method: "POST", body: JSON.stringify(payload) }),
  adminUpdateProduct: (id, payload) => req(`/api/products/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  categories: () => req(`/api/products/category/all/list`),
};
