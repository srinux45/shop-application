import React, { useEffect, useState } from "react";
import { getItems, addToCart } from "../api";

export default function Items() {
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const fetchItems = async () => {
    const filters = {};
    if(category) filters.category = category;
    if(minPrice) filters.minPrice = minPrice;
    if(maxPrice) filters.maxPrice = maxPrice;

    const data = await getItems(filters);
    setItems(data);
  };

  useEffect(() => { fetchItems(); }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Items</h2>

      <div>
        <input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
        <input placeholder="Min Price" value={minPrice} onChange={e => setMinPrice(e.target.value)} type="number" />
        <input placeholder="Max Price" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} type="number" />
        <button onClick={fetchItems}>Filter</button>
      </div>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", marginTop: "20px" }}>
        {items.map(item => (
          <div key={item.id} style={{ border: "1px solid gray", padding: "10px", width: "200px", borderRadius: "8px" }}>
            <h4>{item.name}</h4>
            <p>{item.category}</p>
            <p>₹{item.price}</p>
            <button onClick={() => addToCart(item)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}
