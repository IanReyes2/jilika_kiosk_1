"use client";

import { useEffect, useState } from "react";
import { Order } from "@/lib/types";

export default function Kitchen() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const response = await fetch("/api/orders");
      if (response.ok) {
        const data = await response.json();
        // Filter pending orders
        setOrders(data.filter((order: Order) => order.status === "pending"));
      }
    } catch (error) {
      console.error("Failed to fetch orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const markCompleted = async (orderId: number) => {
    // For now, just remove from display. In real app, update status via API
    setOrders(orders.filter((order) => order.id !== orderId));
  };

  if (loading) return <div className="text-center py-8">Loading orders...</div>;

  return (
    <div className="min-h-screen bg-red-50 p-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-red-800">Kitchen Display</h1>
          <p className="text-red-600">Orders to prepare</p>
        </header>

        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No pending orders</p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-red-500"
              >
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl font-bold">Order #{order.id}</h2>
                  <span className="text-lg font-semibold text-green-600">
                    ${order.total.toFixed(2)}
                  </span>
                </div>
                <div className="space-y-2">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <span className="font-medium">
                        {item.menuItem.name} x{item.quantity}
                      </span>
                      <span>
                        ${(item.menuItem.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleTimeString()}
                  </span>
                  <button
                    onClick={() => markCompleted(order.id)}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded font-medium"
                  >
                    Mark Completed
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
