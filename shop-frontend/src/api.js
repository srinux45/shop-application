const BASE_URL = "http://localhost:8080";

// ------------------ User Registration ------------------
export const registerUser = async (userData) => {
  try {
    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    const data = await res.json(); // parse JSON
    // Return success or error message
    return data.message || data.error;
  } catch (err) {
    console.error("Register failed:", err);
    return "Error during registration";
  }
};

// ------------------ User Login ------------------
export const loginUser = async (userData) => {
  try {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    const data = await res.json(); // parse JSON

    if (data.token) {
      localStorage.setItem("jwt", data.token); // save JWT in localStorage
      return "Login successful";
    } else if (data.error) {
      return data.error;
    }
  } catch (err) {
    console.error("Login failed:", err);
    return "Error during login";
  }
};

// ------------------ Get Items (with optional filters) ------------------
export const getItems = async (filters = {}) => {
  try {
    let url = `${BASE_URL}/items`;
    const query = new URLSearchParams(filters).toString();
    if (query) url += `?${query}`;

    const token = localStorage.getItem("jwt");
    const res = await fetch(url, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });

    const data = await res.json();
    return data || [];
  } catch (err) {
    console.error("Failed to fetch items:", err);
    return [];
  }
};

// ------------------ Cart Operations ------------------
export const getCart = () => {
  const cart = localStorage.getItem("cart");
  return cart ? JSON.parse(cart) : [];
};

export const addToCart = (item) => {
  const cart = getCart();
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
};

export const removeFromCart = (itemId) => {
  const cart = getCart().filter((i) => i.id !== itemId);
  localStorage.setItem("cart", JSON.stringify(cart));
};
