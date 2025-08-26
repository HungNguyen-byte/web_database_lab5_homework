import React from "react";

export default function VariantSelector({ variants, value, onChange }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)}>
      <option value="">Select variant</option>
      {variants.map(v => (
        <option key={v.sku} value={v.sku}>
          {v.color || ""} {v.size || ""} — ${v.price} — {v.stock} in stock
        </option>
      ))}
    </select>
  );
}
