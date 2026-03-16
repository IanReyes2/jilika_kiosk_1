"use client";

import { CartItem } from "@/lib/types";

interface CartProps {
  cart: CartItem[];
  onUpdateQuantity: (index: number, quantity: number) => void;
  onRemoveItem: (index: number) => void;
  onCheckout: () => void;
}

export default function Cart({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartProps) {
  const total = cart.reduce(
    (sum, item) => sum + item.menuItem.price * item.quantity,
    0,
  );

  if (cart.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Your Cart</h2>
      {cart.map((item, index) => (
        <div
          key={index}
          className="flex items-center justify-between bg-white p-4 rounded-lg shadow"
        >
          <div>
            <h3 className="font-semibold">{item.menuItem.name}</h3>
            <p className="text-gray-600">
              ${item.menuItem.price.toFixed(2)} each
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onUpdateQuantity(index, item.quantity - 1)}
              className="bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded"
              disabled={item.quantity <= 1}
            >
              -
            </button>
            <span className="w-8 text-center">{item.quantity}</span>
            <button
              onClick={() => onUpdateQuantity(index, item.quantity + 1)}
              className="bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded"
            >
              +
            </button>
            <button
              onClick={() => onRemoveItem(index)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded ml-4"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
      <div className="text-right">
        <p className="text-xl font-bold">Total: ${total.toFixed(2)}</p>
        <button
          onClick={onCheckout}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium mt-4"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
