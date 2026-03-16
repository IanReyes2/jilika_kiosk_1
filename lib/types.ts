export interface MenuItem {
  id: number;
  name: string;
  nameFr?: string;
  category: string;
  price: number;
  description?: string;
  descriptionFr?: string;
  available: boolean;
  stock: number;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  customizations?: string;
}

export interface Order {
  id: number;
  total: number;
  paymentMethod: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
}

export interface OrderItem {
  id: number;
  orderId: number;
  menuItemId: number;
  quantity: number;
  customizations?: string;
  menuItem: MenuItem;
}
