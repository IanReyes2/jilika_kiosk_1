"use client";

import { MenuItem as MenuItemType } from "@/lib/types";
import { Button } from "./ui/button";

interface MenuItemProps {
  item: MenuItemType;
  onAddToCart: (item: MenuItemType) => void;
}

export default function MenuItem({ item, onAddToCart }: MenuItemProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border">
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.name}</h3>
      {item.description && (
        <p className="text-gray-600 text-sm mb-3">{item.description}</p>
      )}
      <div className="flex justify-between items-center">
        <span className="text-2xl font-bold text-green-600">
          ${item.price.toFixed(2)}
        </span>
        <Button
          onClick={() => onAddToCart(item)}
          size="kiosk"
          disabled={!item.available || (item.stock !== -1 && item.stock <= 0)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold"
        >
          Add to Cart
        </Button>
      </div>
      {item.stock !== -1 && item.stock <= 5 && item.stock > 0 && (
        <p className="text-orange-600 text-sm mt-2">Only {item.stock} left!</p>
      )}
      {item.stock !== -1 && item.stock <= 0 && (
        <p className="text-red-600 text-sm mt-2">Out of stock</p>
      )}
    </div>
  );
}
