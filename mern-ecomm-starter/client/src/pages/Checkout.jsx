import React, { useState } from "react";
import { api } from "../api";

export default function Checkout() {
  const [shipTo, setShipTo] = useState({
    fullName: "", phone: "", line1: "", line2: "", city: "", state: "", postalCode: "", country: ""
  });
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  function onChange(e) { setShipTo({ ...shipTo, [e.target.name]: e.target.value }); }

  async function submit() {
    setError("");
    // Very basic validation
    if (!shipTo.fullName || !shipTo.phone || !shipTo.line1 || !shipTo.city || !shipTo.country) {
      setError("Please fill required fields");
      return;
    }
    const o = await api.checkout(shipTo);
    setOrder(o);
  }

  return (
    <div style={{padding:16}}>
      <h2>Checkout</h2>
      {error && <div style={{color:"red"}}>{error}</div>}
      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, maxWidth:700}}>
        {Object.keys(shipTo).map(k => (
          <input key={k} name={k} placeholder={k} value={shipTo[k]} onChange={onChange}/>
        ))}
      </div>
      <button onClick={submit} style={{marginTop:12}}>Place Order (COD)</button>
      {order && <pre style={{marginTop:12, background:"#fafafa", padding:12}}>{JSON.stringify(order, null, 2)}</pre>}
    </div>
  );
}
