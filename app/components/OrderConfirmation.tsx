"use client";

interface OrderConfirmationProps {
  orderId: number;
  total: number;
  onNewOrder: () => void;
}

export default function OrderConfirmation({
  orderId,
  total,
  onNewOrder,
}: OrderConfirmationProps) {
  return (
    <div className="text-center space-y-6">
      <div className="text-green-500">
        <svg
          className="w-16 h-16 mx-auto"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clipRule="evenodd"
          />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-gray-800">Order Confirmed!</h2>
      <p className="text-gray-600">
        Your order #{orderId} has been placed successfully.
      </p>
      <p className="text-lg font-semibold">Total: ${total.toFixed(2)}</p>
      <p className="text-gray-500">
        Please wait for your order to be prepared.
      </p>
      <button
        onClick={onNewOrder}
        className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium"
      >
        Place Another Order
      </button>
    </div>
  );
}
