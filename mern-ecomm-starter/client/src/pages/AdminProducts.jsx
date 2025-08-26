import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function AdminProducts() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", variants: [] });
  const [variant, setVariant] = useState({ sku: "", size: "", color: "", price: 0, stock: 0 });

  async function load() { const data = await api.products("?limit=100"); setItems(data.items); }
  useEffect(() => { load(); }, []);

  function addVariant() {
    setForm({ ...form, variants: [...(form.variants || []), variant] });
    setVariant({ sku: "", size: "", color: "", price: 0, stock: 0 });
  }

  async function create() {
    await api.adminCreateProduct(form);
    setForm({ title: "", description: "", variants: [] });
    await load();
  }

  return (
    <div style={{padding:16}}>
      <h2>Admin: Products</h2>
      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:16}}>
        <div>
          <h3>Create Product</h3>
          <input placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})}/>
          <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})}/>
          <div>
            <h4>Variants</h4>
            <input placeholder="SKU" value={variant.sku} onChange={e=>setVariant({...variant, sku:e.target.value})}/>
            <input placeholder="Size" value={variant.size} onChange={e=>setVariant({...variant, size:e.target.value})}/>
            <input placeholder="Color" value={variant.color} onChange={e=>setVariant({...variant, color:e.target.value})}/>
            <input type="number" placeholder="Price" value={variant.price} onChange={e=>setVariant({...variant, price:Number(e.target.value)})}/>
            <input type="number" placeholder="Stock" value={variant.stock} onChange={e=>setVariant({...variant, stock:Number(e.target.value)})}/>
            <button onClick={addVariant}>Add Variant</button>
            <pre style={{background:"#fafafa"}}>{JSON.stringify(form.variants, null, 2)}</pre>
          </div>
          <button onClick={create}>Create</button>
        </div>
        <div>
          <h3>All Products</h3>
          <pre style={{background:"#fafafa"}}>{JSON.stringify(items, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
}
