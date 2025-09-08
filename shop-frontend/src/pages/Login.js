import React, { useState } from "react";
import { loginUser } from "../api";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await loginUser({ username, password });
    setMessage(res);
    if (res === "Login successful") {
      setTimeout(() => navigate("/"), 500);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required
          style={{ padding: "5px", margin: "5px 0", width: "200px" }} />
        <br />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required
          style={{ padding: "5px", margin: "5px 0", width: "200px" }} />
        <br />
        <button type="submit" style={{ padding: "5px 10px", backgroundColor: "#2980b9", color: "white", border: "none", borderRadius: "5px" }}>
          Login
        </button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default Login;
