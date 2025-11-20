import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import CartPage from "./pages/CartPage";
import OrdersPage from "./pages/OrdersPage";
import TrackOrder from "./pages/TrackOrder"; // ✅ Added import
import Login from "./pages/login";
import Signup from "./pages/signup";
import Navbar from "./components/navbar"; // ✅ Correct import case
import FloatingCartIcon from "./components/FloatingCartIcon";
import { useAuth } from "./context/AuthContext"; // ✅ To check if logged in

const App: React.FC = () => {
  const { currentUser } = useAuth();

  return (
    <BrowserRouter>
      {/* 🌿 Navbar visible everywhere except login/signup */}
      <Navbar />

      <Routes>
        {/* 🏠 Home Page */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        {/* 🍽️ Menu Page */}
        <Route
          path="/menu"
          element={
            <ProtectedRoute>
              <Menu />
            </ProtectedRoute>
          }
        />

        {/* 🛒 Cart Page */}
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <CartPage />
            </ProtectedRoute>
          }
        />

        {/* 🧾 My Orders Page */}
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <OrdersPage />
            </ProtectedRoute>
          }
        />

        {/* 🚚 Track Order Page */}
        <Route
          path="/track/:orderId"
          element={
            <ProtectedRoute>
              <TrackOrder />
            </ProtectedRoute>
          }
        />

        {/* 🔐 Authentication Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

      {/* 🛍️ Floating Cart Icon — only visible for logged-in users */}
      {currentUser && <FloatingCartIcon />}
    </BrowserRouter>
  );
};

export default App;
