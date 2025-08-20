import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";

const baseURL = import.meta.env.VITE_BASE_URL;

const AddProductPage = () => {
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
    const navigate = useNavigate();

    // Fetch categories
    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${baseURL}/api/product/category/list`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            if (res.ok) {
                const data = await res.json();
                setCategories(data.results || []);
            }
        } catch (err) {
            console.error("Error fetching categories", err);
        }
    };

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: files ? files[0] : value,
        }));
    };

    // Submit product
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const body = new FormData();
            Object.keys(formData).forEach((key) => {
                body.append(key, formData[key]);
            });

            const res = await fetch(`${baseURL}/api/product/create`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body,
            });

            if (res.ok) {
                navigate("/welcome");
            } else {
                const errData = await res.json();
                alert("Error: " + errData.message);
            }
        } catch (err) {
            console.error("Error adding product", err);
        }
    };

    // Add new category
    const handleAddCategory = async () => {
        if (!newCategory.trim()) {
            alert("Enter category name");
            return;
        }
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${baseURL}/api/product/category/insert`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ name: newCategory }),
            });
            if (res.ok || res.status === 201) {
                alert("Category added successfully!");
                setNewCategory("");
                fetchCategories(); // refresh categories
            } else {
                const errData = await res.json();
                alert("Error: " + errData.message);
            }
        } catch (err) {
            console.error("Error adding category", err);
        }
    };

    return (
        <div>
            <Header></Header>
            <h2>Add Product</h2>
            <form onSubmit={handleSubmit}>
                <input
                    name="name"
                    placeholder="Name"
                    onChange={handleChange}
                    required
                />
                <input
                    name="description"
                    placeholder="Description"
                    onChange={handleChange}
                />
                <input
                    name="price"
                    placeholder="Price"
                    type="number"
                    onChange={handleChange}
                    required
                />
                <input
                    name="stock"
                    placeholder="Stock"
                    type="number"
                    onChange={handleChange}
                />

                {/* Category Dropdown */}
                <select
                    name="category_id"
                    value={formData.category_id}
                    onChange={handleChange}
                    required
                >
                    <option value="">-- Select Category --</option>
                    {categories.map((cat) => (
                        <option key={cat.category_id} value={cat.category_id}>
                            {cat.name}
                        </option>
                    ))}
                </select>

                {/* Add new category */}
                <div style={{ marginTop: "10px" }}>
                    <input
                        type="text"
                        placeholder="New Category Name"
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                    />
                    <button type="button" onClick={handleAddCategory}>
                        Add Category
                    </button>
                </div>

                <input type="file" name="image_url" onChange={handleChange} />
                <button type="submit">Save</button>
            </form>
        </div>
    );
};

export default AddProductPage;
