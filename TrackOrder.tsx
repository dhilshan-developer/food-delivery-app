import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import { motion } from "framer-motion";

interface OrderItem {
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface OrderData {
  id?: string;
  items: OrderItem[];
  total: number;
  orderStatus: string;
  createdAt?: any;
}

const TrackOrder: React.FC = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderId) return;

    const orderRef = doc(db, "orders", orderId);

    // 🧭 Real-time listener to reflect live status updates
    const unsubscribe = onSnapshot(
      orderRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data() as OrderData;
          setOrder({ id: snapshot.id, ...data });
        } else {
          setOrder(null);
        }
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching order:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [orderId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-green-700 text-xl">
        Loading order details...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-600 text-lg">
        Order not found ❌
      </div>
    );
  }

  // 🧾 Order status steps
  const statuses = ["Pending", "Preparing", "Out for Delivery", "Delivered"];
  const currentStep = statuses.indexOf(order.orderStatus);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-20 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto bg-white shadow-xl rounded-3xl p-10 border border-green-100"
      >
        <h1 className="text-4xl font-extrabold text-green-700 text-center mb-8">
          🚚 Track Your Order
        </h1>

        <div className="mb-8 text-center">
          <p className="text-lg text-gray-600">Order ID:</p>
          <p className="text-green-700 font-semibold text-xl">{order.id}</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-between items-center mb-10 relative">
          {statuses.map((status, index) => (
            <React.Fragment key={status}>
              <div
                className={`flex flex-col items-center ${
                  index <= currentStep ? "text-green-700" : "text-gray-400"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                    index <= currentStep ? "bg-green-600" : "bg-gray-300"
                  }`}
                >
                  {index + 1}
                </div>
                <p className="text-sm mt-2">{status}</p>
              </div>
              {index < statuses.length - 1 && (
                <div
                  className={`absolute top-5 left-[12.5%] right-[12.5%] h-1 ${
                    index < currentStep ? "bg-green-500" : "bg-gray-300"
                  }`}
                ></div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Order Items */}
        <div className="space-y-4">
          {order.items.map((item, i) => (
            <div
              key={i}
              className="flex justify-between items-center border-b border-gray-100 pb-3"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-xl"
                />
                <div>
                  <h3 className="font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-green-600 font-semibold">
                    ₹{item.price} × {item.quantity}
                  </p>
                </div>
              </div>
              <span className="text-gray-700 font-bold">
                ₹{item.price * item.quantity}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-8 text-right text-2xl font-bold text-green-700">
          Total: ₹{order.total}
        </div>
      </motion.div>
    </div>
  );
};

export default TrackOrder;
