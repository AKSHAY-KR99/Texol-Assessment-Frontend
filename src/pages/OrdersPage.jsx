import React, { useEffect, useState } from "react";
const baseURL = import.meta.env.VITE_BASE_URL;
import Header from "./Header";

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
        <div>
            <Header></Header>
            <h2>Welcome to Orders</h2>

            {orders.length === 0 ? (
                <p>No orders found</p>
            ) : (
                <div>
                    {orders.map((order) => (
                        <div
                            key={order.order_id}
                            style={{
                                border: "1px solid #ccc",
                                borderRadius: "8px",
                                margin: "15px 0",
                                padding: "10px",
                            }}
                        >
                            <h3>Order #{order.order_id}</h3>
                            <p>
                                <b>Total Price:</b> ₹{order.total_price} <br />
                                <b>Status:</b> {order.status} <br />
                                <b>Created At:</b>{" "}
                                {new Date(order.created_at).toLocaleString()}
                            </p>

                            <table
                                style={{
                                    width: "100%",
                                    borderCollapse: "collapse",
                                    marginTop: "10px",
                                }}
                            >
                                <thead>
                                    <tr style={{ backgroundColor: "#f2f2f2" }}>
                                        <th style={{ border: "1px solid #ccc", padding: "8px" }}>
                                            Product
                                        </th>
                                        <th style={{ border: "1px solid #ccc", padding: "8px" }}>
                                            Image
                                        </th>
                                        <th style={{ border: "1px solid #ccc", padding: "8px" }}>
                                            Quantity
                                        </th>
                                        <th style={{ border: "1px solid #ccc", padding: "8px" }}>
                                            Price
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {order.items.map((item) => (
                                        <tr key={item.order_item_id}>
                                            <td
                                                style={{ border: "1px solid #ccc", padding: "8px" }}
                                            >
                                                {item.product_name}
                                            </td>
                                            <td
                                                style={{ border: "1px solid #ccc", padding: "8px" }}
                                            >
                                                <img
                                                    src={`${baseURL}/media/image_url/${item.image_url}`}
                                                    alt={item.product_name}
                                                    width="80"
                                                />
                                            </td>
                                            <td
                                                style={{ border: "1px solid #ccc", padding: "8px" }}
                                            >
                                                {item.quantity}
                                            </td>
                                            <td
                                                style={{ border: "1px solid #ccc", padding: "8px" }}
                                            >
                                                ₹{item.price}
                                            </td>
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
