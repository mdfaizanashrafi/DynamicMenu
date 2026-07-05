/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, ShoppingCart, Users, QrCode, Grid, Star, Plus, 
  Trash2, Edit, Save, Check, X, Shield, ShieldCheck, CreditCard, Sparkles, 
  Download, Eye, RefreshCw, Layers, Palette, Layout, Calendar, AlertCircle, Play
} from 'lucide-react';
import { useMenuStore } from '../store';
import { Product, Category, Order, Reservation, CustomDesign } from '../types';
import Logo from './Logo';

export default function DashboardView() {
  const {
    categories, products, orders, reservations, design, activeView,
    setActiveView, addCategory, updateCategory, deleteCategory,
    addProduct, updateProduct, deleteProduct, updateOrderStatus,
    updateReservationStatus, updateDesign
  } = useMenuStore();

  // Selected state for editing
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [catFormName, setCatFormName] = useState('');
  const [newCatName, setNewCatName] = useState('');

  // Product modal / creation form states
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [prodFormName, setProdFormName] = useState('');
  const [prodFormPrice, setProdFormPrice] = useState(10);
  const [prodFormDesc, setProdFormDesc] = useState('');
  const [prodFormImage, setProdFormImage] = useState('');
  const [prodFormCategory, setProdFormCategory] = useState('');
  const [prodFormDietary, setProdFormDietary] = useState<string[]>([]);
  const [prodFormAllergens, setProdFormAllergens] = useState<string[]>([]);
  const [prodFormPrepTime, setProdFormPrepTime] = useState('10 mins');
  const [prodFormIsPopular, setProdFormIsPopular] = useState(false);
  const [prodFormIsChefPick, setProdFormIsChefPick] = useState(false);

  // AI Generator local state
  const [aiLoading, setAiLoading] = useState(false);
  const [aiIngredients, setAiIngredients] = useState('');
  const [aiTone, setAiTone] = useState('Elegant');

  // QR Customizer state
  const [qrTableNum, setQrTableNum] = useState('4');
  const [qrColor, setQrColor] = useState('#107F7B');
  const [qrLogo, setQrLogo] = useState(true);
  const [qrDownloading, setQrDownloading] = useState(false);

  // Billing credit card simulation states
  const [billingPlan, setBillingPlan] = useState<'free' | 'starter' | 'pro' | 'enterprise'>('pro');
  const [billingCoupon, setBillingCoupon] = useState('');
  const [billingCouponApplied, setBillingCouponApplied] = useState(false);
  const [billingCardNum, setBillingCardNum] = useState('');
  const [billingSuccess, setBillingSuccess] = useState(false);

  // General dashboard statistics calculations
  const stats = useMemo(() => {
    const totalRev = orders
      .filter(o => o.status === 'completed' || o.status === 'ready')
      .reduce((sum, o) => sum + o.total, 0);

    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const activeReservations = reservations.filter(r => r.status === 'confirmed').length;
    const totalScans = 1420; // Simulated static scan rate

    return {
      revenue: totalRev + 1240.50, // base baseline
      scans: totalScans,
      conversionRate: '34.8%',
      activeTables: pendingOrders + 3
    };
  }, [orders, reservations]);

  // Handle Category Actions
  const handleCreateCategory = () => {
    if (!newCatName.trim()) return;
    const newCat: Category = {
      id: `cat-${Math.random().toString(36).substring(2, 9)}`,
      name: newCatName,
      sortOrder: categories.length + 1
    };
    addCategory(newCat);
    setNewCatName('');
  };

  const handleSaveCategoryEdit = (id: string) => {
    if (!catFormName.trim()) return;
    updateCategory(id, { name: catFormName });
    setEditingCatId(null);
  };

  // Handle Product Save (Create or Update)
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodFormName.trim()) return;

    const productData: Partial<Product> = {
      name: prodFormName,
      price: Number(prodFormPrice),
      description: prodFormDesc,
      image: prodFormImage || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400',
      categoryId: prodFormCategory || categories[0]?.id || '',
      dietary: prodFormDietary as any[],
      allergens: prodFormAllergens,
      preparationTime: prodFormPrepTime,
      isPopular: prodFormIsPopular,
      isChefPick: prodFormIsChefPick
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
    } else {
      const newProduct: Product = {
        id: `prod-${Math.random().toString(36).substring(2, 9)}`,
        categoryId: prodFormCategory || categories[0]?.id || '',
        name: prodFormName,
        description: prodFormDesc,
        price: Number(prodFormPrice),
        image: prodFormImage || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400',
        isPopular: prodFormIsPopular,
        isChefPick: prodFormIsChefPick,
        tags: ['Gourmet', 'Special'],
        dietary: prodFormDietary as any[],
        allergens: prodFormAllergens,
        preparationTime: prodFormPrepTime,
        outOfStock: false
      };
      addProduct(newProduct);
    }

    // Reset Form
    setShowProductModal(false);
    setEditingProduct(null);
    clearProductForm();
  };

  const clearProductForm = () => {
    setProdFormName('');
    setProdFormPrice(10);
    setProdFormDesc('');
    setProdFormImage('');
    setProdFormCategory('');
    setProdFormDietary([]);
    setProdFormAllergens([]);
    setProdFormPrepTime('10 mins');
    setProdFormIsPopular(false);
    setProdFormIsChefPick(false);
    setAiIngredients('');
  };

  const handleEditProductClick = (prod: Product) => {
    setEditingProduct(prod);
    setProdFormName(prod.name);
    setProdFormPrice(prod.price);
    setProdFormDesc(prod.description);
    setProdFormImage(prod.image);
    setProdFormCategory(prod.categoryId);
    setProdFormDietary(prod.dietary);
    setProdFormAllergens(prod.allergens);
    setProdFormPrepTime(prod.preparationTime);
    setProdFormIsPopular(prod.isPopular);
    setProdFormIsChefPick(prod.isChefPick);
    setShowProductModal(true);
  };

  // Simulated high-fidelity AI description and label generator
  const triggerAiGenerator = () => {
    if (!prodFormName.trim()) {
      alert("Please enter a dish name first so the AI can craft a custom recipe description!");
      return;
    }
    setAiLoading(true);

    setTimeout(() => {
      // High-quality mock prompt matching specific cuisines
      const dish = prodFormName.toLowerCase();
      let generatedDesc = `Delicately prepared ${prodFormName} combined with our secret chef-roasted spices, finished with artisanal organic reductions.`;
      let suggestedDiets: string[] = ['Vegetarian'];
      let suggestedAllergens: string[] = ['Dairy'];

      if (dish.includes('burger') || dish.includes('sandwich')) {
        generatedDesc = `Juicy premium flame-grilled patties nested on a cloud-like toasted brioche, slathered in our house truffle emulsion and sharp organic cheddar.`;
        suggestedDiets = ['Halal'];
        suggestedAllergens = ['Dairy', 'Gluten'];
      } else if (dish.includes('salad') || dish.includes('greens') || dish.includes('bowl')) {
        generatedDesc = `Crispy nutrient-dense green meadows hand-harvested this morning, lightly coated in a zesty heirloom cold-pressed vinaigrette.`;
        suggestedDiets = ['Vegan', 'Gluten-Free', 'Vegetarian'];
        suggestedAllergens = [];
      } else if (dish.includes('fish') || dish.includes('salmon') || dish.includes('seabass') || dish.includes('tuna')) {
        generatedDesc = `Seared pristine line-caught fish sitting on a warm buttered emulsion of saffron-kissed wild fennel, paired with a blistered organic grape tomato concassé.`;
        suggestedDiets = ['Gluten-Free'];
        suggestedAllergens = ['Fish'];
      } else if (dish.includes('cake') || dish.includes('souffle') || dish.includes('dessert') || dish.includes('chocolate')) {
        generatedDesc = `Decadent dessert crafted with rich organic single-origin chocolate lava, serving a warm melting core paired with single-estate Madagascar vanilla bean whip.`;
        suggestedDiets = ['Vegetarian'];
        suggestedAllergens = ['Dairy', 'Gluten'];
      }

      setProdFormDesc(generatedDesc);
      setProdFormDietary(suggestedDiets);
      setProdFormAllergens(suggestedAllergens);
      setAiLoading(false);
    }, 1200);
  };

  const handleDownloadQR = () => {
    setQrDownloading(true);
    setTimeout(() => {
      // Mock File download trigger
      const element = document.createElement("a");
      const file = new Blob([`DynamicMenu PDF Collateral table-${qrTableNum}`], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = `DynamicMenu_Table_${qrTableNum}_QR_Asset.txt`;
      document.body.appendChild(element);
      element.click();
      setQrDownloading(false);
    }, 1500);
  };

  const handleApplyBillingCoupon = () => {
    if (billingCoupon.toUpperCase() === 'VIP30') {
      setBillingCouponApplied(true);
    } else {
      alert("Invalid coupon code. Try 'VIP30' for 30% off Pro tier subscription!");
    }
  };

  const handleBillingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (billingCardNum.length < 12) {
      alert("Please enter a valid credit card number.");
      return;
    }
    setAiLoading(true);
    setTimeout(() => {
      setBillingSuccess(true);
      setAiLoading(false);
    }, 1800);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-100 select-none font-sans overflow-hidden" id="dashboard-root-panel">
      
      {/* Dynamic Sub-tab navigation */}
      <div className="flex shrink-0 bg-slate-50 border-b border-slate-200 p-2 overflow-x-auto gap-1 items-center" id="dashboard-top-tabs">
        <button 
          onClick={() => setActiveView('dashboard')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all ${activeView === 'dashboard' ? 'bg-slate-900 text-white shadow-sm border border-slate-950 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'}`}
          id="tab-btn-overview"
        >
          <TrendingUp className={`w-3.5 h-3.5 ${activeView === 'dashboard' ? 'text-amber-400' : 'text-slate-500'}`} /> Dashboard Home
        </button>
        <button 
          onClick={() => setActiveView('menu-builder')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all ${activeView === 'menu-builder' ? 'bg-slate-900 text-white shadow-sm border border-slate-950 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'}`}
          id="tab-btn-menu"
        >
          <Layers className={`w-3.5 h-3.5 ${activeView === 'menu-builder' ? 'text-amber-400' : 'text-slate-500'}`} /> Menu Builder
        </button>
        <button 
          onClick={() => setActiveView('qr-code')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all ${activeView === 'qr-code' ? 'bg-slate-900 text-white shadow-sm border border-slate-950 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'}`}
          id="tab-btn-qr"
        >
          <QrCode className={`w-3.5 h-3.5 ${activeView === 'qr-code' ? 'text-amber-400' : 'text-slate-500'}`} /> QR Codes
        </button>
        <button 
          onClick={() => setActiveView('orders')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all ${activeView === 'orders' ? 'bg-slate-900 text-white shadow-sm border border-slate-950 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'}`}
          id="tab-btn-orders"
        >
          <ShoppingCart className={`w-3.5 h-3.5 ${activeView === 'orders' ? 'text-amber-400' : 'text-slate-500'}`} /> Active Orders
          {orders.filter(o => o.status === 'pending').length > 0 && (
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
          )}
        </button>
        <button 
          onClick={() => setActiveView('reservations')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all ${activeView === 'reservations' ? 'bg-slate-900 text-white shadow-sm border border-slate-950 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'}`}
          id="tab-btn-res"
        >
          <Calendar className={`w-3.5 h-3.5 ${activeView === 'reservations' ? 'text-amber-400' : 'text-slate-500'}`} /> Bookings
        </button>
        <button 
          onClick={() => setActiveView('design-system')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all ${activeView === 'design-system' ? 'bg-slate-900 text-white shadow-sm border border-slate-950 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'}`}
          id="tab-btn-design"
        >
          <Palette className={`w-3.5 h-3.5 ${activeView === 'design-system' ? 'text-amber-400' : 'text-slate-500'}`} /> Theme Styling
        </button>
        <button 
          onClick={() => setActiveView('billing')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all ${activeView === 'billing' ? 'bg-slate-900 text-white shadow-sm border border-slate-950 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'}`}
          id="tab-btn-billing"
        >
          <CreditCard className={`w-3.5 h-3.5 ${activeView === 'billing' ? 'text-amber-400' : 'text-slate-500'}`} /> Billing plans
        </button>
      </div>

      {/* Primary Workspace Scroll area */}
      <div className="flex-1 overflow-y-auto p-6" id="dashboard-tab-content-container">

        {/* VIEW 1: HOME DASHBOARD OVERVIEW */}
        {activeView === 'dashboard' && (
          <div className="space-y-6" id="view-dashboard-home">
            {/* Page Header */}
            <div>
              <h2 className="text-xl font-bold font-display tracking-tight text-slate-900 flex items-center gap-1.5">
                <TrendingUp className="w-5 h-5 text-amber-500" /> Dashboard Intelligence
              </h2>
              <p className="text-xs text-slate-500">Review real-time table scans, revenue, checkouts, and customer activity summaries.</p>
            </div>

            {/* Quick Metrics grid */}
            <div className="grid grid-cols-4 gap-4" id="view-overview-metrics-grid">
              <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm hover:border-slate-300 transition-all" id="metric-revenue">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Today's Revenue</span>
                <span className="text-2xl font-bold text-amber-500 font-display font-tabular mt-1.5 block">${stats.revenue.toFixed(2)}</span>
                <span className="text-[10px] text-green-700 font-bold mt-1.5 block flex items-center gap-0.5">▲ +12.4% vs last week</span>
              </div>
              <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm hover:border-slate-300 transition-all" id="metric-scans">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Menu Scans (Views)</span>
                <span className="text-2xl font-bold text-slate-900 font-display font-tabular mt-1.5 block">{stats.scans}</span>
                <span className="text-[10px] text-green-700 font-bold mt-1.5 block flex items-center gap-0.5">▲ +4.2% conversions</span>
              </div>
              <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm hover:border-slate-300 transition-all" id="metric-conversion">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Tableside Checkout Rate</span>
                <span className="text-2xl font-bold text-slate-900 font-display mt-1.5 block">{stats.conversionRate}</span>
                <span className="text-[10px] text-slate-400 mt-1.5 block">Avg checkout: 4 mins</span>
              </div>
              <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm hover:border-slate-300 transition-all" id="metric-tables">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Active Table Tickets</span>
                <span className="text-2xl font-bold text-slate-900 font-display mt-1.5 block">{stats.activeTables}</span>
                <span className="text-[10px] text-red-600 font-bold mt-1.5 block flex items-center gap-0.5">● 2 Pending cooks</span>
              </div>
            </div>

            {/* Sub content: Incoming Orders Feed */}
            <div className="grid grid-cols-3 gap-6" id="view-overview-secondary">
              
              {/* Alert Feed: Live Orders */}
              <div className="col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col" id="view-overview-orders-box">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 mb-4" id="view-overview-orders-header">
                  <h3 className="text-sm font-bold font-display text-slate-900">Incoming Orders Queue</h3>
                  <button onClick={() => setActiveView('orders')} className="text-[11px] text-amber-600 hover:text-amber-700 font-bold flex items-center gap-0.5 transition-all">
                    View Full Feed →
                  </button>
                </div>
                <div className="divide-y divide-slate-100 space-y-3 flex-1 overflow-y-auto" id="view-overview-orders-list">
                  {orders.length === 0 ? (
                    <div className="text-center py-8 text-slate-400 text-xs">No active tables ordering right now.</div>
                  ) : (
                    orders.map(order => (
                      <div key={order.id} className="flex justify-between items-start pt-3 first:pt-0" id={`feed-order-${order.id}`}>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-900 font-tabular">{order.id}</span>
                            <span className="px-2 py-0.5 text-[9px] font-extrabold bg-amber-50 text-amber-700 border border-amber-200 rounded-full uppercase">
                              {order.tableNumber || order.type}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 font-sans mt-1">
                            {order.items.map(i => `${i.quantity}x ${i.product.name}`).join(', ')}
                          </p>
                          <span className="text-[10px] text-slate-400 block font-sans mt-0.5">Submitted by {order.customerName}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-bold text-slate-900 block font-tabular">${order.total.toFixed(2)}</span>
                          <div className="flex gap-1.5 mt-2">
                            {order.status === 'pending' && (
                              <button 
                                onClick={() => updateOrderStatus(order.id, 'kitchen')}
                                className="px-2.5 py-1 bg-slate-900 text-white hover:bg-slate-800 text-[10px] font-bold rounded-lg transition-all shadow-sm"
                              >
                                Accept Cook
                              </button>
                            )}
                            {order.status === 'kitchen' && (
                              <button 
                                onClick={() => updateOrderStatus(order.id, 'ready')}
                                className="px-2.5 py-1 bg-amber-500 text-white hover:bg-amber-600 text-[10px] font-bold rounded-lg transition-all shadow-sm"
                              >
                                Ready to Serve
                              </button>
                            )}
                            {order.status === 'ready' && (
                              <button 
                                onClick={() => updateOrderStatus(order.id, 'completed')}
                                className="px-2.5 py-1 bg-green-600 text-white hover:bg-green-700 text-[10px] font-bold rounded-lg transition-all shadow-sm"
                              >
                                Complete
                              </button>
                            )}
                            <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded border ${
                              order.status === 'completed' ? 'bg-green-55 bg-green-50 text-green-700 border-green-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Scan Analytics Breakdown */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col" id="view-overview-scans-breakdown">
                <h3 className="text-sm font-bold font-display text-slate-900 border-b border-slate-100 pb-3.5 mb-4">Traffic Sources</h3>
                <div className="flex-1 space-y-3.5" id="view-overview-traffic-stats">
                  <div>
                    <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                      <span>Table QR Codes</span>
                      <span className="font-bold">68% (965 scans)</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: '68%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                      <span>Social/Instagram Map Links</span>
                      <span className="font-bold">20% (284 scans)</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-slate-900 h-full rounded-full" style={{ width: '20%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                      <span>Direct Subdomain hits</span>
                      <span className="font-bold">12% (171 scans)</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-slate-400 h-full rounded-full" style={{ width: '12%' }}></div>
                    </div>
                  </div>

                  <div className="bg-amber-50/50 rounded-2xl p-4 border border-amber-100 mt-4 text-[11px] text-slate-700 leading-normal">
                    💡 <strong>Peak Activity Scan Alert:</strong> Table 4 and Table 12 scans peaked at 19:30 - 20:15 yesterday, aligning perfectly with standard fine dining peak hours.
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* VIEW 2: MENU BUILDER */}
        {activeView === 'menu-builder' && (
          <div className="space-y-6" id="view-menu-builder">
            {/* Header layout */}
            <div className="flex justify-between items-center" id="menu-builder-header">
              <div>
                <h2 className="text-xl font-bold font-display tracking-tight text-slate-900 flex items-center gap-1.5">
                  <Layers className="w-5 h-5 text-amber-500" /> Menu Architecture
                </h2>
                <p className="text-xs text-slate-500">Customize categories, dishes, dynamic pricing, and leverage Gemini AI generator.</p>
              </div>
              <button 
                onClick={() => { setEditingProduct(null); clearProductForm(); setShowProductModal(true); }}
                className="bg-slate-900 hover:bg-slate-850 text-white text-xs font-bold px-4 py-2.5 rounded-2xl transition-all shadow-sm flex items-center gap-1.5 border border-slate-950"
                id="menu-btn-add-product"
              >
                <Plus className="w-4 h-4 text-amber-400" /> Add Product Dish
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6" id="menu-builder-workspace">
              {/* Left Column: Categories management */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4" id="menu-builder-categories-box">
                <h3 className="text-sm font-bold font-display text-slate-900 border-b border-slate-100 pb-2 flex justify-between items-center">
                  <span>Categories Tree</span>
                  <span className="text-[10px] font-mono font-bold text-slate-400">{categories.length} Categories</span>
                </h3>

                {/* Inline form to create new Category */}
                <div className="flex gap-2" id="new-category-form">
                  <input 
                    type="text" 
                    placeholder="New category name..."
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                    className="flex-1 bg-slate-50 text-xs border border-slate-200 px-3 py-2 rounded-xl focus:outline-none focus:border-slate-400"
                    id="new-category-input"
                  />
                  <button 
                    onClick={handleCreateCategory}
                    className="bg-slate-900 text-white text-xs font-bold px-3 py-2 rounded-xl hover:bg-slate-800 transition-all shrink-0"
                    id="new-category-submit"
                  >
                    Add
                  </button>
                </div>

                {/* Category tree listing */}
                <div className="space-y-2 max-h-[400px] overflow-y-auto" id="categories-tree-list">
                  {categories.map(cat => (
                    <div 
                      key={cat.id} 
                      className="p-3 bg-slate-50 hover:bg-slate-100 rounded-2xl border border-slate-200 flex items-center justify-between transition-all"
                      id={`tree-category-${cat.id}`}
                    >
                      {editingCatId === cat.id ? (
                        <div className="flex items-center gap-2 flex-1 mr-2" id={`tree-edit-cat-${cat.id}`}>
                          <input 
                            type="text" 
                            value={catFormName}
                            onChange={(e) => setCatFormName(e.target.value)}
                            className="bg-white text-xs border border-slate-200 px-2 py-1 rounded flex-1"
                          />
                          <button onClick={() => handleSaveCategoryEdit(cat.id)} className="p-1 bg-green-100 text-green-700 rounded hover:bg-green-200">
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => setEditingCatId(null)} className="p-1 bg-red-100 text-red-700 rounded hover:bg-red-200">
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <>
                          <div className="min-w-0 flex-1">
                            <span className="text-xs font-bold text-slate-900 block truncate">{cat.name}</span>
                            <span className="text-[10px] text-slate-400 font-sans mt-0.5 block">
                              {products.filter(p => p.categoryId === cat.id).length} Products
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0" id={`tree-cat-actions-${cat.id}`}>
                            <button 
                              onClick={() => { setEditingCatId(cat.id); setCatFormName(cat.name); }}
                              className="p-1 text-slate-400 hover:text-slate-900 hover:bg-slate-200 rounded transition-all"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button 
                              onClick={() => deleteCategory(cat.id)}
                              className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-all"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Columns: Products listing */}
              <div className="col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm" id="menu-builder-products-box">
                <h3 className="text-sm font-bold font-display text-slate-900 border-b border-slate-100 pb-3 mb-4 flex justify-between items-center">
                  <span>Product Inventory</span>
                  <span className="text-[10px] font-mono font-bold text-slate-400">{products.length} Items Deployed</span>
                </h3>

                <div className="divide-y divide-slate-100 space-y-4 max-h-[500px] overflow-y-auto pr-1" id="products-inventory-list">
                  {products.map(prod => {
                    const prodCat = categories.find(c => c.id === prod.categoryId);
                    return (
                      <div key={prod.id} className="flex justify-between pt-4 first:pt-0" id={`inventory-item-${prod.id}`}>
                        <div className="flex gap-3.5">
                          {prod.image && (
                            <img 
                              src={prod.image} 
                              alt={prod.name}
                              className="w-16 h-16 object-cover rounded-2xl border border-slate-200 mt-1 shrink-0 bg-slate-50"
                              referrerPolicy="no-referrer"
                            />
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <h4 className="text-xs font-bold text-slate-900 truncate">{prod.name}</h4>
                              <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                                {prodCat?.name || 'Uncategorized'}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 font-sans line-clamp-2 mt-1 leading-normal max-w-lg">
                              {prod.description}
                            </p>
                            <div className="flex gap-1.5 mt-2" id={`inventory-dietary-chips-${prod.id}`}>
                              {prod.dietary.map(d => (
                                <span key={d} className="px-2 py-0.5 text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-200 rounded-lg">
                                  {d}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="text-right shrink-0 flex flex-col justify-between items-end">
                          <span className="text-xs font-bold text-slate-900 font-tabular block">${prod.price.toFixed(2)}</span>
                          
                          <div className="flex items-center gap-2 mt-3" id={`inventory-item-actions-${prod.id}`}>
                            {/* Stock Toggler button */}
                            <button
                              onClick={() => updateProduct(prod.id, { outOfStock: !prod.outOfStock })}
                              className={`px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-lg border transition-all ${
                                prod.outOfStock 
                                  ? 'bg-red-50 text-red-700 border-red-200' 
                                  : 'bg-green-50 text-green-700 border-green-200 font-extrabold'
                              }`}
                            >
                              {prod.outOfStock ? 'Sold Out' : 'In Stock'}
                            </button>

                            <button 
                              onClick={() => handleEditProductClick(prod)}
                              className="p-1.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button 
                              onClick={() => deleteProduct(prod.id)}
                              className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: QR CODE GENERATOR */}
        {activeView === 'qr-code' && (
          <div className="space-y-6" id="view-qr-code">
            <div>
              <h2 className="text-xl font-bold font-display tracking-tight text-slate-900 flex items-center gap-1.5">
                <QrCode className="w-5 h-5 text-amber-500" /> Dynamic QR Code Center
              </h2>
              <p className="text-xs text-slate-500">Allocate table-specific or branch-specific QR codes with dynamic real-time scan analytics.</p>
            </div>

            <div className="grid grid-cols-2 gap-6" id="qr-code-workspace">
              {/* Left Column: QR Customizer Form */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4" id="qr-customizer-form">
                <h3 className="text-sm font-bold font-display text-slate-900 border-b border-slate-100 pb-2">Customize Printed Collateral</h3>
                
                <div className="space-y-3" id="qr-inputs-list">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Branch Location</label>
                    <select className="w-full bg-slate-50 text-xs border border-slate-200 px-3 py-2 rounded-xl focus:outline-none">
                      <option>L'Étoile Brasserie — Main Branch</option>
                      <option>L'Étoile Brasserie — Airport Express</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Physical Table Number</label>
                    <input 
                      type="text" 
                      value={qrTableNum}
                      onChange={(e) => setQrTableNum(e.target.value)}
                      className="w-full bg-slate-50 text-xs border border-slate-200 px-3 py-2 rounded-xl focus:outline-none focus:border-slate-400"
                      id="qr-table-input"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">QR Frame Color</label>
                    <div className="flex gap-2" id="qr-color-palette">
                      {['#f59e0b', '#0f172a', '#64748b', '#107F7B', '#7A3D8F'].map(colorHex => (
                        <button
                          key={colorHex}
                          onClick={() => setQrColor(colorHex)}
                          className={`w-8 h-8 rounded-full border transition-all ${qrColor === colorHex ? 'ring-4 ring-amber-100 border-white scale-110' : 'border-transparent'}`}
                          style={{ backgroundColor: colorHex }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <label className="flex items-center gap-2 cursor-pointer" id="qr-logo-toggle">
                      <input 
                        type="checkbox" 
                        checked={qrLogo}
                        onChange={(e) => setQrLogo(e.target.checked)}
                        className="rounded border-slate-300 text-amber-500 focus:ring-amber-500"
                      />
                      <span className="text-xs font-semibold text-slate-700">Center Restaurant Brand Logo</span>
                    </label>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-[11px] text-slate-600 leading-normal">
                  📌 <strong>Dynamic QR Tech:</strong> Scan analytics are tracked automatically per QR. If you re-allocate this code from Table 4 to Table 12, the asset remains unchanged — the platform dynamically routes checkout contexts on the fly!
                </div>

                <button
                  onClick={handleDownloadQR}
                  disabled={qrDownloading}
                  className="w-full bg-slate-900 hover:bg-slate-850 text-white font-bold py-3 px-4 rounded-2xl transition-all shadow flex items-center justify-center gap-1.5 text-xs disabled:opacity-50 border border-slate-950"
                  id="qr-btn-download"
                >
                  {qrDownloading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-amber-400" /> Packaging PDF Asset...
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4 text-amber-400" /> Download Printable Table-Tent Asset
                    </>
                  )}
                </button>
              </div>

              {/* Right Column: High-Fidelity Printable Template Preview */}
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 flex flex-col items-center justify-center min-h-[400px] relative animate-fade-in" id="qr-collateral-preview-pane">
                {/* Visual table-tent frame simulating a high-end stand */}
                <div className="bg-white border border-slate-200 shadow-xl rounded-2xl p-6 w-full max-w-[280px] flex flex-col items-center text-center relative" id="qr-collateral-card">
                  <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 font-sans">L'Étoile Brasserie</div>
                  <div className="text-xs font-bold font-menu text-amber-500 mt-0.5">TAP TO VIEW MENU</div>
                  
                  {/* Styled QR Code Box */}
                  <div className="w-42 h-42 border-4 rounded-2xl p-3.5 flex items-center justify-center relative bg-white my-5 shadow-sm" style={{ borderColor: qrColor }} id="qr-printed-box">
                    {/* Corner accents */}
                    <div className="absolute top-2 left-2 w-4 h-4 border-t-4 border-l-4 rounded-tl-md" style={{ borderColor: qrColor }}></div>
                    <div className="absolute top-2 right-2 w-4 h-4 border-t-4 border-r-4 rounded-tr-md" style={{ borderColor: qrColor }}></div>
                    <div className="absolute bottom-2 left-2 w-4 h-4 border-b-4 border-l-4 rounded-bl-md" style={{ borderColor: qrColor }}></div>
                    <div className="absolute bottom-2 right-2 w-4 h-4 border-b-4 border-r-4 rounded-br-md" style={{ borderColor: qrColor }}></div>

                    {/* Standard Vector QR Mockup */}
                    <svg className="w-full h-full text-slate-800" viewBox="0 0 100 100">
                      <rect x="0" y="0" width="25" height="25" fill="currentColor" rx="2" />
                      <rect x="5" y="5" width="15" height="15" fill="white" rx="1" />
                      <rect x="9" y="9" width="7" height="7" fill="currentColor" rx="0.5" />
                      
                      <rect x="75" y="0" width="25" height="25" fill="currentColor" rx="2" />
                      <rect x="80" y="5" width="15" height="15" fill="white" rx="1" />
                      <rect x="84" y="9" width="7" height="7" fill="currentColor" rx="0.5" />

                      <rect x="0" y="75" width="25" height="25" fill="currentColor" rx="2" />
                      <rect x="5" y="80" width="15" height="15" fill="white" rx="1" />
                      <rect x="9" y="84" width="7" height="7" fill="currentColor" rx="0.5" />

                      <path d="M 35 10 h 5 v 10 h -5 Z M 45 5 h 10 v 5 h -10 Z M 60 15 h 5 v 5 h -5 Z M 35 30 h 10 v 5 h -10 Z M 55 25 h 5 v 10 h -5 Z" fill="currentColor" />
                      <path d="M 10 35 h 10 v 5 h -10 Z M 25 45 h 5 v 10 h -5 Z M 15 60 h 5 v 5 h -5 Z M 30 75 h 10 v 5 h -10 Z M 45 65 h 5 v 10 h -5 Z" fill="currentColor" />
                      <path d="M 75 35 h 10 v 5 h -10 Z M 90 45 h 5 v 10 h -5 Z M 80 60 h 5 v 5 h -5 Z M 65 75 h 10 v 5 h -10 Z M 50 85 h 5 v 10 h -5 Z" fill="currentColor" />
                    </svg>

                    {/* Branding central circle */}
                    {qrLogo && (
                      <div className="absolute inset-0 m-auto w-10 h-10 bg-white border border-slate-100 rounded-full flex items-center justify-center shadow-md p-1.5" id="qr-branding-center">
                        <Logo size={24} color={qrColor} />
                      </div>
                    )}
                  </div>

                  <div className="text-xs font-bold text-slate-900 uppercase">Table Number</div>
                  <div className="text-2xl font-black text-slate-900 font-display mt-0.5" id="qr-collateral-table-num">{qrTableNum}</div>
                  <div className="text-[9px] text-slate-400 font-sans mt-2">Scan code on phone to view menu and order directly.</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 4: ACTIVE ORDERS QUEUE */}
        {activeView === 'orders' && (
          <div className="space-y-6" id="view-orders">
            <div>
              <h2 className="text-xl font-bold font-display tracking-tight text-slate-900 flex items-center gap-1.5">
                <ShoppingCart className="w-5 h-5 text-amber-500" /> Kitchen KDS & Order Dashboard
              </h2>
              <p className="text-xs text-slate-500">Track and manage dynamic checkouts, kitchen cook times, and server status dispatches.</p>
            </div>

            {/* Structured Kanban columns */}
            <div className="grid grid-cols-4 gap-4 h-[480px]" id="orders-kanban-board">
              
              {/* Column 1: Incoming / Pending */}
              <div className="bg-slate-50 rounded-3xl p-4 flex flex-col overflow-hidden border border-slate-200" id="kanban-col-pending">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3 shrink-0">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Incoming</span>
                  <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-slate-200 text-slate-800 rounded-lg">
                    {orders.filter(o => o.status === 'pending').length} Tickets
                  </span>
                </div>
                <div className="flex-1 overflow-y-auto space-y-3" id="kanban-pending-list">
                  {orders.filter(o => o.status === 'pending').map(o => (
                    <div key={o.id} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-2.5 hover:shadow-md transition-all" id={`kanban-card-${o.id}`}>
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-xs font-bold text-slate-900 block font-tabular">{o.id}</span>
                          <span className="text-[10px] text-slate-400 font-sans">by {o.customerName}</span>
                        </div>
                        <span className="px-2 py-0.5 text-[9px] font-extrabold bg-amber-50 text-amber-800 border border-amber-200 rounded-full">
                          {o.tableNumber || o.type}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-600 font-sans leading-normal">
                        {o.items.map(item => (
                          <div key={item.id}>• {item.quantity}x {item.product.name}</div>
                        ))}
                      </div>
                      <div className="flex justify-between items-center pt-2.5 border-t border-slate-100">
                        <span className="text-xs font-bold text-slate-900 font-tabular">${o.total.toFixed(2)}</span>
                        <button 
                          onClick={() => updateOrderStatus(o.id, 'kitchen')}
                          className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold rounded-lg transition-all shadow-sm border border-slate-950"
                        >
                          Cook
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 2: In Kitchen */}
              <div className="bg-slate-50 rounded-3xl p-4 flex flex-col overflow-hidden border border-slate-200" id="kanban-col-kitchen">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3 shrink-0">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">In Kitchen</span>
                  <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-slate-200 text-slate-800 rounded-lg">
                    {orders.filter(o => o.status === 'kitchen').length} Tickets
                  </span>
                </div>
                <div className="flex-1 overflow-y-auto space-y-3" id="kanban-kitchen-list">
                  {orders.filter(o => o.status === 'kitchen').map(o => (
                    <div key={o.id} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-2.5" id={`kanban-card-${o.id}`}>
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-xs font-bold text-slate-900 block font-tabular">{o.id}</span>
                          <span className="text-[10px] text-slate-400">by {o.customerName}</span>
                        </div>
                        <span className="px-2 py-0.5 text-[9px] font-extrabold bg-amber-50 text-amber-800 border border-amber-200 rounded-full">
                          {o.tableNumber || o.type}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-600 font-sans leading-normal">
                        {o.items.map(item => (
                          <div key={item.id}>• {item.quantity}x {item.product.name}</div>
                        ))}
                      </div>
                      <div className="flex justify-between items-center pt-2.5 border-t border-slate-100">
                        <span className="text-xs font-bold text-slate-900 font-tabular">${o.total.toFixed(2)}</span>
                        <button 
                          onClick={() => updateOrderStatus(o.id, 'ready')}
                          className="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-white text-[10px] font-bold rounded-lg transition-all shadow-sm"
                        >
                          Serve
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 3: Ready to Serve */}
              <div className="bg-slate-50 rounded-3xl p-4 flex flex-col overflow-hidden border border-slate-200" id="kanban-col-ready">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3 shrink-0">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Ready to Serve</span>
                  <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-slate-200 text-slate-800 rounded-lg">
                    {orders.filter(o => o.status === 'ready').length} Tickets
                  </span>
                </div>
                <div className="flex-1 overflow-y-auto space-y-3" id="kanban-ready-list">
                  {orders.filter(o => o.status === 'ready').map(o => (
                    <div key={o.id} className="bg-white border-green-200 border-2 rounded-2xl p-4 shadow-md space-y-2.5 animate-pulse" id={`kanban-card-${o.id}`}>
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-xs font-bold text-slate-900 block font-tabular">{o.id}</span>
                          <span className="text-[10px] text-slate-400">by {o.customerName}</span>
                        </div>
                        <span className="px-2 py-0.5 text-[9px] font-extrabold bg-green-50 text-green-800 border border-green-200 rounded-full">
                          {o.tableNumber || o.type}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-600 font-sans leading-normal">
                        {o.items.map(item => (
                          <div key={item.id}>• {item.quantity}x {item.product.name}</div>
                        ))}
                      </div>
                      <div className="flex justify-between items-center pt-2.5 border-t border-slate-100">
                        <span className="text-xs font-bold text-slate-900 font-tabular">${o.total.toFixed(2)}</span>
                        <button 
                          onClick={() => updateOrderStatus(o.id, 'completed')}
                          className="px-2.5 py-1 bg-green-600 hover:bg-green-700 text-white text-[10px] font-bold rounded-lg transition-all shadow-sm"
                        >
                          Complete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 4: Completed history */}
              <div className="bg-slate-50 rounded-3xl p-4 flex flex-col overflow-hidden border border-slate-200" id="kanban-col-completed">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3 shrink-0">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Completed</span>
                  <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-slate-200 text-slate-800 rounded-lg">
                    {orders.filter(o => o.status === 'completed').length} Tickets
                  </span>
                </div>
                <div className="flex-1 overflow-y-auto space-y-3" id="kanban-completed-list">
                  {orders.filter(o => o.status === 'completed').map(o => (
                    <div key={o.id} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-1 opacity-70" id={`kanban-card-${o.id}`}>
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-semibold text-slate-500 font-tabular">{o.id}</span>
                        <span className="text-[9px] font-bold text-slate-400">{o.tableNumber || o.type}</span>
                      </div>
                      <span className="text-xs font-bold text-slate-800 font-tabular">${o.total.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* VIEW 5: RESERVATIONS TABLE */}
        {activeView === 'reservations' && (
          <div className="space-y-6" id="view-reservations">
            <div>
              <h2 className="text-xl font-bold font-display tracking-tight text-slate-900 flex items-center gap-1.5">
                <Calendar className="w-5 h-5 text-amber-500" /> Reservations & Guest Book
              </h2>
              <p className="text-xs text-slate-500">Review incoming dining reservations, allocate table spaces, and track guest note preferences.</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm overflow-hidden" id="reservations-table-wrapper">
              <table className="w-full text-left text-xs text-slate-600 divide-y divide-slate-150" id="reservations-data-table">
                <thead className="bg-slate-50 font-bold text-slate-900 animate-fade-in" id="reservations-table-header">
                  <tr>
                    <th className="p-3">Guest Profile</th>
                    <th className="p-3">Pax Guests</th>
                    <th className="p-3">Dining Date</th>
                    <th className="p-3">Dining Time</th>
                    <th className="p-3">Customer Notes</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-sans" id="reservations-table-body">
                  {reservations.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-8 text-slate-400 font-sans">No guest bookings registered.</td>
                    </tr>
                  ) : (
                    reservations.map(res => (
                      <tr key={res.id} className="hover:bg-slate-50/50" id={`res-row-${res.id}`}>
                        <td className="p-3 font-semibold text-slate-900">
                          <div>{res.customerName}</div>
                          <div className="text-[10px] text-slate-400 font-sans font-normal mt-0.5">{res.email}</div>
                        </td>
                        <td className="p-3 font-semibold">{res.guests} Guests</td>
                        <td className="p-3 font-tabular">{res.date}</td>
                        <td className="p-3 font-tabular">{res.time}</td>
                        <td className="p-3 max-w-xs truncate italic text-slate-500 font-sans">"{res.notes || 'None'}"</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full border ${
                            res.status === 'confirmed' 
                              ? 'bg-green-50 text-green-700 border-green-200' 
                              : res.status === 'pending' 
                              ? 'bg-amber-50 text-amber-700 border-amber-200' 
                              : 'bg-red-50 text-red-700 border-red-200'
                          }`}>
                            {res.status}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <div className="flex gap-1.5 justify-end">
                            {res.status === 'pending' && (
                              <button 
                                onClick={() => updateReservationStatus(res.id, 'confirmed')}
                                className="px-2.5 py-1 bg-green-600 text-white hover:bg-green-700 text-[10px] font-bold rounded-lg transition-all shadow-sm"
                              >
                                Confirm
                              </button>
                            )}
                            <button 
                              onClick={() => updateReservationStatus(res.id, 'cancelled')}
                              className="px-2.5 py-1 bg-red-50 text-red-700 hover:bg-red-100 text-[10px] font-bold rounded-lg transition-all"
                            >
                              Decline
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VIEW 6: DESIGN SYSTEM CUSTOMIZER */}
        {activeView === 'design-system' && (
          <div className="space-y-6" id="view-design-system">
            <div>
              <h2 className="text-xl font-bold font-display tracking-tight text-slate-900 flex items-center gap-1.5">
                <Palette className="w-5 h-5 text-amber-500" /> Brand Layout Customizer
              </h2>
              <p className="text-xs text-slate-500">Customize global colors, fonts, margins, and card outlines instantly updating the customer-facing menu on the right.</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm grid grid-cols-2 gap-6 animate-fade-in" id="design-system-customizer">
              <div className="space-y-5" id="design-system-sliders">
                <h3 className="text-sm font-bold font-display text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-1.5">
                  <Palette className="w-4 h-4 text-amber-500" /> Digital Visual Assets
                </h3>

                <div className="space-y-4" id="design-inputs">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Display Heading Font</label>
                    <select 
                      value={design.fontDisplay}
                      onChange={(e) => updateDesign({ fontDisplay: e.target.value })}
                      className="w-full bg-slate-50 text-xs border border-slate-200 px-3 py-2 rounded-xl focus:outline-none"
                    >
                      <option value="Manrope">Manrope (Modern / Swiss Tech)</option>
                      <option value="Outfit">Outfit (Tech forward / Round)</option>
                      <option value="Playfair Display">Playfair Display (Premium Editorial)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Serif Dish Name Font</label>
                    <select 
                      value={design.fontMenu}
                      onChange={(e) => updateDesign({ fontMenu: e.target.value })}
                      className="w-full bg-slate-50 text-xs border border-slate-200 px-3 py-2 rounded-xl focus:outline-none"
                    >
                      <option value="Fraunces">Fraunces (High-End Culinary Serif)</option>
                      <option value="Georgia">Georgia (Traditional Broadside)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Food Cards Contour</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['minimal', 'bordered', 'elevated'].map(styleOpt => (
                        <button
                          key={styleOpt}
                          onClick={() => updateDesign({ cardStyle: styleOpt as any })}
                          className={`p-2.5 rounded-xl border text-xs font-semibold capitalize transition-all ${
                            design.cardStyle === styleOpt 
                              ? 'bg-amber-50 border-amber-500 text-amber-900 font-bold shadow-sm' 
                              : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          {styleOpt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 space-y-3">
                    <label className="flex items-center gap-2.5 cursor-pointer" id="design-toggle-images">
                      <input 
                        type="checkbox" 
                        checked={design.showImages}
                        onChange={(e) => updateDesign({ showImages: e.target.checked })}
                        className="rounded border-slate-300 text-amber-500 focus:ring-amber-500"
                      />
                      <span className="text-xs font-semibold text-slate-700">Display Large Dish Photography on Cards</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Graphic Guidelines preview helper */}
              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 flex flex-col justify-between" id="design-guide-infobox">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">Visual Compliance Guidelines</h4>
                  <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
                    All digital templates strictly observe the <strong>"Food is the Hero"</strong> principle specified by the DynamicMenu branding system. UI chrome automatically recedes, leaving maximum whitespace and high-contrast typography to emphasize culinary photography.
                  </p>
                </div>
                
                <div className="border-t border-slate-200 pt-4 mt-4 text-[10px] space-y-1 text-slate-500 font-mono">
                  <div>FONT DISPLAY: <strong className="text-amber-600">{design.fontDisplay}</strong></div>
                  <div>FONT CULINARY: <strong className="text-amber-600">{design.fontMenu}</strong></div>
                  <div>CARD OUTLINE: <strong className="uppercase text-amber-600">{design.cardStyle}</strong></div>
                  <div>PHOTOGRAPHY CARDS: <strong className="uppercase text-amber-600">{design.showImages ? 'active' : 'hidden'}</strong></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 7: BILLING & UPGRADES */}
        {activeView === 'billing' && (
          <div className="space-y-6" id="view-billing">
            <div>
              <h2 className="text-xl font-bold font-display tracking-tight text-slate-900 flex items-center gap-1.5">
                <CreditCard className="w-5 h-5 text-amber-500" /> Subscription SaaS Panel
              </h2>
              <p className="text-xs text-slate-500">Review organization seat allocations, meter limits, premium tiers, and invoice files.</p>
            </div>

            {billingSuccess ? (
              <div className="bg-white border border-green-200 rounded-3xl p-8 shadow-sm text-center max-w-lg mx-auto animate-fade-in" id="billing-success-card">
                <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1">Organization Upgraded successfully!</h3>
                <p className="text-xs text-slate-600 mb-6">Congratulations! L'Étoile Brasserie is now running on our <strong>Pro (Growth)</strong> SaaS tier. Whitelabel capabilities and unlimited tableside ordering are unlocked!</p>
                <button 
                  onClick={() => { setBillingSuccess(false); setBillingCardNum(''); }}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-all"
                >
                  Return to Panel
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-6" id="billing-setup-columns">
                {/* Plans lists */}
                <div className="col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4" id="billing-plans-selector">
                  <h3 className="text-sm font-bold font-display text-slate-900 border-b border-slate-100 pb-2">Select Your Operations Tier</h3>
                  
                  <div className="grid grid-cols-2 gap-4" id="billing-tiers">
                    {/* Tier 1: Starter */}
                    <div 
                      onClick={() => setBillingPlan('starter')}
                      className={`p-4 rounded-xl border-2 transition-all cursor-pointer relative ${billingPlan === 'starter' ? 'border-amber-500 bg-amber-50/10' : 'border-slate-100 hover:border-slate-200'}`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-bold text-slate-900">Starter Core</span>
                        <span className="text-xs font-bold font-tabular text-amber-600">$29 <span className="text-[10px] text-slate-400">/mo</span></span>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-1 font-sans">Ideal for small independent cafes, bar bistros, or single cloud kitchens.</p>
                    </div>

                    {/* Tier 2: Pro (Slate Premium style) */}
                    <div 
                      onClick={() => setBillingPlan('pro')}
                      className={`p-4 rounded-xl border-2 transition-all cursor-pointer relative overflow-hidden ${billingPlan === 'pro' ? 'border-slate-900 bg-slate-50' : 'border-slate-100 hover:border-slate-200'}`}
                    >
                      <div className="absolute -top-1.5 -right-5 transform rotate-45 bg-slate-900 text-white text-[8px] font-bold px-6 py-1 tracking-wider text-center uppercase shadow">
                        Growth
                      </div>
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-bold text-slate-900">Growth Pro</span>
                        <span className="text-xs font-bold font-tabular text-slate-900">$79 <span className="text-[10px] text-slate-400">/mo</span></span>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-1 font-sans">Centralized multi-location burger groups, fine-dining bistros, tableside checkout orders.</p>
                    </div>
                  </div>

                  {/* Seat meter details */}
                  <div className="border-t border-slate-100 pt-4" id="billing-seat-meter">
                    <h4 className="text-xs font-bold text-slate-900 mb-2 uppercase tracking-wider flex justify-between">
                      <span>Seats Allocated Meter</span>
                      <span className="text-[10px] text-slate-500 font-bold font-tabular">4 of 10 Used</span>
                    </h4>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: '40%' }}></div>
                    </div>
                    <span className="text-[10px] text-slate-400 font-sans block mt-1.5">Starter plan includes up to 5 team seats. Growth Pro expands limits to 25 seats.</span>
                  </div>
                </div>

                {/* Simulated Stripe Credit Card Pay panel */}
                <form onSubmit={handleBillingSubmit} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4" id="billing-pay-card-panel">
                  <h3 className="text-sm font-bold font-display text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" /> Stripe secure checkout
                  </h3>
                  
                  <div className="space-y-3.5" id="billing-cc-inputs">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Credit Card Number</label>
                      <div className="relative">
                        <CreditCard className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        <input 
                          type="text" 
                          placeholder="4242 4242 4242 4242"
                          maxLength={16}
                          value={billingCardNum}
                          onChange={(e) => setBillingCardNum(e.target.value.replace(/\D/g, ''))}
                          required
                          className="w-full bg-slate-50 text-xs border border-slate-200 pl-9 pr-3 py-2 rounded-xl focus:outline-none focus:border-amber-500"
                          id="billing-input-cc-num"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Expiry Date</label>
                        <input 
                          type="text" 
                          placeholder="MM/YY"
                          maxLength={5}
                          required
                          className="w-full bg-slate-50 text-xs border border-slate-200 px-3 py-2 rounded-xl focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">CVC CVV</label>
                        <input 
                          type="password" 
                          placeholder="•••"
                          maxLength={3}
                          required
                          className="w-full bg-slate-50 text-xs border border-slate-200 px-3 py-2 rounded-xl focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    {/* Billing Coupon Discount code */}
                    <div className="flex gap-2 border-t border-slate-100 pt-3" id="billing-coupon-field">
                      <input 
                        type="text" 
                        placeholder="COUPON (try 'VIP30')"
                        value={billingCoupon}
                        onChange={(e) => setBillingCoupon(e.target.value)}
                        disabled={billingCouponApplied}
                        className="flex-1 bg-slate-50 text-xs border border-slate-200 px-2.5 py-1.5 rounded-xl focus:outline-none font-mono"
                      />
                      <button 
                        type="button"
                        onClick={handleApplyBillingCoupon}
                        disabled={billingCouponApplied || !billingCoupon}
                        className="bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-xl disabled:opacity-50 hover:bg-slate-800 transition-all"
                      >
                        {billingCouponApplied ? 'OK' : 'Apply'}
                      </button>
                    </div>

                    <div className="border-t border-dashed border-slate-200 pt-3 text-xs space-y-1 text-slate-600" id="billing-pay-summary">
                      <div className="flex justify-between font-tabular">
                        <span>Selected Plan Price</span>
                        <span>{billingPlan === 'starter' ? '$29.00' : '$79.00'}</span>
                      </div>
                      {billingCouponApplied && (
                        <div className="flex justify-between text-green-700 font-bold font-tabular">
                          <span>Coupon Discount (30% off)</span>
                          <span>-${billingPlan === 'starter' ? '8.70' : '23.70'}</span>
                        </div>
                      )}
                      <div className="flex justify-between font-bold text-slate-900 text-xs border-t border-slate-100 pt-2 mt-2 font-tabular">
                        <span>Total Monthly charge</span>
                        <span>${billingPlan === 'starter' ? (billingCouponApplied ? 20.30 : 29).toFixed(2) : (billingCouponApplied ? 55.30 : 79).toFixed(2)}</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={aiLoading}
                      className="w-full bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold py-3 px-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 mt-2 disabled:opacity-50 cursor-pointer"
                      id="billing-pay-submit-btn"
                    >
                      <Shield className="w-4 h-4" /> 
                      {aiLoading ? 'Authorizing Stripe Gateway...' : `Subscribe & Activate — $${billingPlan === 'starter' ? (billingCouponApplied ? 20.30 : 29).toFixed(2) : (billingCouponApplied ? 55.30 : 79).toFixed(2)}`}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}

      </div>

      {/* DISH CREATOR / EDITOR BOTTOM SLIDE-IN MODAL */}
      {showProductModal && (
        <div className="absolute inset-0 bg-black/60 z-50 flex items-center justify-center" id="product-modal-wrapper">
          <div className="bg-white rounded-3xl p-6 w-full max-w-2xl max-h-[90%] overflow-y-auto shadow-2xl relative" id="product-modal-card">
            {/* Close btn */}
            <button 
              onClick={() => { setShowProductModal(false); setEditingProduct(null); clearProductForm(); }}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-graphite-100 flex items-center justify-center text-graphite-600 hover:text-graphite-950 transition-all"
              id="product-modal-close"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-base font-bold font-display text-graphite-900 border-b border-graphite-150 pb-2.5 mb-4" id="product-modal-title">
              {editingProduct ? `Edit ${editingProduct.name}` : 'Create a New Dish'}
            </h3>

            <form onSubmit={handleSaveProduct} className="grid grid-cols-2 gap-5 text-left" id="product-modal-form">
              {/* Left Form fields column */}
              <div className="space-y-3.5" id="product-modal-left">
                <div>
                  <label className="block text-[10px] font-bold text-graphite-600 uppercase tracking-wider mb-1">Dish / Product Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Lobster Thermidor"
                    value={prodFormName}
                    onChange={(e) => setProdFormName(e.target.value)}
                    required
                    className="w-full bg-graphite-25 text-xs border border-graphite-200 px-3 py-2 rounded-xl focus:outline-none focus:border-malachite-600"
                    id="prod-input-name"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-graphite-600 uppercase tracking-wider mb-1">Base Price ($)</label>
                    <input 
                      type="number" 
                      step="0.01"
                      value={prodFormPrice}
                      onChange={(e) => setProdFormPrice(Number(e.target.value))}
                      required
                      className="w-full bg-graphite-25 text-xs border border-graphite-200 px-3 py-2 rounded-xl focus:outline-none focus:border-malachite-600"
                      id="prod-input-price"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-graphite-600 uppercase tracking-wider mb-1">Cook Prep Time</label>
                    <input 
                      type="text" 
                      placeholder="e.g. 10 mins"
                      value={prodFormPrepTime}
                      onChange={(e) => setProdFormPrepTime(e.target.value)}
                      required
                      className="w-full bg-graphite-25 text-xs border border-graphite-200 px-3 py-2 rounded-xl focus:outline-none focus:border-malachite-600"
                      id="prod-input-prep"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-graphite-600 uppercase tracking-wider mb-1">Menu Category</label>
                  <select
                    value={prodFormCategory}
                    onChange={(e) => setProdFormCategory(e.target.value)}
                    required
                    className="w-full bg-graphite-25 text-xs border border-graphite-200 px-3 py-2 rounded-xl focus:outline-none"
                    id="prod-input-category"
                  >
                    <option value="">Select Category...</option>
                    {categories.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-graphite-600 uppercase tracking-wider mb-1">Product Image URL (Optional)</label>
                  <input 
                    type="url" 
                    placeholder="https://images.unsplash.com/..."
                    value={prodFormImage}
                    onChange={(e) => setProdFormImage(e.target.value)}
                    className="w-full bg-graphite-25 text-xs border border-graphite-200 px-3 py-2 rounded-xl focus:outline-none"
                    id="prod-input-image"
                  />
                </div>
              </div>

              {/* Right Form column (AI descriptions, diet tags, allergens) */}
              <div className="space-y-3.5 flex flex-col justify-between" id="product-modal-right">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-[10px] font-bold text-graphite-600 uppercase tracking-wider">Culinary Description</label>
                    <button 
                      type="button"
                      onClick={triggerAiGenerator}
                      disabled={aiLoading}
                      className="text-[10px] text-malachite-700 hover:text-malachite-800 font-bold flex items-center gap-1 transition-all"
                      id="prod-btn-ai-generate"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-malachite-600" /> {aiLoading ? 'Generative typing...' : 'AI Generate Description'}
                    </button>
                  </div>
                  <textarea 
                    placeholder="Describe textures, key spices, or culinary profiles..."
                    rows={4}
                    value={prodFormDesc}
                    onChange={(e) => setProdFormDesc(e.target.value)}
                    required
                    className="w-full bg-graphite-25 text-xs border border-graphite-200 p-3 rounded-xl focus:outline-none focus:border-malachite-600 resize-none font-sans"
                    id="prod-input-desc"
                  />
                </div>

                {/* Dietary selections */}
                <div>
                  <label className="block text-[10px] font-bold text-graphite-600 uppercase tracking-wider mb-1.5">Dietary labels</label>
                  <div className="flex flex-wrap gap-1.5" id="diet-checkboxes">
                    {['Vegan', 'Gluten-Free', 'Vegetarian', 'Halal', 'Nut-Free'].map(diet => {
                      const isSelected = prodFormDietary.includes(diet);
                      return (
                        <button
                          key={diet}
                          type="button"
                          onClick={() => setProdFormDietary(prev => isSelected ? prev.filter(d => d !== diet) : [...prev, diet])}
                          className={`px-2 py-1 text-[10px] font-bold rounded-lg border transition-all ${
                            isSelected 
                              ? 'bg-[#107F7B]/10 border-malachite-600 text-malachite-800' 
                              : 'bg-white border-graphite-200 text-graphite-500'
                          }`}
                        >
                          {diet}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Allergens labels */}
                <div>
                  <label className="block text-[10px] font-bold text-graphite-600 uppercase tracking-wider mb-1.5">Allergen disclosures</label>
                  <div className="flex flex-wrap gap-1.5" id="allergens-checkboxes">
                    {['Dairy', 'Gluten', 'Nuts', 'Fish', 'Soy'].map(all => {
                      const isSelected = prodFormAllergens.includes(all);
                      return (
                        <button
                          key={all}
                          type="button"
                          onClick={() => setProdFormAllergens(prev => isSelected ? prev.filter(a => a !== all) : [...prev, all])}
                          className={`px-2 py-1 text-[10px] font-bold rounded-lg border transition-all ${
                            isSelected 
                              ? 'bg-red-50 border-red-400 text-red-700' 
                              : 'bg-white border-graphite-200 text-graphite-500'
                          }`}
                        >
                          {all}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex gap-4 shrink-0 pt-3 border-t border-graphite-100 mt-2" id="prod-modal-triggers">
                  <button 
                    type="button"
                    onClick={() => { setShowProductModal(false); setEditingProduct(null); clearProductForm(); }}
                    className="flex-1 bg-graphite-100 hover:bg-graphite-200 text-graphite-700 text-xs font-bold py-2.5 rounded-xl transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-malachite-600 hover:bg-malachite-700 text-white text-xs font-bold py-2.5 rounded-xl transition-all shadow-md"
                  >
                    {editingProduct ? 'Save Changes' : 'Publish Dish'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
