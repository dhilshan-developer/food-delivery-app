import React, { createContext, useContext, useState, type ReactNode } from "react";
import { collection, addDoc, serverTimestamp, updateDoc, doc } from "firebase/firestore";
import { db, auth } from "../firebase/firebaseConfig";
import Swal from "sweetalert2";
import cartAddSound from "../sounds/cart-add.mp3"; // ✅ Sound file

// ✅ Cart Item Interface
interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity?: number;
}

// ✅ Context Type
interface CartContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  buyItems: () => Promise<boolean>;
}

// ✅ Create Context
const CartContext = createContext<CartContextType | undefined>(undefined);

// ✅ Provider Component
export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  // ✅ Add or increment item + play sound
  const addToCart = (item: CartItem) => {
    try {
      const audio = new Audio(cartAddSound);
      audio.volume = 0.4;
      audio.play().catch(() => console.warn("Audio play blocked (user interaction required)."));
    } catch (error) {
      console.error("Sound error:", error);
    }

    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: (i.quantity ?? 1) + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  // ✅ Remove single item completely
  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // ✅ Clear all items
  const clearCart = () => setCart([]);

  // ✅ Calculate total
  const getTotal = () =>
    cart.reduce((sum, item) => sum + item.price * (item.quantity ?? 1), 0);

  // ✅ Handle Purchase with Auto Status Update
  const buyItems = async (): Promise<boolean> => {
    if (cart.length === 0) {
      await Swal.fire({
        icon: "info",
        title: "🛒 Your cart is empty!",
        text: "Add something delicious first 😋",
        confirmButtonColor: "#16a34a",
      });
      return false;
    }

    try {
      const user = auth.currentUser;
      if (!user) {
        await Swal.fire({
          icon: "warning",
          title: "Please log in!",
          text: "You must be logged in to complete your purchase.",
          confirmButtonColor: "#16a34a",
        });
        return false;
      }

      // ✅ Save initial order
      const orderData = {
        userId: user.uid,
        items: cart.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          image: item.image,
          quantity: item.quantity ?? 1,
        })),
        total: getTotal(),
        orderStatus: "Pending",
        createdAt: serverTimestamp(),
      };

      const docRef = await addDoc(collection(db, "orders"), orderData);

      // ✅ Success popup
      await Swal.fire({
        title: "🎉 Order Confirmed!",
        html: `
          <p class="text-lg">Your delicious food is on the way! 💥</p>
          <p class="text-sm text-gray-600 mt-2">Order ID: <b>${docRef.id}</b></p>
        `,
        icon: "success",
        showConfirmButton: false,
        timer: 2200,
        background: "#f0fdf4",
        color: "#14532d",
        backdrop: `
          rgba(0,0,0,0.4)
          url("/images/confetti.gif")
          center top
          no-repeat
        `,
      });

      // ✅ Simulate automatic status progression
      const orderRef = doc(db, "orders", docRef.id);
      const statusSteps = ["Preparing", "Out for Delivery", "Delivered"];

      statusSteps.forEach((status, index) => {
        setTimeout(async () => {
          try {
            await updateDoc(orderRef, { orderStatus: status });
            console.log(`✅ Order updated to: ${status}`);

            // 🛎️ Optional: Toast alert for each update
            Swal.fire({
              toast: true,
              position: "bottom-end",
              icon: "info",
              title: `Order status updated: ${status}`,
              showConfirmButton: false,
              timer: 1800,
            });
          } catch (err) {
            console.error("Error updating order:", err);
          }
        }, (index + 1) * 5000); // every 5 seconds (adjust timing)
      });

      setCart([]);
      return true;
    } catch (error) {
      console.error("❌ Error saving order:", error);
      await Swal.fire({
        icon: "error",
        title: "Oops!",
        text: "Failed to process your order. Try again later.",
        confirmButtonColor: "#dc2626",
      });
      return false;
    }
  };

  // ✅ Provide context
  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart, getTotal, buyItems }}
    >
      {children}
    </CartContext.Provider>
  );
};

// ✅ Hook for using CartContext
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
};
