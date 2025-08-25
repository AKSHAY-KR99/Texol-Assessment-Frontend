import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import socket from "../Socket";
import "./WelcomPage.css";

const baseURL = import.meta.env.VITE_BASE_URL;

const WelcomePage = () => {
    const [products, setProducts] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        // fetch products
        const fetchProducts = async () => {
            try {
                const res = await fetch(`${baseURL}/api/product/list`);
                const data = await res.json();
                setProducts(data.results || []);
            } catch (err) {
                console.error("Error fetching products", err);
            }
        };

        // fetch current user
        const fetchCurrentUser = async () => {
            try {
                const token = localStorage.getItem("token");
                const res = await fetch(`${baseURL}/api/user/current_user`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const data = await res.json();
                localStorage.setItem("role", data.role);
                setCurrentUser(data);
            } catch (err) {
                console.error("Error fetching current user", err);
            }
        };

        fetchProducts();
        fetchCurrentUser();
    }, []);

    // 👇 Setup socket listeners
    useEffect(() => {
        if (!currentUser) return;

        // 🔔 Notify admin when new order is placed
        if (currentUser.role === "admin") {
            socket.on("newOrder", (data) => {
                toast.info(`🛒 New Order Placed by User #${data.userId}`, {
                    position: "top-right",
                    autoClose: 4000,
                });
            });
        }

        // 🔔 Notify customers when a new product is added
        if (currentUser.role === "customer") {
            socket.on("newProduct", (data) => {
                toast.success(`🎉 New Product: ${data.name} - ₹${data.price}`, {
                    position: "top-right",
                    autoClose: 4000,
                });
            });
        }

        // cleanup listeners on unmount / role change
        return () => {
            socket.off("newOrder");
            socket.off("newProduct");
        };
    }, [currentUser]);

    const handleLogout = () => {
        localStorage.clear();
        navigate("/");
    };

    return (
        <div className="welcome-container">
            <ToastContainer position="top-right" autoClose={3000} />

            <h2>Welcome</h2>
            <p>You are logged in!</p>

            <div className="action-buttons">
                <button onClick={() => navigate("/cart")}>Go to Cart</button>
                <button className="secondary" onClick={() => navigate("/orders")}>
                    Orders
                </button>
                <button className="danger" onClick={handleLogout}>Logout</button>
            </div>

            {currentUser?.role === "admin" && (
                <div className="admin-section">
                    <button onClick={() => navigate("/product/add")}>Add Product</button>
                </div>
            )}

            <h3>Products</h3>
            {products.length === 0 ? (
                <p>No products found.</p>
            ) : (
                <div className="product-list">
                    {products.map((product) => (
                        <div key={product.product_id} className="product-card">
                            <h4>{product.name}</h4>
                            <p>{product.description}</p>
                            <p className="price">₹{product.price}</p>
                            <img
                                src={`${baseURL}/media/image_url/${product.image_url}`}
                                alt={product.name}
                            />
                            <div className="product-actions">
                                <button onClick={() => navigate(`/product/${product.product_id}`)}>
                                    View
                                </button>
                                {currentUser?.role === "admin" && (
                                    <button
                                        className="secondary"
                                        onClick={() => navigate(`/product/edit/${product.product_id}`)}
                                    >
                                        Edit
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );

};

export default WelcomePage;
