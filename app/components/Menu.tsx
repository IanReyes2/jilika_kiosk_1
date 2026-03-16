"use client";

import { useEffect, useState } from "react";
import { MenuItem as MenuItemType } from "@/lib/types";
import MenuItem from "./MenuItem";

interface MenuProps {
  onAddToCart: (item: MenuItemType) => void;
}

export default function Menu({ onAddToCart }: MenuProps) {
  const [menuItems, setMenuItems] = useState<MenuItemType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/menu")
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
        } else {
          setMenuItems(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load menu");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center py-8">Loading menu...</div>;
  if (error)
    return <div className="text-center py-8 text-red-600">{error}</div>;

  const categories = [...new Set(menuItems.map((item) => item.category))];

  return (
    <div className="space-y-8">
      {categories.map((category) => (
        <div key={category}>
          <h2 className="text-2xl font-bold text-gray-800 mb-4 capitalize">
            {category}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {menuItems
              .filter((item) => item.category === category)
              .map((item) => (
                <MenuItem key={item.id} item={item} onAddToCart={onAddToCart} />
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
