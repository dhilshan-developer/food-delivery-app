import React from "react";
import { useCart } from "../context/CartContext";

const CartPage: React.FC = () => {
  const { cart, removeFromCart, getTotal, buyItems } = useCart();

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <h1 className="text-4xl font-bold text-green-700 mb-4">🛒 Your Cart</h1>
        <p className="text-gray-600 text-lg">
          Your cart is empty. Go to{" "}
          <a href="/menu" className="text-green-600 font-semibold underline">
            Menu
          </a>{" "}
          to add items 🍕
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-16 px-6">
      <h1 className="text-5xl font-extrabold text-center mb-10 text-green-700">
        🛒 Your Cart
      </h1>

      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-8">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4"
          >
            {/* ✅ Display image properly */}
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 object-cover rounded-xl shadow-md"
                onError={(e) =>
                  (e.currentTarget.src = "/images/default.jpg")
                } // fallback image
              />
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {item.name}
                </h3>
                <p className="text-green-600 font-bold">
                  ₹{item.price} × {item.quantity}
                </p>
              </div>
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 font-semibold hover:text-red-700 transition"
            >
              ✖ Remove
            </button>
          </div>
        ))}

        <div className="flex justify-between items-center mt-6">
          <h2 className="text-2xl font-bold text-green-700">
            Total: ₹{getTotal()}
          </h2>
          <button
            onClick={buyItems}
            className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-3 rounded-full font-semibold shadow-md hover:scale-105 transition-transform duration-300"
          >
            Buy Now 🚀
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
