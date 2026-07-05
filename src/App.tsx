/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Layers, QrCode, TrendingUp, Sparkles, Globe, Monitor, PhoneCall, 
  HelpCircle, Link2, CheckCircle, Database, Printer, Info
} from 'lucide-react';
import { useMenuStore } from './store';
import BlueprintView from './components/BlueprintView';
import DashboardView from './components/DashboardView';
import MobileMenuSimulator from './components/MobileMenuSimulator';
import Logo from './components/Logo';

export default function App() {
  const { 
    categories, 
    products, 
    design, 
    activeView, 
    setActiveView, 
    submitOrder, 
    addReservation 
  } = useMenuStore();

  const handleCopySubdomain = () => {
    navigator.clipboard.writeText('https://letoile.dynamicmenu.co');
    alert('Tenant subdomain copied to clipboard! In production, this maps to your custom domains via Cloudflare SaaS SSL routing.');
  };

  return (
    <div className="w-screen h-screen flex flex-col bg-slate-100 text-slate-900 antialiased overflow-hidden select-none font-sans" id="app-root">
      
      {/* Dynamic SaaS Application Global Header */}
      <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0 z-30 shadow-sm" id="global-header">
        {/* Left Side: Brand & Subdomain Badge */}
        <div className="flex items-center gap-4" id="header-brand-block">
          <div className="flex items-center gap-2" id="header-logo-title">
            <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center shadow-sm" id="header-brand-logo-container">
              <Logo size={24} color="#f59e0b" />
            </div>
            <div>
              <h1 className="text-sm font-black font-display tracking-tight text-slate-900 leading-tight">DynamicMenu</h1>
              <p className="text-[10px] text-slate-500 font-sans leading-none mt-0.5">Enterprise Multi-Tenant SaaS</p>
            </div>
          </div>

          {/* Connected Tenant Subdomain routing chip */}
          <div 
            onClick={handleCopySubdomain}
            className="hidden md:flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-full text-[10px] font-semibold text-slate-600 cursor-pointer transition-all shadow-sm"
            title="Click to copy restaurant public URL"
            id="tenant-subdomain-chip"
          >
            <Globe className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            <span className="font-mono">letoile.dynamicmenu.co</span>
            <Link2 className="w-3 h-3 text-slate-400" />
          </div>
        </div>

        {/* Middle Navigation: Platform Mode selectors */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200" id="header-navigation-switches">
          <button
            onClick={() => setActiveView('dashboard')}
            className={`flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${activeView !== 'blueprint' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            id="nav-btn-merchant"
          >
            <Monitor className="w-4 h-4 text-amber-400" /> Merchant Platform
          </button>
          <button
            onClick={() => setActiveView('blueprint')}
            className={`flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${activeView === 'blueprint' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            id="nav-btn-blueprint"
          >
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" /> Architecture Blueprint (20 Specs)
          </button>
        </div>

        {/* Right Side: Environment Status telemetry */}
        <div className="hidden lg:flex items-center gap-4" id="header-telemetry-block">
          <div className="flex items-center gap-3 border-r border-slate-200 pr-4" id="telemetry-status-dots">
            <span className="flex items-center gap-1 text-[10px] font-bold text-green-700">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span> Live Simulated
            </span>
            <span className="flex items-center gap-1 text-[10px] font-semibold text-slate-500">
              <Printer className="w-3.5 h-3.5" /> KDS Printer Online
            </span>
            <span className="flex items-center gap-1 text-[10px] font-semibold text-slate-500">
              <Database className="w-3.5 h-3.5" /> DB Connected
            </span>
          </div>

          <a 
            href="#architecture" 
            onClick={() => setActiveView('blueprint')}
            className="text-slate-400 hover:text-slate-900 transition-all"
            title="Read Technical Architecture Docs"
            id="help-docs-link"
          >
            <HelpCircle className="w-5 h-5" />
          </a>
        </div>
      </header>

      {/* Primary Viewport Layout */}
      <div className="flex-1 flex overflow-hidden relative" id="main-viewport">
        
        {activeView === 'blueprint' ? (
          /* FULL SCREEN COMPLIANCE SPECIFICATIONS */
          <div className="flex-1 h-full overflow-hidden flex flex-col" id="blueprint-fullscreen-container">
            <BlueprintView />
          </div>
        ) : (
          /* SPLIT SCREEN: OPERATOR PLATFORM & LIVE CUSTOMER PREVIEW */
          <div className="flex-1 flex overflow-hidden w-full h-full" id="split-screen-container">
            
            {/* Left side: Merchant Operator Control Panel (62% desktop width) */}
            <div className="flex-1 h-full overflow-hidden flex flex-col border-r border-slate-200" id="merchant-control-pane">
              <DashboardView />
            </div>

            {/* Right side: iPhone Tableside Simulator column (38% desktop width) */}
            <div className="w-[430px] h-full shrink-0 bg-slate-50 border-l border-slate-200 flex flex-col items-center justify-center p-4 relative overflow-hidden" id="tableside-simulator-pane">
              
              {/* Overlay Background Ambient Glow */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-amber-100/10 blur-[100px] pointer-events-none z-0"></div>

              {/* Float helper title */}
              <div className="text-center mb-3.5 z-10 select-none max-w-[340px]" id="simulator-header-instructions">
                <span className="px-2 py-0.5 text-[9px] font-bold tracking-widest uppercase bg-white border border-slate-200 text-slate-500 rounded-full shadow-sm flex items-center gap-1 mx-auto w-fit">
                  <Info className="w-3 h-3 text-amber-500" /> Tableside Guest View
                </span>
                <p className="text-[10px] text-slate-500 font-sans mt-1 leading-normal">
                  Simulating a diner scanning <strong>Table 4</strong> QR code. Adding dishes or booking tables feeds directly back to the active KDS kitchen monitor in real-time!
                </p>
              </div>

              {/* Elegant physical iPhone frame wrapping simulator */}
              <div className="relative z-10 shrink-0 shadow-2xl" id="simulator-wrapper">
                <MobileMenuSimulator 
                  categories={categories}
                  products={products}
                  design={design}
                  onOrderSubmit={submitOrder}
                  onReservationSubmit={addReservation}
                />
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
