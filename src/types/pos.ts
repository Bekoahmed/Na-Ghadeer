export interface Product {
  id: string;
  name: string;
  price: number;
  category: CategoryType;
  image?: string;
  barcode?: string;
  stock?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: CategoryType;
  name: string;
  icon: string;
  color: string;
}

export type CategoryType = 'beverages' | 'snacks' | 'dairy' | 'bakery' | 'fruits';

export interface User {
  id: string;
  username: string;
  name: string;
  role: 'admin' | 'cashier' | 'manager';
  email?: string;
}

export interface Sale {
  id: string;
  items: CartItem[];
  total: number;
  tax: number;
  grandTotal: number;
  paymentMethod: 'cash' | 'card';
  cashierId: string;
  timestamp: Date;
}

export interface ReportData {
  date: string;
  sales: number;
  transactions: number;
}
