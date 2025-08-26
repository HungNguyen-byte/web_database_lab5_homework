import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  useEffect(() => { api.adminOrders().then(setOrders); }, []);

  async function updateStatus(id, status) {
    await api.adminUpdateOrder(id, status);
    const next = await api.adminOrders();
    setOrders(next);
  }

  return (
    <div style={{padding:16}}>
      <h2>Admin: Orders</h2>
      {orders.map(o => (
        <div key={o._id} style={{border:"1px solid #eee", padding:12, borderRadius:8, marginBottom:8}}>
          <div>#{o._id} — {o.status} — ${o.total}</div>
          <button onClick={()=>updateStatus(o._id, "paid")}>Mark Paid</button>
          <button onClick={()=>updateStatus(o._id, "shipped")}>Mark Shipped</button>
          <button onClick={()=>updateStatus(o._id, "delivered")}>Mark Delivered</button>
          <pre style={{background:"#fafafa"}}>{JSON.stringify(o, null, 2)}</pre>
        </div>
      ))}
    </div>
  );
}
