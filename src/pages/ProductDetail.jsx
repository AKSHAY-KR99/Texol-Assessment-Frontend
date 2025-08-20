import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "./Header";
const baseURL = import.meta.env.VITE_BASE_URL;

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();
  const role = localStorage.getItem("role"); // 👈 get role from storage

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`${baseURL}/api/product/get/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error("Error fetching product", err);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!product) return;

    const qty = prompt("Enter quantity:", "1");
    if (!qty || isNaN(qty) || parseInt(qty) <= 0) {
      alert("Invalid quantity");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first");
      navigate("/");
      return;
    }

    try {
      const res = await fetch(`${baseURL}/api/cart/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId: product.product_id,
          quantity: parseInt(qty),
        }),
      });

      if (res.ok) {
        const data = await res.json();
        alert(data.message || "Item added to cart");
        navigate("/cart");
      } else {
        const errMsg = await res.text();
        alert("Failed to add item to cart: " + errMsg);
      }
    } catch (err) {
      alert("Error adding item to cart");
    }
  };

  const handleDeleteProduct = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );
    if (!confirmDelete) return;

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first");
      navigate("/");
      return;
    }

    try {
      const res = await fetch(`${baseURL}/api/product/delete/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        const data = await res.json();
        alert(data.message || "Product deleted successfully");
        navigate("/welcome");
      } else {
        const errMsg = await res.text();
        alert("Failed to delete product: " + errMsg);
      }
    } catch (err) {
      alert("Error deleting product");
    }
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div>
      <Header />
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>Price: ₹{product.price}</p>
      <p>Stock: {product.stock}</p>
      <img
        src={`${baseURL}/media/image_url/${product.image_url}`}
        alt={product.name}
        width="200"
      />
      <br />
      <button onClick={handleAddToCart}>Add to Cart</button>
      <br />
      <button onClick={() => navigate("/welcome")}>Back</button>

      {/* 👇 Show Delete button only for admins */}
      {role === "admin" && (
        <>
          <br />
          <button
            onClick={handleDeleteProduct}
            style={{ background: "red", color: "white" }}
          >
            Delete Product
          </button>
        </>
      )}
    </div>
  );
};

export default ProductDetailPage;
