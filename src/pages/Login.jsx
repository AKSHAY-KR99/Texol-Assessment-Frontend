import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginCss.css";
const baseURL = import.meta.env.VITE_BASE_URL;

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch(`${baseURL}/api/user/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.success) {
        localStorage.setItem("token", data.token);
        navigate("/welcome");
      } else {
        alert("Login failed");
      }
    } catch (err) {
      alert("Something went wrong");
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
      <button className="secondary" onClick={() => navigate("/register")}>
        Go to Register
      </button>
    </div>
  );

};

export default LoginPage;
