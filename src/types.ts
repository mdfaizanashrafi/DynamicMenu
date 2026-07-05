/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  image: string;
  isPopular: boolean;
  isChefPick: boolean;
  tags: string[];
  dietary: ('Vegan' | 'Gluten-Free' | 'Vegetarian' | 'Halal' | 'Nut-Free')[];
  allergens: string[];
  nutritionalInfo?: {
    calories: number;
    protein: string;
    carbs: string;
    fat: string;
  };
  preparationTime: string; // e.g. "10-15 mins"
  outOfStock: boolean;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  sortOrder: number;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  active: boolean;
}

export interface OrderItem {
  id: string;
  product: Product;
  quantity: number;
  notes?: string;
  customizations?: string[];
}

export type OrderType = 'dine-in' | 'pickup' | 'delivery';

export interface Order {
  id: string;
  tableNumber?: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'kitchen' | 'ready' | 'completed';
  date: string;
  type: OrderType;
  customerName: string;
  customerPhone?: string;
  customerAddress?: string;
}

export interface Reservation {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  notes?: string;
}

export interface CustomDesign {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  surfaceColor: string;
  fontDisplay: string;
  fontMenu: string;
  cardStyle: 'minimal' | 'bordered' | 'elevated';
  layoutType: 'grid' | 'list';
  showImages: boolean;
}

export interface QRConfig {
  id: string;
  tableNumber?: string;
  branchId: string;
  scanCount: number;
  lastScanned?: string;
  color: string;
  logoCentered: boolean;
}

export interface PlanFeature {
  text: string;
  included: boolean;
}

export interface SaaSPlan {
  id: 'free' | 'starter' | 'pro' | 'enterprise';
  name: string;
  price: string;
  period: string;
  description: string;
  features: PlanFeature[];
  badgeColor: string;
}
