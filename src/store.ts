/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { Category, Product, Order, Reservation, CustomDesign } from './types';

interface MenuState {
  categories: Category[];
  products: Product[];
  orders: Order[];
  reservations: Reservation[];
  design: CustomDesign;
  activeView: 'dashboard' | 'menu-builder' | 'qr-code' | 'orders' | 'reservations' | 'design-system' | 'billing' | 'blueprint';
  
  // Actions
  setActiveView: (view: MenuState['activeView']) => void;
  addCategory: (category: Category) => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  
  submitOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  addReservation: (res: Reservation) => void;
  updateReservationStatus: (id: string, status: Reservation['status']) => void;
  updateDesign: (design: Partial<CustomDesign>) => void;
}

const DEFAULT_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Starters', sortOrder: 1 },
  { id: 'cat-2', name: 'Signature Mains', sortOrder: 2 },
  { id: 'cat-3', name: 'Desserts', sortOrder: 3 },
  { id: 'cat-4', name: 'Wines & Cocktails', sortOrder: 4 }
];

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    categoryId: 'cat-1',
    name: 'Truffle Arancini',
    description: 'Crispy risotto spheres with white truffle oil, oozing mozzarella core, wild mushroom emulsion.',
    price: 14.00,
    image: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=400',
    isPopular: true,
    isChefPick: false,
    tags: ['Risotto', 'Truffle', 'Appetizer'],
    dietary: ['Vegetarian'],
    allergens: ['Dairy', 'Gluten'],
    preparationTime: '8-10 mins',
    outOfStock: false,
    nutritionalInfo: { calories: 380, protein: '8g', carbs: '42g', fat: '18g' }
  },
  {
    id: 'prod-2',
    categoryId: 'cat-2',
    name: 'Dry-Aged Wagyu Burger',
    description: '28-day dry-aged wagyu, toasted brioche, caramelized shallot jam, triple-cream brie, truffle aioli.',
    price: 24.50,
    discountPrice: 22.00,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400',
    isPopular: true,
    isChefPick: true,
    tags: ['Wagyu', 'Burger', 'Signature'],
    dietary: ['Halal'],
    allergens: ['Dairy', 'Gluten'],
    preparationTime: '12-15 mins',
    outOfStock: false,
    nutritionalInfo: { calories: 820, protein: '45g', carbs: '55g', fat: '38g' }
  },
  {
    id: 'prod-3',
    categoryId: 'cat-2',
    name: 'Pan-Roasted Seabass',
    description: 'Line-caught wild seabass, heirloom tomato concassé, saffron-fennel reduction, sea asparagus.',
    price: 32.00,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=400',
    isPopular: false,
    isChefPick: true,
    tags: ['Seabass', 'Seafood', 'Fine Dining'],
    dietary: ['Gluten-Free'],
    allergens: ['Fish'],
    preparationTime: '15-18 mins',
    outOfStock: false,
    nutritionalInfo: { calories: 420, protein: '34g', carbs: '12g', fat: '22g' }
  },
  {
    id: 'prod-4',
    categoryId: 'cat-3',
    name: 'Pistachio Soufflé',
    description: 'Sicilian Bronte pistachio lava soufflé, server with single-origin Madagascar vanilla bean gelato.',
    price: 12.00,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=400',
    isPopular: false,
    isChefPick: false,
    tags: ['Pistachio', 'Souffle', 'Hot Dessert'],
    dietary: ['Vegetarian', 'Nut-Free'],
    allergens: ['Dairy', 'Gluten', 'Nuts'],
    preparationTime: '15 mins',
    outOfStock: false,
    nutritionalInfo: { calories: 490, protein: '9g', carbs: '58g', fat: '24g' }
  },
  {
    id: 'prod-5',
    categoryId: 'cat-4',
    name: 'The Malachite Sour',
    description: 'Artisanal cucumber-infused gin, fresh basil reduction, lime splash, organic egg white foam.',
    price: 16.00,
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=400',
    isPopular: true,
    isChefPick: false,
    tags: ['Gin', 'Cocktail', 'Herbaceous'],
    dietary: ['Vegan', 'Gluten-Free'],
    allergens: [],
    preparationTime: '3-5 mins',
    outOfStock: false,
    nutritionalInfo: { calories: 150, protein: '0g', carbs: '14g', fat: '0g' }
  }
];

const DEFAULT_ORDERS: Order[] = [
  {
    id: 'DM-1092',
    tableNumber: 'Table 12',
    items: [
      {
        id: 'oi-1',
        product: DEFAULT_PRODUCTS[0],
        quantity: 2,
        customizations: ['Size: Regular']
      },
      {
        id: 'oi-2',
        product: DEFAULT_PRODUCTS[1],
        quantity: 1,
        customizations: ['Size: Large', 'Extra: Double Patty / Protein']
      }
    ],
    total: 58.50,
    status: 'kitchen',
    date: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    type: 'dine-in',
    customerName: 'Marcus Aurelius'
  },
  {
    id: 'DM-2041',
    tableNumber: 'Table 4',
    items: [
      {
        id: 'oi-3',
        product: DEFAULT_PRODUCTS[2],
        quantity: 1,
        customizations: ['Size: Regular']
      },
      {
        id: 'oi-4',
        product: DEFAULT_PRODUCTS[4],
        quantity: 2,
        customizations: ['Size: Regular']
      }
    ],
    total: 64.00,
    status: 'pending',
    date: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    type: 'dine-in',
    customerName: 'Lucas Miller'
  }
];

const DEFAULT_RESERVATIONS: Reservation[] = [
  {
    id: 'RES-8839',
    customerName: 'Sophia Loren',
    email: 'sophia@classic.it',
    phone: '+1 (555) 304-2041',
    guests: 4,
    date: '2026-07-05',
    time: '20:00',
    status: 'confirmed',
    notes: 'Requires booth seating, celebration dinner.'
  },
  {
    id: 'RES-4039',
    customerName: 'Julian Casablancas',
    email: 'julian@strokes.com',
    phone: '+1 (555) 902-1200',
    guests: 2,
    date: '2026-07-05',
    time: '19:30',
    status: 'pending',
    notes: 'Gluten-Free allergy concerns.'
  }
];

export const useMenuStore = create<MenuState>((set) => ({
  categories: DEFAULT_CATEGORIES,
  products: DEFAULT_PRODUCTS,
  orders: DEFAULT_ORDERS,
  reservations: DEFAULT_RESERVATIONS,
  design: {
    primaryColor: "#f59e0b", // Amber-500
    secondaryColor: "#0f172a", // Slate-900
    backgroundColor: "#f1f5f9", // Slate-100
    surfaceColor: "#ffffff", // White
    fontDisplay: "Space Grotesk",
    fontMenu: "Inter",
    cardStyle: "elevated",
    layoutType: "grid",
    showImages: true,
  },
  activeView: 'dashboard',

  setActiveView: (view) => set({ activeView: view }),
  
  addCategory: (cat) => set((state) => ({ categories: [...state.categories, cat] })),
  updateCategory: (id, updates) => set((state) => ({
    categories: state.categories.map((c) => c.id === id ? { ...c, ...updates } : c)
  })),
  deleteCategory: (id) => set((state) => ({
    categories: state.categories.filter((c) => c.id !== id),
    products: state.products.filter((p) => p.categoryId !== id)
  })),
  
  addProduct: (prod) => set((state) => ({ products: [...state.products, prod] })),
  updateProduct: (id, updates) => set((state) => ({
    products: state.products.map((p) => p.id === id ? { ...p, ...updates } : p)
  })),
  deleteProduct: (id) => set((state) => ({
    products: state.products.filter((p) => p.id !== id)
  })),
  
  submitOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
  updateOrderStatus: (id, status) => set((state) => ({
    orders: state.orders.map((o) => o.id === id ? { ...o, status } : o)
  })),
  
  addReservation: (res) => set((state) => ({ reservations: [res, ...state.reservations] })),
  updateReservationStatus: (id, status) => set((state) => ({
    reservations: state.reservations.map((r) => r.id === id ? { ...r, status } : r)
  })),
  
  updateDesign: (updates) => set((state) => ({ design: { ...state.design, ...updates } })),
}));
