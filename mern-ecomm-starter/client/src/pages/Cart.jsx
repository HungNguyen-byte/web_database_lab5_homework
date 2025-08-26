import React from "react";
import { useStore } from "../context/StoreProvider.jsx";

export default function Cart() {
  const { cart, updateQty, removeItem } = useStore();
  const subtotal = cart.items?.reduce((s,i)=> s + i.priceSnapshot*i.qty, 0) || 0;
  return (
    <div style={{padding:16}}>
      <h2>Shopping Cart</h2>
      {cart.items?.map(i => (
        <div key={i.variantSku} style={{display:"flex",gap:8, alignItems:"center", borderBottom:"1px solid #eee", padding:8}}>
          <div style={{flex:1}}>{i.variantSku}</div>
          <input type="number" min={0} value={i.qty} onChange={e=>updateQty(i.variantSku, parseInt(e.target.value)||0)} style={{width:60}}/>
          <div>${i.priceSnapshot * i.qty}</div>
          <button onClick={()=>removeItem(i.variantSku)}>Remove</button>
        </div>
      ))}
      <h3>Subtotal: ${subtotal}</h3>
    </div>
  );
}
