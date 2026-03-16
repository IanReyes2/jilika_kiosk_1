"use client";

import { useState, useEffect } from "react";
import { MenuItem, Order } from "@/lib/types";

type Tab = "menu" | "orders" | "reports";

interface DailyReport {
  date: string;
  totalSales: number;
  orderCount: number;
  itemsSold: Array<{
    name: string;
    quantity: number;
    revenue: number;
  }>;
}

export default function Admin() {
  const [tab, setTab] = useState<Tab>("menu");
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [report, setReport] = useState<DailyReport | null>(null);

  const fetchMenu = async () => {
    const response = await fetch("/api/admin/menu");
    if (response.ok) {
      setMenuItems(await response.json());
    }
  };

  const fetchOrders = async () => {
    const response = await fetch("/api/orders");
    if (response.ok) {
      setOrders(await response.json());
    }
  };

  const fetchReport = async () => {
    const response = await fetch("/api/admin/reports/daily");
    if (response.ok) {
      setReport(await response.json());
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (tab === "menu") fetchMenu();
    else if (tab === "orders") fetchOrders();
    else if (tab === "reports") fetchReport();
  }, [tab]);

  const addMenuItem = async () => {
    const name = prompt("Name:");
    const category = prompt("Category:");
    const price = parseFloat(prompt("Price:") || "0");
    if (name && category && price) {
      await fetch("/api/admin/menu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, category, price }),
      });
      fetchMenu();
    }
  };

  const deleteMenuItem = async (id: number) => {
    if (confirm("Delete this item?")) {
      await fetch("/api/admin/menu", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      fetchMenu();
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Admin Panel</h1>
        </header>

        <nav className="flex justify-center space-x-4 mb-8">
          <button
            onClick={() => setTab("menu")}
            className={`px-4 py-2 rounded ${tab === "menu" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
          >
            Menu Management
          </button>
          <button
            onClick={() => setTab("orders")}
            className={`px-4 py-2 rounded ${tab === "orders" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
          >
            Orders
          </button>
          <button
            onClick={() => setTab("reports")}
            className={`px-4 py-2 rounded ${tab === "reports" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
          >
            Daily Report
          </button>
        </nav>

        <main>
          {tab === "menu" && (
            <div>
              <button
                onClick={addMenuItem}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded mb-4"
              >
                Add Menu Item
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {menuItems.map((item) => (
                  <div key={item.id} className="bg-white p-4 rounded shadow">
                    <h3 className="font-bold">{item.name}</h3>
                    <p>
                      {item.category} - ${item.price}
                    </p>
                    <button
                      onClick={() => deleteMenuItem(item.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded mt-2"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "orders" && (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="bg-white p-4 rounded shadow">
                  <h3 className="font-bold">
                    Order #{order.id} - ${order.total} ({order.paymentMethod})
                  </h3>
                  <p>Status: {order.status}</p>
                  <div>
                    {order.items.map((item) => (
                      <p key={item.id}>
                        {item.menuItem.name} x{item.quantity}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "reports" && report && (
            <div className="bg-white p-4 rounded shadow">
              <h3 className="font-bold">Daily Report - {report.date}</h3>
              <p>Total Sales: ${report.totalSales.toFixed(2)}</p>
              <p>Order Count: {report.orderCount}</p>
              <h4 className="font-semibold mt-4">Items Sold:</h4>
              {report.itemsSold.map((item) => (
                <p key={item.name}>
                  {item.name}: {item.quantity} (${item.revenue.toFixed(2)})
                </p>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
