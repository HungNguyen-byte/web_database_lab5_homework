import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ p }) {
  const price = p.variants?.[0]?.price ?? 0;
  return (
    <div style={{border:"1px solid #eee",borderRadius:12,padding:12}}>
      <div style={{fontWeight:600}}>{p.title}</div>
      <div style={{opacity:.7, fontSize:12}}>{p.description}</div>
      <div style={{marginTop:8}}>From ${price}</div>
      <Link to={`/product/${p._id}`}>View</Link>
    </div>
  );
}
