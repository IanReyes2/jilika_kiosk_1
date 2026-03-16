"use client";

import { useState } from "react";
import { MenuItem, CartItem } from "@/lib/types";
import Menu from "./components/Menu";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import OrderConfirmation from "./components/OrderConfirmation";

type View = "menu" | "cart" | "checkout" | "confirmation";

export default function Home() {
  const [view, setView] = useState<View>("menu");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [lastOrder, setLastOrder] = useState<{
    id: number;
    total: number;
  } | null>(null);

  const addToCart = (item: MenuItem) => {
    const existing = cart.find((c) => c.menuItem.id === item.id);
    if (existing) {
      setCart(
        cart.map((c) =>
          c.menuItem.id === item.id ? { ...c, quantity: c.quantity + 1 } : c,
        ),
      );
    } else {
      setCart([...cart, { menuItem: item, quantity: 1 }]);
    }
  };

  const updateQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(index);
      return;
    }
    setCart(
      cart.map((item, i) => (i === index ? { ...item, quantity } : item)),
    );
  };

  const removeItem = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const confirmOrder = async (paymentMethod: string) => {
    const items = cart.map((item) => ({
      menuItemId: item.menuItem.id,
      quantity: item.quantity,
      customizations: item.customizations,
    }));

    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items, paymentMethod }),
    });

    if (response.ok) {
      const order = await response.json();
      setLastOrder({ id: order.id, total: order.total });
      setCart([]);
      setView("confirmation");
    } else {
      alert("Failed to place order");
    }
  };

  const newOrder = () => {
    setView("menu");
    setLastOrder(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Jilika Corner</h1>
          <p className="text-gray-600">Fresh fries, hot and crispy!</p>
        </header>

        <nav className="flex justify-center space-x-4 mb-8">
          <button
            onClick={() => setView("menu")}
            className={`px-4 py-2 rounded ${view === "menu" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
          >
            Menu
          </button>
          <button
            onClick={() => setView("cart")}
            className={`px-4 py-2 rounded ${view === "cart" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
          >
            Cart ({cart.length})
          </button>
        </nav>

        <main>
          {view === "menu" && <Menu onAddToCart={addToCart} />}
          {view === "cart" && (
            <Cart
              cart={cart}
              onUpdateQuantity={updateQuantity}
              onRemoveItem={removeItem}
              onCheckout={() => setView("checkout")}
            />
          )}
          {view === "checkout" && (
            <Checkout
              cart={cart}
              onConfirmOrder={confirmOrder}
              onBack={() => setView("cart")}
            />
          )}
          {view === "confirmation" && lastOrder && (
            <OrderConfirmation
              orderId={lastOrder.id}
              total={lastOrder.total}
              onNewOrder={newOrder}
            />
          )}
        </main>
      </div>
    </div>
  );
}
