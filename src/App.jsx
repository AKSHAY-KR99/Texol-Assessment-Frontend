import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // import styles
import './App.css'

import Login from "./pages/Login"
import Register from "./pages/Register"
import Welcome from "./pages/Welcome"
import CartPage from "./pages/Cart"
import ProductDetailPage from "./pages/ProductDetail"
import OrdersPage from "./pages/OrdersPage"
import AddProductPage from "./pages/AddProductPage"
import EditProductPage from "./pages/EditProductPage"

const AppRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/product/add" element={<AddProductPage />} />
        <Route path="/product/edit/:id" element={<EditProductPage />} />
      </Routes>
    </>
  );
};

const App = () => (
  <Router>
    <AppRoutes />
    <ToastContainer position="top-right" autoClose={3000} /> {/* ✅ Global toast */}
  </Router>
);

export default App;
