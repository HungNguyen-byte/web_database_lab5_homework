import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  useEffect(() => { api.myOrders().then(setOrders); }, []);
  return (
    <div style={{padding:16}}>
      <h2>My Orders</h2>
      {orders.map(o => (
        <details key={o._id} style={{marginBottom:8}}>
          <summary>#{o._id} — {o.status} — ${o.total}</summary>
          <pre style={{background:"#fafafa", padding:12}}>{JSON.stringify(o, null, 2)}</pre>
        </details>
      ))}
    </div>
  );
}
