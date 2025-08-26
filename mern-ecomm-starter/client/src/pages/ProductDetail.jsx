import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api";
import { useStore } from "../context/StoreProvider.jsx";
import VariantSelector from "../components/VariantSelector.jsx";

export default function ProductDetail() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [sku, setSku] = useState("");
  const { addToCart } = useStore();

  useEffect(() => {
    api.product(id).then(setP);
  }, [id]);

  if (!p) return <div style={{padding:16}}>Loading...</div>;

  return (
    <div style={{padding:16}}>
      <h2>{p.title}</h2>
      <p>{p.description}</p>
      <VariantSelector variants={p.variants || []} value={sku} onChange={setSku}/>
      <button disabled={!sku} onClick={() => addToCart({ productId: p._id, variantSku: sku, qty: 1 })}>
        Add to cart
      </button>
    </div>
  );
}
