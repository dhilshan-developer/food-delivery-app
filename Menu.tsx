import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Menu: React.FC = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  // ✅ Use real images (you can replace with your own / public folder images)
  const menuItems = [
    {
      id: 1,
      name: "Margherita Pizza",
      price: 299,
      image: "/images/pizza.jpg",
    },
    {
      id: 2,
      name: "Veggie Burger",
      price: 199,
      image: "/images/Burger.jpg",
    },
    {
      id: 3,
      name: "Pasta Alfredo",
      price: 249,
      image: "/images/pasta.jpg",
    },
    {
      id: 4,
      name: "Fresh Salad",
      price: 149,
      image: "/images/salad.jpg",
    },
    {
      id: 5,
      name: "Chocolate Cake",
      price: 179,
      image: "/images/cake.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-16 px-6">
      <h1 className="text-5xl font-extrabold text-center mb-10 text-green-700">
        🍽️ Explore Our Menu
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl shadow-xl p-8 text-center hover:shadow-2xl transition-all duration-300 border border-gray-100"
          >
            {/* Food image */}
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-48 object-cover rounded-2xl mb-6 shadow-md"
            />

            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              {item.name}
            </h2>
            <p className="text-green-600 font-bold text-xl mb-4">₹{item.price}</p>

            <button
              onClick={() => addToCart(item)}
              className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition-all"
            >
              Add to Cart 🛒
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
