/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Search, ShoppingBag, Info, Heart, Star, Clock, AlertCircle, 
  ChevronRight, ArrowLeft, Plus, Minus, Check, Calendar, User, Phone, MapPin, X, CreditCard
} from 'lucide-react';
import { Product, Category, OrderItem, OrderType, Order, Reservation, CustomDesign } from '../types';
import Logo from './Logo';

interface MobileMenuSimulatorProps {
  categories: Category[];
  products: Product[];
  design: CustomDesign;
  onOrderSubmit: (order: Order) => void;
  onReservationSubmit: (res: Reservation) => void;
}

export default function MobileMenuSimulator({
  categories,
  products,
  design,
  onOrderSubmit,
  onReservationSubmit
}: MobileMenuSimulatorProps) {
  const [activeTab, setActiveTab] = useState<'menu' | 'reserve'>('menu');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDietary, setSelectedDietary] = useState<string>('all');
  
  // Cart state
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Checkout settings
  const [orderType, setOrderType] = useState<OrderType>('dine-in');
  const [tableNum, setTableNum] = useState('Table 4');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [tipPercent, setTipPercent] = useState<number>(15); // 15%
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponDiscount, setCouponDiscount] = useState(0); // value in dollars or percent
  const [orderSuccess, setOrderSuccess] = useState(false);
  
  // Selected product details modal
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<'Regular' | 'Large'>('Regular');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [itemNotes, setItemNotes] = useState('');

  // Reservation form state
  const [resName, setResName] = useState('');
  const [resEmail, setResEmail] = useState('');
  const [resPhone, setResPhone] = useState('');
  const [resGuests, setResGuests] = useState(2);
  const [resDate, setResDate] = useState('2026-07-05');
  const [resTime, setResTime] = useState('19:00');
  const [resNotes, setResNotes] = useState('');
  const [resSuccess, setResSuccess] = useState(false);

  // Extras options config
  const EXTRAS_CONFIG = [
    { name: 'Extra Sauce', price: 0.5 },
    { name: 'Add Cheese', price: 1.0 },
    { name: 'Double Patty / Protein', price: 3.5 },
    { name: 'Avocado Side', price: 2.0 }
  ];

  // Dietary list
  const dietaryTags = ['Vegan', 'Gluten-Free', 'Vegetarian', 'Halal', 'Nut-Free'];

  // Handle category scrolling/selection
  const filteredProducts = useMemo(() => {
    return products.filter(prod => {
      // Search Match
      const matchesSearch = searchQuery.trim() === '' || 
        prod.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        prod.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
        prod.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

      // Category Match
      const matchesCategory = selectedCategory === 'all' || prod.categoryId === selectedCategory;

      // Dietary Match
      const matchesDietary = selectedDietary === 'all' || prod.dietary.includes(selectedDietary as any);

      return matchesSearch && matchesCategory && matchesDietary;
    });
  }, [products, searchQuery, selectedCategory, selectedDietary]);

  // Dynamic Product Price calculation
  const calculatedActivePrice = useMemo(() => {
    if (!activeProduct) return 0;
    let price = activeProduct.discountPrice || activeProduct.price;
    if (selectedSize === 'Large') price += 2.50; // Large size surcharge
    selectedExtras.forEach(extraName => {
      const extra = EXTRAS_CONFIG.find(e => e.name === extraName);
      if (extra) price += extra.price;
    });
    return price;
  }, [activeProduct, selectedSize, selectedExtras]);

  // Cart Calculations
  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      let itemPrice = item.product.discountPrice || item.product.price;
      if (item.customizations?.includes('Size: Large')) itemPrice += 2.50;
      item.customizations?.forEach(cust => {
        const match = EXTRAS_CONFIG.find(e => cust.includes(e.name));
        if (match) itemPrice += match.price;
      });
      return sum + (itemPrice * item.quantity);
    }, 0);
  }, [cart]);

  const discountAmount = useMemo(() => {
    if (!couponApplied) return 0;
    if (couponCode.toUpperCase() === 'HAPPYHOUR') return cartSubtotal * 0.20; // 20% off
    if (couponCode.toUpperCase() === 'FIRSTTRY') return 5.00; // $5 flat cut
    return 0;
  }, [couponApplied, couponCode, cartSubtotal]);

  const serviceCharge = useMemo(() => {
    return cartSubtotal > 0 ? 1.50 : 0;
  }, [cartSubtotal]);

  const tipAmount = useMemo(() => {
    return (cartSubtotal - discountAmount) * (tipPercent / 100);
  }, [cartSubtotal, discountAmount, tipPercent]);

  const cartTotal = useMemo(() => {
    const sub = cartSubtotal - discountAmount + serviceCharge + tipAmount;
    return sub > 0 ? sub : 0;
  }, [cartSubtotal, discountAmount, serviceCharge, tipAmount]);

  // Helper actions
  const handleAddToCart = () => {
    if (!activeProduct) return;
    
    const customizations: string[] = [];
    customizations.push(`Size: ${selectedSize}`);
    selectedExtras.forEach(e => customizations.push(`Extra: ${e}`));

    const cartItem: OrderItem = {
      id: Math.random().toString(36).substring(2, 9),
      product: activeProduct,
      quantity: 1,
      notes: itemNotes,
      customizations
    };

    setCart(prev => [...prev, cartItem]);
    setActiveProduct(null);
    setSelectedExtras([]);
    setSelectedSize('Regular');
    setItemNotes('');
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean) as OrderItem[]);
  };

  const handleApplyCoupon = () => {
    const code = couponCode.toUpperCase();
    if (code === 'HAPPYHOUR' || code === 'FIRSTTRY') {
      setCouponApplied(true);
    } else {
      alert("Invalid code. Try 'HAPPYHOUR' or 'FIRSTTRY'");
    }
  };

  const handleCheckoutSubmit = () => {
    if (cart.length === 0) return;
    
    const newOrder: Order = {
      id: `DM-${Math.floor(1000 + Math.random() * 9000)}`,
      tableNumber: orderType === 'dine-in' ? tableNum : undefined,
      items: cart,
      total: Number(cartTotal.toFixed(2)),
      status: 'pending',
      date: new Date().toISOString(),
      type: orderType,
      customerName: customerName || 'Anoymous Guest',
      customerPhone: customerPhone || undefined,
      customerAddress: orderType === 'delivery' ? customerAddress : undefined
    };

    onOrderSubmit(newOrder);
    setOrderSuccess(true);
    setCart([]);
  };

  const handleReservationSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resName || !resEmail || !resPhone) {
      alert("Please fill in all details");
      return;
    }
    
    const newRes: Reservation = {
      id: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: resName,
      email: resEmail,
      phone: resPhone,
      guests: resGuests,
      date: resDate,
      time: resTime,
      status: 'pending',
      notes: resNotes
    };

    onReservationSubmit(newRes);
    setResSuccess(true);
  };

  const toggleExtra = (name: string) => {
    setSelectedExtras(prev => 
      prev.includes(name) ? prev.filter(e => e !== name) : [...prev, name]
    );
  };

  return (
    <div className="w-full max-w-[390px] h-[760px] rounded-[48px] bg-white border-[12px] border-graphite-900 shadow-2xl relative flex flex-col overflow-hidden select-none font-sans" id="mobile-iphone-body">
      
      {/* Dynamic Mobile Header notch */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-6 bg-graphite-900 rounded-b-2xl z-50 flex justify-center items-end pb-1" id="mobile-iphone-notch">
        <div className="w-12 h-1 bg-graphite-800 rounded-full mb-1"></div>
      </div>

      {/* Hero Banner Area */}
      <div className="h-44 bg-graphite-800 relative shrink-0" id="mobile-banner-area">
        <img 
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800" 
          alt="Restaurant Banner"
          className="w-full h-full object-cover opacity-80"
          id="mobile-banner-image"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" id="mobile-banner-mask"></div>
        
        {/* Quick Menu/Reservation switcher */}
        <div className="absolute top-8 left-4 right-4 flex justify-between items-center" id="mobile-top-nav">
          <div className="flex gap-1.5 bg-black/40 backdrop-blur-md p-1 rounded-full border border-white/10" id="mobile-tab-switchers">
            <button 
              onClick={() => { setActiveTab('menu'); setOrderSuccess(false); }}
              className={`px-3 py-1 text-[11px] font-semibold rounded-full transition-all ${activeTab === 'menu' ? 'bg-white text-graphite-900' : 'text-white hover:text-white/80'}`}
              id="mobile-tab-btn-menu"
            >
              Menu
            </button>
            <button 
              onClick={() => { setActiveTab('reserve'); setResSuccess(false); }}
              className={`px-3 py-1 text-[11px] font-semibold rounded-full transition-all ${activeTab === 'reserve' ? 'bg-white text-graphite-900' : 'text-white hover:text-white/80'}`}
              id="mobile-tab-btn-reserve"
            >
              Reserve
            </button>
          </div>
          <div 
            className="px-2.5 py-1 border rounded-full text-[10px] font-bold text-white tracking-wider flex items-center gap-1 animate-pulse" 
            style={{ backgroundColor: design.primaryColor, borderColor: design.primaryColor }}
            id="mobile-status-label"
          >
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></span> LIVE ORDERS
          </div>
        </div>

        {/* Restaurant Profile details */}
        <div className="absolute bottom-4 left-4 right-4 text-white flex gap-3 items-end" id="mobile-restaurant-profile">
          <div 
            className="w-14 h-14 bg-white rounded-2xl p-1 shrink-0 border border-white/20 shadow-lg overflow-hidden flex items-center justify-center" 
            id="mobile-brand-logo"
          >
            <Logo size={40} color={design.primaryColor} />
          </div>
          <div className="min-w-0" id="mobile-brand-meta">
            <h2 className="text-lg font-bold font-menu tracking-tight leading-tight text-white truncate" id="mobile-brand-title">L'Étoile Brasserie</h2>
            <div className="flex items-center gap-2 text-[11px] text-white/90 mt-0.5 font-sans" id="mobile-brand-ratings">
              <span className="flex items-center gap-0.5 text-brass-300 font-bold">
                <Star className="w-3 h-3 fill-current" /> 4.9
              </span>
              <span>•</span>
              <span className="flex items-center gap-0.5 text-white">
                <Clock className="w-3 h-3" /> 10 mins
              </span>
              <span>•</span>
              <span className="text-malachite-400 font-semibold uppercase">Open</span>
            </div>
          </div>
        </div>
      </div>

      {/* Inner Screen content */}
      <div className="flex-1 overflow-y-auto bg-graphite-25 p-4 pb-20 relative" id="mobile-screen-viewport">
        {activeTab === 'menu' ? (
          <>
            {/* Search and Filters */}
            <div className="space-y-3 mb-4" id="mobile-search-filter-block">
              <div className="relative" id="mobile-search-bar">
                <Search className="w-4 h-4 text-graphite-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input 
                  type="text" 
                  placeholder="Search dishes, drinks, burgers..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white text-xs border border-graphite-200 pl-9 pr-4 py-2.5 rounded-full text-graphite-900 focus:outline-none focus:border-malachite-600 focus:ring-4 focus:ring-malachite-50/50 transition-all font-sans"
                  id="mobile-search-input"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-graphite-400 font-bold hover:text-graphite-900">
                    Clear
                  </button>
                )}
              </div>

              {/* Sticky Categories Slider */}
              <div className="flex gap-1.5 overflow-x-auto scrollbar-none py-1" id="mobile-categories-slider">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className="px-3 py-1.5 text-xs font-medium rounded-full transition-all border shrink-0 shadow-sm"
                  style={selectedCategory === 'all' ? { backgroundColor: design.primaryColor, color: '#fff', borderColor: design.primaryColor } : { backgroundColor: '#fff', color: '#475569', borderColor: '#e2e8f0' }}
                  id="mobile-cat-all"
                >
                  All Menu
                </button>
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className="px-3 py-1.5 text-xs font-medium rounded-full transition-all border shrink-0"
                    style={selectedCategory === cat.id ? { backgroundColor: design.primaryColor, color: '#fff', borderColor: design.primaryColor } : { backgroundColor: '#fff', color: '#475569', borderColor: '#e2e8f0' }}
                    id={`mobile-cat-${cat.id}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {/* Dietary quick filter bar */}
              <div className="flex gap-1.5 overflow-x-auto scrollbar-none py-1 border-t border-graphite-100 pt-2" id="mobile-dietary-slider">
                <button
                  onClick={() => setSelectedDietary('all')}
                  className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border shrink-0 ${
                    selectedDietary === 'all' 
                      ? 'bg-graphite-900 text-white border-graphite-900' 
                      : 'bg-graphite-100 text-graphite-600 border-graphite-200'
                  }`}
                  id="mobile-dietary-all"
                >
                  All Diets
                </button>
                {dietaryTags.map(diet => (
                  <button
                    key={diet}
                    onClick={() => setSelectedDietary(diet)}
                    className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border shrink-0"
                    style={selectedDietary === diet ? { backgroundColor: `${design.primaryColor}15`, color: design.primaryColor, borderColor: `${design.primaryColor}30` } : { backgroundColor: '#f1f5f9', color: '#475569', borderColor: '#e2e8f0' }}
                    id={`mobile-dietary-${diet}`}
                  >
                    {diet}
                  </button>
                ))}
              </div>
            </div>

            {/* Dishes Listing */}
            <div className="space-y-4" id="mobile-dishes-listing-view">
              {filteredProducts.length === 0 ? (
                <div className="text-center py-10 bg-white border border-graphite-100 rounded-2xl" id="mobile-dishes-empty">
                  <AlertCircle className="w-8 h-8 text-graphite-300 mx-auto mb-2" />
                  <p className="text-xs font-medium text-graphite-600 font-sans">No matching dishes found.</p>
                  <p className="text-[10px] text-graphite-400 font-sans mt-0.5">Try searching different ingredients.</p>
                </div>
              ) : (
                filteredProducts.map(prod => {
                  const itemCategory = categories.find(c => c.id === prod.categoryId);
                  
                  return (
                    <div 
                      key={prod.id} 
                      id={`dish-card-${prod.id}`}
                      onClick={() => !prod.outOfStock && setActiveProduct(prod)}
                      className={`bg-white border border-graphite-100 rounded-2xl overflow-hidden shadow-sm hover:shadow transition-all relative flex flex-col ${
                        prod.outOfStock ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
                      } ${design.cardStyle === 'elevated' ? 'shadow-md border-0' : design.cardStyle === 'bordered' ? 'border border-graphite-200' : 'border-0 border-b border-graphite-100 rounded-none shadow-none'}`}
                    >
                      {/* Popular / Chef Pick Pill */}
                      <div className="absolute top-2 left-2 z-10 flex gap-1" id={`dish-badge-row-${prod.id}`}>
                        {prod.isChefPick && (
                          <span className="px-2 py-0.5 text-[9px] font-bold bg-brass-100 text-brass-700 border border-brass-300 rounded-full flex items-center gap-0.5 shadow">
                            <Star className="w-2.5 h-2.5 fill-current" /> Chef's Pick
                          </span>
                        )}
                        {prod.isPopular && (
                          <span className="px-2 py-0.5 text-[9px] font-bold bg-aubergine-100 text-aubergine-700 border border-aubergine-300 rounded-full flex items-center gap-0.5 shadow">
                            🔥 Popular
                          </span>
                        )}
                      </div>

                      <div className="flex" id={`dish-card-layout-${prod.id}`}>
                        <div className="p-3 flex-1 min-w-0" id={`dish-card-details-${prod.id}`}>
                          <div 
                            className="text-[9px] font-bold uppercase tracking-wider font-mono"
                            style={{ color: design.primaryColor }}
                          >
                            {itemCategory?.name || 'Dish'}
                          </div>
                          <h4 className="text-sm font-bold font-menu text-slate-900 mt-0.5 truncate" id={`dish-card-name-${prod.id}`}>
                            {prod.name}
                          </h4>
                          <p className="text-[11px] text-slate-600 font-sans line-clamp-2 mt-1 leading-normal" id={`dish-card-desc-${prod.id}`}>
                            {prod.description}
                          </p>
                          
                          {/* Price Tag & Out of Stock */}
                          <div className="flex items-center justify-between mt-3" id={`dish-card-bottom-${prod.id}`}>
                            <div className="font-bold text-xs font-sans text-slate-900" id={`dish-card-price-${prod.id}`}>
                              {prod.discountPrice ? (
                                <div className="flex items-center gap-1.5" id={`dish-price-discount-box-${prod.id}`}>
                                  <span className="font-tabular font-bold" style={{ color: design.primaryColor }}>${prod.discountPrice.toFixed(2)}</span>
                                  <span className="line-through text-[10px] text-slate-400 font-tabular">${prod.price.toFixed(2)}</span>
                                </div>
                              ) : (
                                <span className="font-tabular">${prod.price.toFixed(2)}</span>
                              )}
                            </div>
                            
                            {prod.outOfStock ? (
                              <span className="px-2 py-0.5 text-[9px] font-bold bg-red-100 text-red-700 border border-red-300 rounded-full">
                                Sold Out
                              </span>
                            ) : (
                              <div 
                                className="w-7 h-7 rounded-full flex items-center justify-center transition-all border" 
                                style={{ backgroundColor: `${design.primaryColor}15`, color: design.primaryColor, borderColor: `${design.primaryColor}30` }}
                                id={`dish-card-add-btn-${prod.id}`}
                              >
                                <Plus className="w-4 h-4" />
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Product Image preview */}
                        {design.showImages && prod.image && (
                          <div className="w-24 h-24 shrink-0 m-3 rounded-xl overflow-hidden bg-graphite-100 border border-graphite-100" id={`dish-card-image-frame-${prod.id}`}>
                            <img 
                              src={prod.image} 
                              alt={prod.name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                              id={`dish-card-image-file-${prod.id}`}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </>
        ) : (
          /* Table Reservation Form view */
          <div className="bg-white border border-graphite-100 rounded-3xl p-5 shadow-sm" id="mobile-reservation-form-container">
            <h3 className="text-base font-bold font-menu text-graphite-900 mb-1" id="mobile-res-title">Book a Table</h3>
            <p className="text-xs text-graphite-600 mb-4" id="mobile-res-sub">Reserve your dining experience at L'Étoile Brasserie instantly. No credit card required.</p>
            
            {resSuccess ? (
              <div className="text-center py-8" id="mobile-res-success-view">
                <div className="w-12 h-12 bg-malachite-100 text-malachite-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-bold text-graphite-900 mb-1">Reservation Submitted!</h4>
                <p className="text-xs text-graphite-600 mb-4">We sent a verification SMS to your device. Looking forward to hosting you!</p>
                <button 
                  onClick={() => { setResSuccess(false); setResName(''); }}
                  className="w-full bg-malachite-600 hover:bg-malachite-700 text-white text-xs font-bold py-2 px-4 rounded-xl transition-all"
                  id="mobile-res-btn-back"
                >
                  Book Another Table
                </button>
              </div>
            ) : (
              <form onSubmit={handleReservationSubmitForm} className="space-y-3.5" id="mobile-res-form">
                <div>
                  <label className="block text-[10px] font-bold text-graphite-600 uppercase tracking-wider mb-1">Full Name</label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-graphite-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input 
                      type="text" 
                      placeholder="e.g. Lucas Miller"
                      value={resName}
                      onChange={(e) => setResName(e.target.value)}
                      required
                      className="w-full bg-graphite-25 text-xs border border-graphite-200 pl-9 pr-3 py-2 rounded-xl focus:outline-none focus:border-malachite-600"
                      id="mobile-res-input-name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-graphite-600 uppercase tracking-wider mb-1">Email</label>
                    <input 
                      type="email" 
                      placeholder="e.g. lucas@mail.com"
                      value={resEmail}
                      onChange={(e) => setResEmail(e.target.value)}
                      required
                      className="w-full bg-graphite-25 text-xs border border-graphite-200 px-3 py-2 rounded-xl focus:outline-none focus:border-malachite-600"
                      id="mobile-res-input-email"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-graphite-600 uppercase tracking-wider mb-1">Phone Number</label>
                    <div className="relative">
                      <Phone className="w-3.5 h-3.5 text-graphite-400 absolute left-2.5 top-1/2 transform -translate-y-1/2" />
                      <input 
                        type="tel" 
                        placeholder="+1 (555) 012"
                        value={resPhone}
                        onChange={(e) => setResPhone(e.target.value)}
                        required
                        className="w-full bg-graphite-25 text-xs border border-graphite-200 pl-8 pr-3 py-2 rounded-xl focus:outline-none focus:border-malachite-600"
                        id="mobile-res-input-phone"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold text-graphite-600 uppercase tracking-wider mb-1">Guests</label>
                    <select 
                      value={resGuests}
                      onChange={(e) => setResGuests(Number(e.target.value))}
                      className="w-full bg-graphite-25 text-xs border border-graphite-200 px-2 py-2 rounded-xl focus:outline-none focus:border-malachite-600"
                      id="mobile-res-input-guests"
                    >
                      {[1,2,3,4,5,6,7,8,10].map(n => (
                        <option key={n} value={n}>{n} Guests</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-graphite-600 uppercase tracking-wider mb-1">Date</label>
                    <input 
                      type="date" 
                      value={resDate}
                      onChange={(e) => setResDate(e.target.value)}
                      required
                      className="w-full bg-graphite-25 text-xs border border-graphite-200 px-2 py-2 rounded-xl focus:outline-none focus:border-malachite-600"
                      id="mobile-res-input-date"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-graphite-600 uppercase tracking-wider mb-1">Time</label>
                    <input 
                      type="time" 
                      value={resTime}
                      onChange={(e) => setResTime(e.target.value)}
                      required
                      className="w-full bg-graphite-25 text-xs border border-graphite-200 px-2 py-2 rounded-xl focus:outline-none focus:border-malachite-600"
                      id="mobile-res-input-time"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-graphite-600 uppercase tracking-wider mb-1">Special Notes (Optional)</label>
                  <textarea 
                    placeholder="e.g. Highchair required, gluten allergy, window table request."
                    rows={2}
                    value={resNotes}
                    onChange={(e) => setResNotes(e.target.value)}
                    className="w-full bg-graphite-25 text-xs border border-graphite-200 p-3 rounded-xl focus:outline-none focus:border-malachite-600 resize-none"
                    id="mobile-res-input-notes"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full text-white text-xs font-bold py-3 px-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 mt-2 hover:opacity-90"
                  style={{ backgroundColor: design.primaryColor }}
                  id="mobile-res-btn-submit"
                >
                  <Calendar className="w-4 h-4" /> Book Reservation
                </button>
              </form>
            )}
          </div>
        )}
      </div>

      {/* Floating Bottom Cart Bar */}
      {cart.length > 0 && activeTab === 'menu' && (
        <div 
          onClick={() => { setIsCartOpen(true); setOrderSuccess(false); }}
          className="absolute bottom-4 left-4 right-4 p-3.5 rounded-full text-white flex items-center justify-between shadow-xl cursor-pointer transition-all z-40 transform hover:scale-[1.02] hover:opacity-95"
          style={{ backgroundColor: design.primaryColor }}
          id="mobile-floating-cart-bar"
        >
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold" id="mobile-cart-item-count">
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </div>
            <span className="text-xs font-bold">View Cart</span>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold" id="mobile-cart-float-subtotal">
            <span className="font-tabular">${cartSubtotal.toFixed(2)}</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      )}

      {/* DETAILED DISH ADD/CUSTOMIZE MODAL (BOTTOM DRAWER) */}
      {activeProduct && (
        <div className="absolute inset-0 bg-black/60 z-50 flex items-end justify-center transition-all" id="mobile-dish-detail-overlay">
          <div className="bg-white w-full rounded-t-[32px] max-h-[85%] overflow-y-auto flex flex-col p-5 shadow-2xl relative" id="mobile-dish-detail-drawer">
            {/* Close btn */}
            <button 
              onClick={() => setActiveProduct(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-graphite-100 flex items-center justify-center text-graphite-600 hover:text-graphite-950 hover:bg-graphite-200 transition-all"
              id="mobile-dish-detail-close-btn"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Dish image preview */}
            {activeProduct.image && (
              <div className="w-full h-40 rounded-2xl overflow-hidden mb-4 bg-graphite-50 border border-graphite-100 shrink-0" id="mobile-detail-image-box">
                <img 
                  src={activeProduct.image} 
                  alt={activeProduct.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  id="mobile-detail-image"
                />
              </div>
            )}

            <div className="shrink-0" id="mobile-detail-header">
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <h3 className="text-base font-bold font-menu text-graphite-900 leading-tight">{activeProduct.name}</h3>
                <span className="text-sm font-bold font-sans font-tabular shrink-0" style={{ color: design.primaryColor }}>
                  ${(activeProduct.discountPrice || activeProduct.price).toFixed(2)}
                </span>
              </div>
              <p className="text-xs text-graphite-600 font-sans leading-relaxed mb-4">{activeProduct.description}</p>
            </div>

            {/* Customization Details: Extras, Size, Prep time, Nutrition */}
            <div className="space-y-4 flex-1 text-left" id="mobile-detail-customizer">
              {/* Preparation time & Calories indicators */}
              <div className="grid grid-cols-2 gap-3 bg-graphite-50 p-3 rounded-2xl border border-graphite-100 shrink-0" id="mobile-detail-metrics">
                <div className="flex items-center gap-1.5 text-xs text-graphite-600">
                  <Clock className="w-4 h-4 shrink-0" style={{ color: design.primaryColor }} />
                  <span>Prep: <strong>{activeProduct.preparationTime}</strong></span>
                </div>
                {activeProduct.nutritionalInfo && (
                  <div className="flex items-center gap-1.5 text-xs text-graphite-600">
                    <Info className="w-4 h-4 text-brass-600 shrink-0" />
                    <span>Cal: <strong>{activeProduct.nutritionalInfo.calories} kcal</strong></span>
                  </div>
                )}
              </div>

              {/* Sizes Selection */}
              <div className="shrink-0" id="mobile-size-selection">
                <h4 className="text-xs font-bold text-graphite-900 mb-2 uppercase tracking-wider">Select Size</h4>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => setSelectedSize('Regular')}
                    className="p-3 rounded-xl border text-xs font-semibold text-center transition-all flex items-center justify-between"
                    style={selectedSize === 'Regular' ? { backgroundColor: `${design.primaryColor}15`, borderColor: design.primaryColor, color: design.primaryColor } : { backgroundColor: '#fff', borderColor: '#e2e8f0', color: '#475569' }}
                  >
                    <span>Regular</span>
                    <span className="font-tabular">Included</span>
                  </button>
                  <button 
                    onClick={() => setSelectedSize('Large')}
                    className="p-3 rounded-xl border text-xs font-semibold text-center transition-all flex items-center justify-between"
                    style={selectedSize === 'Large' ? { backgroundColor: `${design.primaryColor}15`, borderColor: design.primaryColor, color: design.primaryColor } : { backgroundColor: '#fff', borderColor: '#e2e8f0', color: '#475569' }}
                  >
                    <span>Large</span>
                    <span className="text-[10px] font-bold font-tabular" style={{ color: design.primaryColor }}>+$2.50</span>
                  </button>
                </div>
              </div>

              {/* Extras modifications */}
              <div className="shrink-0" id="mobile-extras-selection">
                <h4 className="text-xs font-bold text-graphite-900 mb-2 uppercase tracking-wider">Add extras</h4>
                <div className="space-y-2">
                  {EXTRAS_CONFIG.map(extra => {
                    const isChecked = selectedExtras.includes(extra.name);
                    return (
                      <div 
                        key={extra.name}
                        onClick={() => toggleExtra(extra.name)}
                        className="p-3 rounded-xl border text-xs font-semibold flex items-center justify-between cursor-pointer transition-all"
                        style={isChecked ? { backgroundColor: `${design.primaryColor}10`, borderColor: design.primaryColor, color: design.primaryColor } : { backgroundColor: '#fff', borderColor: '#e2e8f0', color: '#475569' }}
                      >
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-4 h-4 rounded border flex items-center justify-center transition-all text-white"
                            style={isChecked ? { backgroundColor: design.primaryColor, borderColor: design.primaryColor } : { borderColor: '#d1d5db', backgroundColor: '#fff' }}
                          >
                            {isChecked && <Check className="w-3 h-3" />}
                          </div>
                          <span>{extra.name}</span>
                        </div>
                        <span className="text-[10px] text-graphite-500 font-bold font-tabular">+$ {extra.price.toFixed(2)}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Special Instructions Notes */}
              <div className="shrink-0" id="mobile-notes-selection">
                <h4 className="text-xs font-bold text-graphite-900 mb-2 uppercase tracking-wider">Special Requests</h4>
                <input 
                  type="text" 
                  placeholder="e.g. Sauce on side, no onions, extra toasted..."
                  value={itemNotes}
                  onChange={(e) => setItemNotes(e.target.value)}
                  className="w-full bg-graphite-25 text-xs border border-graphite-200 p-3 rounded-xl focus:outline-none focus:border-malachite-600"
                  id="mobile-detail-notes-input"
                />
              </div>

              {/* Add to Cart checkout btn */}
              <button
                onClick={handleAddToCart}
                className="w-full text-white font-bold py-3.5 px-4 rounded-xl transition-all shadow-lg flex items-center justify-between text-xs mt-4 shrink-0 hover:opacity-90"
                style={{ backgroundColor: design.primaryColor }}
                id="mobile-add-cart-confirm-btn"
              >
                <span>Add to Cart</span>
                <span className="font-tabular font-bold">${calculatedActivePrice.toFixed(2)}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FULL SHOPPING CART & INTEGRATED CHECKOUT DRAWER */}
      {isCartOpen && (
        <div className="absolute inset-0 bg-black/60 z-50 flex items-end justify-center" id="mobile-cart-overlay">
          <div className="bg-white w-full rounded-t-[32px] max-h-[90%] overflow-y-auto flex flex-col p-5 shadow-2xl relative" id="mobile-cart-drawer">
            {/* Header close */}
            <button 
              onClick={() => setIsCartOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-graphite-100 flex items-center justify-center text-graphite-600 hover:text-graphite-950 hover:bg-graphite-200 transition-all"
              id="mobile-cart-close-btn"
            >
              <X className="w-4 h-4" />
            </button>

            {orderSuccess ? (
              <div className="text-center py-10" id="mobile-checkout-success-view">
                <div className="w-14 h-14 bg-malachite-100 text-malachite-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow">
                  <Check className="w-8 h-8" />
                </div>
                <h4 className="text-base font-bold text-graphite-900 mb-1">Order Sent to Kitchen!</h4>
                <p className="text-xs text-graphite-600 mb-6 px-4">Your order has been compiled and printed instantly at Table 4. Chef is on it!</p>
                <button 
                  onClick={() => { setIsCartOpen(false); setOrderSuccess(false); }}
                  className="w-full bg-malachite-600 hover:bg-malachite-700 text-white text-xs font-bold py-3 rounded-xl transition-all"
                  id="mobile-checkout-btn-finish"
                >
                  Order More Food
                </button>
              </div>
            ) : (
              <div className="space-y-5 text-left" id="mobile-checkout-interactive-form">
                <h3 className="text-base font-bold font-menu text-graphite-900 border-b border-graphite-100 pb-2 flex items-center gap-1.5 shrink-0">
                  <ShoppingBag className="w-4 h-4 text-malachite-600" /> Review Your Cart
                </h3>

                {cart.length === 0 ? (
                  <div className="text-center py-8" id="mobile-cart-review-empty">
                    <p className="text-xs text-graphite-400">Your cart is currently empty.</p>
                  </div>
                ) : (
                  <>
                    {/* Cart Items List */}
                    <div className="space-y-3 max-h-[160px] overflow-y-auto pr-1 shrink-0 divide-y divide-graphite-100" id="mobile-cart-items-list">
                      {cart.map(item => {
                        let itemPrice = item.product.discountPrice || item.product.price;
                        if (item.customizations?.includes('Size: Large')) itemPrice += 2.50;
                        item.customizations?.forEach(cust => {
                          const match = EXTRAS_CONFIG.find(e => cust.includes(e.name));
                          if (match) itemPrice += match.price;
                        });

                        return (
                          <div key={item.id} className="flex justify-between items-start pt-2 first:pt-0" id={`cart-row-${item.id}`}>
                            <div className="min-w-0 flex-1 pr-3">
                              <h5 className="text-xs font-bold text-graphite-900 leading-tight">{item.product.name}</h5>
                              <div className="text-[10px] text-graphite-500 font-sans mt-0.5 space-y-0.2">
                                {item.customizations?.map(cust => (
                                  <div key={cust}>• {cust}</div>
                                ))}
                                {item.notes && <div className="text-[#107F7B] italic">"{item.notes}"</div>}
                              </div>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                              <div className="flex items-center gap-1.5 bg-graphite-100 px-2 py-1 rounded-lg">
                                <button onClick={() => updateCartQuantity(item.id, -1)} className="p-0.5 hover:bg-graphite-200 rounded">
                                  <Minus className="w-3 h-3 text-graphite-600" />
                                </button>
                                <span className="text-xs font-bold text-graphite-900 min-w-4 text-center font-tabular">{item.quantity}</span>
                                <button onClick={() => updateCartQuantity(item.id, 1)} className="p-0.5 hover:bg-graphite-200 rounded">
                                  <Plus className="w-3 h-3 text-graphite-600" />
                                </button>
                              </div>
                              <span className="text-xs font-bold text-graphite-900 font-tabular min-w-14 text-right">
                                ${(itemPrice * item.quantity).toFixed(2)}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Order Type Selection */}
                    <div className="shrink-0" id="mobile-checkout-type-options">
                      <h4 className="text-xs font-bold text-graphite-900 mb-2 uppercase tracking-wider">Order Options</h4>
                      <div className="grid grid-cols-3 gap-2">
                        {(['dine-in', 'pickup', 'delivery'] as OrderType[]).map(type => (
                          <button
                            key={type}
                            onClick={() => setOrderType(type)}
                            className="p-2 rounded-xl border text-[11px] font-semibold text-center transition-all capitalize"
                            style={orderType === type ? { backgroundColor: `${design.primaryColor}15`, borderColor: design.primaryColor, color: design.primaryColor } : { backgroundColor: '#fff', borderColor: '#e2e8f0', color: '#475569' }}
                          >
                            {type.replace('-', ' ')}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Conditional Checkout details */}
                    <div className="space-y-3 bg-graphite-50 p-3 rounded-2xl border border-graphite-100 shrink-0" id="mobile-checkout-fields">
                      {orderType === 'dine-in' && (
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[9px] font-bold text-graphite-500 uppercase tracking-wider mb-1">Your Table</label>
                            <input 
                              type="text" 
                              value={tableNum}
                              onChange={(e) => setTableNum(e.target.value)}
                              className="w-full bg-white text-xs border border-graphite-200 px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-malachite-600"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-graphite-500 uppercase tracking-wider mb-1">Your Name</label>
                            <input 
                              type="text" 
                              placeholder="e.g. Lucas M."
                              value={customerName}
                              onChange={(e) => setCustomerName(e.target.value)}
                              className="w-full bg-white text-xs border border-graphite-200 px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-malachite-600"
                            />
                          </div>
                        </div>
                      )}

                      {orderType === 'pickup' && (
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[9px] font-bold text-graphite-500 uppercase tracking-wider mb-1">Your Name</label>
                            <input 
                              type="text" 
                              placeholder="e.g. Lucas"
                              value={customerName}
                              onChange={(e) => setCustomerName(e.target.value)}
                              required
                              className="w-full bg-white text-xs border border-graphite-200 px-2.5 py-1.5 rounded-lg focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-graphite-500 uppercase tracking-wider mb-1">Phone number</label>
                            <input 
                              type="tel" 
                              placeholder="SMS Status Alert"
                              value={customerPhone}
                              onChange={(e) => setCustomerPhone(e.target.value)}
                              className="w-full bg-white text-xs border border-graphite-200 px-2.5 py-1.5 rounded-lg focus:outline-none"
                            />
                          </div>
                        </div>
                      )}

                      {orderType === 'delivery' && (
                        <div className="space-y-2">
                          <div className="grid grid-cols-2 gap-2">
                            <input 
                              type="text" 
                              placeholder="Recipient Name"
                              value={customerName}
                              onChange={(e) => setCustomerName(e.target.value)}
                              required
                              className="w-full bg-white text-xs border border-graphite-200 px-2.5 py-1.5 rounded-lg focus:outline-none"
                            />
                            <input 
                              type="tel" 
                              placeholder="Recipient Phone"
                              value={customerPhone}
                              onChange={(e) => setCustomerPhone(e.target.value)}
                              required
                              className="w-full bg-white text-xs border border-graphite-200 px-2.5 py-1.5 rounded-lg focus:outline-none"
                            />
                          </div>
                          <input 
                            type="text" 
                            placeholder="Full Delivery Address"
                            value={customerAddress}
                            onChange={(e) => setCustomerAddress(e.target.value)}
                            required
                            className="w-full bg-white text-xs border border-graphite-200 px-2.5 py-1.5 rounded-lg focus:outline-none"
                          />
                        </div>
                      )}
                    </div>

                    {/* Integrated Tips Modifier */}
                    <div className="shrink-0 animate-fade-in" id="mobile-checkout-tips">
                      <h4 className="text-xs font-bold text-graphite-900 mb-2 uppercase tracking-wider flex justify-between">
                        <span>Select Tip</span>
                        <span className="text-[10px] font-bold font-tabular" style={{ color: design.primaryColor }}>${tipAmount.toFixed(2)}</span>
                      </h4>
                      <div className="grid grid-cols-4 gap-1.5">
                        {[0, 10, 15, 20].map(percent => (
                          <button
                            key={percent}
                            onClick={() => setTipPercent(percent)}
                            className="p-1.5 rounded-lg border text-[10px] font-bold text-center transition-all"
                            style={tipPercent === percent ? { backgroundColor: `${design.primaryColor}15`, borderColor: design.primaryColor, color: design.primaryColor } : { backgroundColor: '#fff', borderColor: '#e2e8f0', color: '#475569' }}
                          >
                            {percent === 0 ? 'No Tip' : `${percent}%`}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Coupon Promo codes */}
                    <div className="flex gap-2 shrink-0" id="mobile-checkout-promo">
                      <input 
                        type="text" 
                        placeholder="ENTER COUPON CODE"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        disabled={couponApplied}
                        className="flex-1 bg-graphite-25 text-xs border border-graphite-200 px-3 py-2 rounded-xl focus:outline-none placeholder:text-[10px]"
                      />
                      <button 
                        onClick={handleApplyCoupon}
                        disabled={couponApplied || !couponCode}
                        className="bg-graphite-900 hover:bg-graphite-850 text-white text-[10px] uppercase tracking-widest font-bold px-4 py-2 rounded-xl disabled:opacity-50"
                      >
                        {couponApplied ? 'Applied' : 'Apply'}
                      </button>
                    </div>

                    {/* Checkout Billing details */}
                    <div className="border-t border-graphite-100 pt-3 text-xs space-y-1 text-graphite-600 shrink-0 font-sans" id="mobile-checkout-receipt">
                      <div className="flex justify-between font-tabular">
                        <span>Items Subtotal</span>
                        <span>${cartSubtotal.toFixed(2)}</span>
                      </div>
                      {couponApplied && (
                        <div className="flex justify-between text-success-700 font-bold font-tabular">
                          <span>Discount (Coupon)</span>
                          <span>-${discountAmount.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between font-tabular">
                        <span>Service Charge</span>
                        <span>${serviceCharge.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between font-tabular">
                        <span>Gratuity Tip ({tipPercent}%)</span>
                        <span>${tipAmount.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between font-bold text-graphite-900 text-sm border-t border-dashed border-graphite-200 pt-2 mt-2 font-tabular">
                        <span>Order Total</span>
                        <span className="font-bold" style={{ color: design.primaryColor }}>${cartTotal.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Pay & Confirm Primary CTA */}
                    <button
                      onClick={handleCheckoutSubmit}
                      className="w-full text-white font-bold py-3.5 px-4 rounded-xl transition-all shadow-xl flex items-center justify-between text-xs mt-3 shrink-0 hover:opacity-90"
                      style={{ backgroundColor: design.primaryColor }}
                      id="mobile-pay-confirm-btn"
                    >
                      <span className="flex items-center gap-1.5"><CreditCard className="w-4 h-4" /> Place Order ({orderType.replace('-', ' ')})</span>
                      <span className="font-tabular font-bold">${cartTotal.toFixed(2)}</span>
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
