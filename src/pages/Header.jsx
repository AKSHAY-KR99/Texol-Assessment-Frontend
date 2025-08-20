// src/components/Header.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.clear();
        navigate("/");
    };

    return (
        <div style={{ background: "#eee", padding: "10px" }}>
            <button onClick={() => navigate("/cart")}>Cart</button>
            <button onClick={() => navigate("/orders")}>Orders</button>
            <button onClick={handleLogout} style={{ marginLeft: "10px" }}>
                Logout
            </button>
        </div>
    );
};

export default Header;
