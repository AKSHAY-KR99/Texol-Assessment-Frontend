import React, { useEffect, useState } from "react";
const baseURL = import.meta.env.VITE_BASE_URL;
import Header from "./Header";
import "./Orders.css"

const OrdersPage = () => {
    const [orders, setOrders] = useState([]);
    const token = localStorage.getItem("token");

    // Fetch Orders
    const fetchOrders = async () => {
        try {
            const res = await fetch(`${baseURL}/api/orders/list`, {
                headers: {
                    "Authorization": `Bearer ${token}`,
                },
            });

            if (res.ok) {
                const data = await res.json();
                setOrders(data.orders || []);
            } else {
                console.error("Failed to fetch orders");
            }
        } catch (err) {
            console.error("Error fetching orders", err);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    return (
        <div className="orders-container">
            <Header />

            <h2>Welcome to Orders</h2>

            {orders.length === 0 ? (
                <p>No orders found</p>
            ) : (
                <div className="orders-list">
                    {orders.map((order) => (
                        <div key={order.order_id} className="order-card">
                            <h3>Order #{order.order_id}</h3>
                            <p>
                                <b>Total Price:</b> ₹{order.total_price} <br />
                                <b>Status:</b> {order.status} <br />
                                <b>Created At:</b> {new Date(order.created_at).toLocaleString()}
                            </p>

                            <table className="order-table">
                                <thead>
                                    <tr>
                                        <th>Product</th>
                                        <th>Image</th>
                                        <th>Quantity</th>
                                        <th>Price</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {order.items.map((item) => (
                                        <tr key={item.order_item_id}>
                                            <td>{item.product_name}</td>
                                            <td>
                                                <img
                                                    src={`${baseURL}/media/image_url/${item.image_url}`}
                                                    alt={item.product_name}
                                                />
                                            </td>
                                            <td>{item.quantity}</td>
                                            <td>₹{item.price}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );

};

export default OrdersPage;
