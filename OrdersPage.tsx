import React, { useEffect, useState } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { motion } from "framer-motion";
import { db, auth } from "../firebase/firebaseConfig";
import { Link } from "react-router-dom"; // ✅ Import Link for navigation

interface Order {
  id: string;
  items: {
    name: string;
    price: number;
    quantity: number;
    image: string;
  }[];
  total: number;
  createdAt?: any;
}

const OrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const user = auth.currentUser;
        if (!user) {
          console.warn("No user logged in");
          setLoading(false);
          return;
        }

        // 🧾 Fetch user's orders
        const q = query(collection(db, "orders"), where("userId", "==", user.uid));
        const querySnapshot = await getDocs(q);

        const fetchedOrders: Order[] = querySnapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            ...data,
          } as Order;
        });

        console.log("Fetched orders:", fetchedOrders);
        setOrders(fetchedOrders);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    // ✅ Listen for user authentication
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) fetchOrders();
      else setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen text-green-700 text-xl">
        Loading your orders...
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-20 px-8">
      <h1 className="text-5xl font-extrabold text-green-700 text-center mb-12">
        🧾 My Orders
      </h1>

      {orders.length === 0 ? (
        <div className="text-center text-gray-600 text-lg">
          You haven’t placed any orders yet.
        </div>
      ) : (
        <div className="max-w-5xl mx-auto space-y-8">
          {orders.map((order) => (
            <motion.div
              key={order.id}
              whileHover={{ scale: 1.01 }}
              className="bg-white rounded-3xl shadow-xl p-8 border border-green-100"
            >
              <h2 className="text-2xl font-bold text-green-700 mb-4">
                Order #{order.id.slice(0, 8).toUpperCase()}
              </h2>

              <div className="space-y-4">
                {order.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between border-b border-gray-100 pb-3"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-xl"
                      />
                      <div>
                        <h3 className="font-semibold text-gray-800">
                          {item.name}
                        </h3>
                        <p className="text-green-600 font-semibold">
                          ₹{item.price} × {item.quantity}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 text-right text-xl font-bold text-green-700">
                Total: ₹{order.total}
              </div>

              {/* ✅ Track Order Link */}
              <div className="mt-4 text-right">
                <Link
                  to={`/track/${order.id}`}
                  className="inline-block text-green-700 font-semibold hover:underline"
                >
                  Track Order →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
