import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import socket from "../Socket";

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
        <div>
            <ToastContainer position="top-right" autoClose={3000} /> {/* Toast container */}

            <h2>Welcome</h2>
            <p>You are logged in!</p>
            <button onClick={() => navigate("/cart")}>Go to Cart</button>
            <button onClick={() => navigate("/orders")} style={{ marginLeft: "10px" }}>
                Orders
            </button>
            <button onClick={handleLogout}>Logout</button>

            {currentUser?.role === "admin" && (
                <div style={{ margin: "20px 0" }}>
                    <button onClick={() => navigate("/product/add")}>Add Product</button>
                </div>
            )}

            <h3>Products</h3>
            {products.length === 0 ? (
                <p>No products found.</p>
            ) : (
                <div>
                    {products.map((product) => (
                        <div
                            key={product.product_id}
                            style={{
                                border: "1px solid black",
                                margin: "10px",
                                padding: "10px",
                            }}
                        >
                            <h4>{product.name}</h4>
                            <p>{product.description}</p>
                            <p>Price: ₹{product.price}</p>
                            <img
                                src={`${baseURL}/media/image_url/${product.image_url}`}
                                alt={product.name}
                                width="150"
                            />
                            <br />
                            <button onClick={() => navigate(`/product/${product.product_id}`)}>
                                View
                            </button>

                            {currentUser?.role === "admin" && (
                                <button
                                    onClick={() => navigate(`/product/edit/${product.product_id}`)}
                                    style={{ marginLeft: "10px" }}
                                >
                                    Edit
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default WelcomePage;
