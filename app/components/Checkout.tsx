"use client";

import { useState } from "react";
import { CartItem } from "@/lib/types";

interface CheckoutProps {
  cart: CartItem[];
  onConfirmOrder: (paymentMethod: string) => void;
  onBack: () => void;
}

export default function Checkout({
  cart,
  onConfirmOrder,
  onBack,
}: CheckoutProps) {
  const [paymentMethod, setPaymentMethod] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const total = cart.reduce(
    (sum, item) => sum + item.menuItem.price * item.quantity,
    0,
  );

  const handleSubmit = async () => {
    if (!paymentMethod) return;

    setLoading(true);
    try {
      await onConfirmOrder(paymentMethod);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Checkout</h2>

      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="font-semibold mb-2">Order Summary</h3>
        {cart.map((item, index) => (
          <div key={index} className="flex justify-between text-sm">
            <span>
              {item.menuItem.name} x{item.quantity}
            </span>
            <span>${(item.menuItem.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <div className="border-t mt-2 pt-2 font-bold">
          <div className="flex justify-between">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="font-semibold mb-2">Payment Method</h3>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="radio"
              name="payment"
              value="cash"
              checked={paymentMethod === "cash"}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="mr-2"
            />
            Cash
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="payment"
              value="card"
              checked={paymentMethod === "card"}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="mr-2"
            />
            Card
          </label>
        </div>
      </div>

      <div className="flex space-x-4">
        <button
          onClick={onBack}
          className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-3 rounded-lg font-medium"
        >
          Back to Cart
        </button>
        <button
          onClick={handleSubmit}
          disabled={!paymentMethod || loading}
          className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-medium disabled:opacity-50"
        >
          {loading ? "Processing..." : "Confirm Order"}
        </button>
      </div>
    </div>
  );
}
