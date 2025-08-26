import React, { useEffect, useState } from "react";
import { api } from "../api";
import ProductCard from "../components/ProductCard.jsx";

export default function Products() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  async function load() {
    const qs = `?search=${encodeURIComponent(search)}&page=${page}&limit=12`;
    const data = await api.products(qs);
    setItems(data.items || []);
  }
  useEffect(() => { load(); }, [page]);

  return (
    <div style={{padding:16}}>
      <div style={{display:"flex", gap:8, marginBottom:12}}>
        <input placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)}/>
        <button onClick={() => { setPage(1); load(); }}>Search</button>
      </div>
      <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))", gap:12}}>
        {items.map(p => <ProductCard key={p._id} p={p}/>)}
      </div>
      <div style={{display:"flex", gap:8, marginTop:12}}>
        <button onClick={()=> setPage(Math.max(1, page-1))}>Prev</button>
        <div>Page {page}</div>
        <button onClick={()=> setPage(page+1)}>Next</button>
      </div>
    </div>
  );
}
