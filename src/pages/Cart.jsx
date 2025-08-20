import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";   // ✅ import toast
import Header from "./Header";

const baseURL = import.meta.env.VITE_BASE_URL;

const CartPage = () => {
    const [items, setItems] = useState([]);
    const [total, setTotal] = useState(0);
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    // Fetch cart items
    const fetchCart = async () => {
        try {
            const res = await fetch(`${baseURL}/api/cart/list`, {
                headers: { "Authorization": `Bearer ${token}` },
            });

            if (res.ok) {
                const data = await res.json();
                setItems(data.items || []);
                setTotal(data.total || 0);
            } else {
                toast.error("Failed to fetch cart");
            }
        } catch (err) {
            toast.error("Error fetching cart");
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    // Remove item
    const handleRemove = async (cartItemId) => {
        try {
            const res = await fetch(`${baseURL}/api/cart/remove/${cartItemId}`, {
                method: "DELETE",
                headers: { "Authorization": `Bearer ${token}` },
            });

            if (res.ok) {
                toast.success("Item removed");
                fetchCart();
            } else {
                toast.error("Failed to remove item");
            }
        } catch (err) {
            toast.error("Error removing item");
        }
    };

    // Update item quantity
    const handleUpdate = async (cartItemId) => {
        const qty = prompt("Enter new quantity:");
        if (!qty || isNaN(qty) || parseInt(qty) <= 0) {
            toast.warning("Invalid quantity");
            return;
        }

        try {
            const res = await fetch(`${baseURL}/api/cart/update/${cartItemId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify({ quantity: parseInt(qty) }),
            });

            if (res.ok) {
                const data = await res.json();
                toast.success(data.message || "Cart updated");
                fetchCart();
            } else {
                toast.error("Failed to update cart");
            }
        } catch (err) {
            toast.error("Error updating cart");
        }
    };

    // Checkout
    const handleCheckout = async () => {
        try {
            const res = await fetch(`${baseURL}/api/cart/checkout`, {
                method: "POST",
                headers: { "Authorization": `Bearer ${token}` },
            });

            if (res.ok) {
                toast.success("Checkout successful!");
                navigate("/orders");
            } else {
                toast.error("Checkout failed");
            }
        } catch (err) {
            toast.error("Error during checkout");
        }
    };

    return (
        <div>
            <Header />
            <h2>Welcome to Cart</h2>
            {items.length === 0 ? (
                <p>No items in cart</p>
            ) : (
                <div>
                    {items.map((item) => (
                        <div key={item.cart_item_id} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
                            <h4>{item.name}</h4>
                            <p>Price: ₹{item.price}</p>
                            <p>Quantity: {item.quantity}</p>
                            <img src={`${baseURL}/media/image_url/${item.image_url}`} alt={item.name} width="120" />
                            <br />
                            <button onClick={() => handleUpdate(item.cart_item_id)}>Edit Quantity</button>
                            <button onClick={() => handleRemove(item.cart_item_id)}>Remove</button>
                        </div>
                    ))}

                    <h3>Total: ₹{total}</h3>
                    <button onClick={handleCheckout} style={{ marginTop: "20px", padding: "10px" }}>
                        Checkout
                    </button>
                </div>
            )}
        </div>
    );
};

export default CartPage;
