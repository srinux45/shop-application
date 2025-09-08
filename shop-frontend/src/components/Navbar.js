import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("jwt");

  const handleLogout = () => {
    localStorage.removeItem("jwt");
    navigate("/login");
  };

  return (
    <nav style={{
      display: "flex", justifyContent: "space-between", padding: "10px 20px",
      backgroundColor: "#34495e", color: "white"
    }}>
      <div>
        <Link to="/" style={{ color: "white", textDecoration: "none", fontWeight: "bold", fontSize: "20px" }}>
          ShopApp
        </Link>
      </div>
      <div>
        {isLoggedIn ? (
          <>
            <Link to="/cart" style={{ marginRight: "15px", color: "white" }}>Cart</Link>
            <button onClick={handleLogout} style={{
              backgroundColor: "#e74c3c", color: "white", border: "none",
              padding: "5px 10px", borderRadius: "5px", cursor: "pointer"
            }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ marginRight: "15px", color: "white" }}>Login</Link>
            <Link to="/register" style={{ color: "white" }}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
