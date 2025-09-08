import React, { useState, useEffect } from "react";
import { getCart, removeFromCart } from "../api";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    setCartItems(getCart());
  }, []);

  const handleRemove = (id) => {
    removeFromCart(id);
    setCartItems(getCart());
  };

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <div>
          {cartItems.map(item => (
            <div key={item.id} style={{ border: "1px solid #bdc3c7", padding: "10px", marginBottom: "10px", borderRadius: "5px" }}>
              <h3>{item.name}</h3>
              <p>Price: ₹{item.price}</p>
              <button onClick={() => handleRemove(item.id)}
                style={{ padding: "5px 10px", backgroundColor: "#e74c3c", color: "white", border: "none", borderRadius: "5px" }}>
                Remove
              </button>
            </div>
          ))}
          <h3>Total: ₹{total}</h3>
        </div>
      )}
    </div>
  );
};

export default Cart;
