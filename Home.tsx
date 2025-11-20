import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";



const Home: React.FC = () => {
  const navigate = useNavigate();
  const { cart } = useCart();

  const foodItems = [
    { name: "Pizza", emoji: "🍕", color: "from-red-500 to-orange-500" },
    { name: "Burger", emoji: "🍔", color: "from-yellow-500 to-orange-600" },
    { name: "Pasta", emoji: "🍝", color: "from-yellow-400 to-red-500" },
    { name: "Salad", emoji: "🥗", color: "from-green-400 to-emerald-600" },
    { name: "Sushi", emoji: "🍱", color: "from-pink-500 to-rose-600" },
    { name: "Dessert", emoji: "🍰", color: "from-purple-500 to-pink-500" },
  ];

  const handleOrderClick = () => {
    if (cart.length === 0) {
      alert("🛒 Please add items to your cart before placing an order!");
    } else {
      navigate("/order");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 pt-24 pb-16">
      {/* Hero Section */}
      <div className="container mx-auto px-6 mb-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600 mb-6"
        >
          Welcome to Foodly
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-600 max-w-2xl mx-auto text-xl leading-relaxed"
        >
          Discover amazing cuisines from around the world. Fresh ingredients,
          expert chefs, and lightning-fast delivery to your doorstep.
        </motion.p>

        <div className="flex gap-4 justify-center mt-8">
          <button
            onClick={handleOrderClick}
            className={`px-8 py-4 rounded-full font-bold text-lg shadow-lg transition-all duration-300 ${
              cart.length === 0
                ? "bg-gray-400 cursor-not-allowed text-white"
                : "bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:-translate-y-1 hover:shadow-xl"
            }`}
          >
            Order Now 🚀
          </button>

          <button
            onClick={() => navigate("/menu")}
            className="bg-white text-green-600 border-2 border-green-600 px-8 py-4 rounded-full font-bold text-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            View Menu
          </button>
        </div>
      </div>

      {/* Popular Categories */}
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-800 mb-12 text-center">
          Popular Categories
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {foodItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="relative group"
            >
              <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                ></div>

                <div className="relative z-10">
                  <div className="text-7xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                    {item.emoji}
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800 mb-3">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Explore our selection of delicious {item.name.toLowerCase()}{" "}
                    made with premium ingredients and authentic recipes.
                  </p>
                  <button
                    onClick={() => navigate("/menu")}
                    className={`bg-gradient-to-r ${item.color} text-white px-6 py-3 rounded-full font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300`}
                  >
                    Browse {item.name}
                  </button>
                </div>

                <div
                  className={`absolute -right-12 -bottom-12 w-40 h-40 bg-gradient-to-br ${item.color} rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-300`}
                ></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-6 mt-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: "⚡",
              title: "Fast Delivery",
              desc: "Get your food in 30 minutes or less",
            },
            {
              icon: "🌟",
              title: "Quality Food",
              desc: "Fresh ingredients, expertly prepared",
            },
            {
              icon: "💳",
              title: "Easy Payment",
              desc: "Multiple secure payment options",
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="text-6xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
