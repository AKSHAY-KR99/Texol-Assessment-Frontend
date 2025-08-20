import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "./Header";

const baseURL = import.meta.env.VITE_BASE_URL;

const EditProductPage = () => {
    const { id } = useParams(); // product_id from URL
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        stock: "",
        category_id: "",
        image_url: null,
    });
    const [categories, setCategories] = useState([]);
    const [newCategory, setNewCategory] = useState("");
    const [showAddCategory, setShowAddCategory] = useState(false);
    const navigate = useNavigate();

    // Fetch categories from backend
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await fetch(`${baseURL}/api/product/category/list`);
                const data = await res.json();
                setCategories(data.results || []);
            } catch (err) {
                console.error("Error fetching categories:", err);
            }
        };
        fetchCategories();
    }, []);

    // Fetch product details
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const token = localStorage.getItem("token");
                const res = await fetch(`${baseURL}/api/product/get/${id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                if (res.ok) {
                    const data = await res.json();
                    setFormData({
                        name: data.name || "",
                        description: data.description || "",
                        price: data.price || "",
                        stock: data.stock || "",
                        category_id: data.category_id || "",
                        image_url: null, // keep empty for new upload
                    });
                } else {
                    console.error("Failed to fetch product details");
                }
            } catch (err) {
                console.error("Error fetching product:", err);
            }
        };
        if (id) fetchProduct();
    }, [id]);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: files ? files[0] : value,
        }));
    };

    // Update product
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const body = new FormData();
            Object.keys(formData).forEach((key) => {
                if (formData[key] !== null && formData[key] !== "")
                    body.append(key, formData[key]);
            });

            const res = await fetch(`${baseURL}/api/product/update/${id}`, {
                method: "PUT",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body,
            });

            if (res.ok) {
                alert("Product updated successfully");
                navigate("/welcome");
            } else {
                const errData = await res.json();
                alert("Error: " + errData.message);
            }
        } catch (err) {
            console.error("Error updating product", err);
        }
    };

    // Add new category
    const handleAddCategory = async () => {
        if (!newCategory.trim()) return alert("Enter category name");

        try {
            const res = await fetch(`${baseURL}/api/product/category/insert`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name: newCategory }),
            });

            if (res.ok) {
                alert("Category added successfully");
                setNewCategory("");
                setShowAddCategory(false);

                // refresh category list
                const updated = await fetch(`${baseURL}/api/product/category/list`);
                const data = await updated.json();
                setCategories(data.results || []);
            } else {
                const errData = await res.json();
                alert("Error: " + errData.message);
            }
        } catch (err) {
            console.error("Error adding category:", err);
        }
    };

    return (
        <div>
            <Header></Header>
            <h2>Edit Product</h2>
            <form onSubmit={handleSubmit}>
                <input
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
                <input
                    name="description"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                />
                <input
                    name="price"
                    placeholder="Price"
                    type="number"
                    value={formData.price}
                    onChange={handleChange}
                    required
                />
                <input
                    name="stock"
                    placeholder="Stock"
                    type="number"
                    value={formData.stock}
                    onChange={handleChange}
                />

                {/* Category Dropdown */}
                <select
                    name="category_id"
                    value={formData.category_id}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Category</option>
                    {categories.map((cat) => (
                        <option key={cat.category_id} value={cat.category_id}>
                            {cat.name}
                        </option>
                    ))}
                </select>

                {/* Add Category Button */}
                <button type="button" onClick={() => setShowAddCategory(!showAddCategory)}>
                    + Add Category
                </button>

                {showAddCategory && (
                    <div>
                        <input
                            type="text"
                            placeholder="New Category"
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value)}
                        />
                        <button type="button" onClick={handleAddCategory}>
                            Save Category
                        </button>
                    </div>
                )}

                <input type="file" name="image_url" onChange={handleChange} />
                <button type="submit">Update</button>
            </form>
        </div>
    );
};

export default EditProductPage;
