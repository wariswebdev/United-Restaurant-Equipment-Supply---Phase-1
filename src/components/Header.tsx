import React, { useState } from 'react';
import { MapPin, Phone, User, ShoppingBag, Search, FileText, ChevronDown } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  searchTerm: string;
  onSearchChange: (val: string) => void;
  onCategorySelect: (category: 'all' | 'refrigeration' | 'cooking' | 'prep' | 'warewashing' | 'smallwares') => void;
  activeCategory: string;
  onScrollToQuote: () => void;
  onScrollToInventory: () => void;
}

export default function Header({
  cartCount,
  onCartClick,
  searchTerm,
  onSearchChange,
  onCategorySelect,
  activeCategory,
  onScrollToQuote,
  onScrollToInventory
}: HeaderProps) {
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);

  const categories = [
    { id: 'all', label: 'ALL EQUIPMENT' },
    { id: 'refrigeration', label: 'REFRIGERATION' },
    { id: 'cooking', label: 'COOKING EQUIPMENT' },
    { id: 'prep', label: 'FOOD PREP' },
    { id: 'warewashing', label: 'WAREWASHING' },
    { id: 'smallwares', label: 'SMALLWARES' }
  ];

  return (
    <header className="w-full sticky top-0 z-50 shadow-md bg-white border-b border-steel-light">
      {/* 1. Top Micro-Bar (Utility Header) */}
      <div className="bg-navy-dark text-white text-xs py-2 px-4 md:px-8 flex justify-between items-center border-b border-navy-deep font-sans">
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1 text-slate-300 font-medium tracking-wide">
            <MapPin className="w-3.5 h-3.5 text-safety-amber" />
            Serving Nationwide
          </span>
          <span className="hidden sm:inline-block h-3 w-px bg-slate-600"></span>
          <a href="tel:18005558737" className="flex items-center gap-1 hover:text-safety-amber transition-colors font-semibold tracking-wider">
            <Phone className="w-3.5 h-3.5 text-safety-amber" />
            CALL TOLL-FREE: 1-800-555-UREQ
          </a>
        </div>
        <div className="flex items-center gap-5">
          <button className="hover:text-safety-amber transition-colors text-slate-300 hidden sm:flex items-center gap-1 font-medium">
            <Truck className="w-3.5 h-3.5" />
            Track Order
          </button>
          <span className="hidden sm:inline-block h-3 w-px bg-slate-600"></span>
          <button className="hover:text-safety-amber transition-colors flex items-center gap-1 font-medium text-slate-300">
            <User className="w-3.5 h-3.5 text-steel-muted" />
            Customer Portal Log-In
          </button>
          <span className="h-3 w-px bg-slate-600"></span>
          <button 
            onClick={onScrollToQuote}
            className="text-safety-amber hover:text-white transition-colors font-bold uppercase tracking-wider flex items-center gap-1"
          >
            <FileText className="w-3.5 h-3.5" />
            Request a Quote
          </button>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <div className="bg-white py-4 px-4 md:px-8 flex flex-col lg:flex-row justify-between items-center gap-4">
        {/* Left Side: Industrial Logo */}
        <div className="flex items-center justify-between w-full lg:w-auto">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onCategorySelect('all')}>
            <div className="bg-navy-dark text-white p-2.5 rounded-sm border border-steel-muted flex items-center justify-center shadow-inner">
              {/* Custom Shield-like Accent icon using absolute markup */}
              <svg className="w-6 h-6 text-safety-amber" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            <div className="leading-tight">
              <span className="block font-display font-black text-lg md:text-xl text-navy-dark tracking-tight leading-none">UNITED RESTAURANT</span>
              <span className="block text-xs font-bold text-steel-muted uppercase tracking-[0.2em] leading-none mt-1">Equipment & Supply</span>
            </div>
          </div>

          {/* Cart Icon Mobile Only */}
          <button 
            onClick={onCartClick} 
            className="lg:hidden relative p-2.5 bg-slate-100 hover:bg-slate-200 text-navy-dark rounded-full transition-all"
            aria-label="Quote Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-safety-amber text-white text-[10px] font-black rounded-full w-5 h-5 flex items-center justify-center border-2 border-white animate-bounce">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Center: Smart Search Bar */}
        <div className="w-full lg:max-w-md xl:max-w-xl relative flex items-center">
          <div className="absolute left-3.5 text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search by equipment type, brand, or model #... (e.g. Vulcan, T-23)"
            value={searchTerm}
            onChange={(e) => {
              onSearchChange(e.target.value);
              // Auto scroll to inventory when user types
              onScrollToInventory();
            }}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-md focus:border-navy-deep focus:ring-1 focus:ring-navy-deep text-sm font-medium transition-all shadow-sm"
          />
          {searchTerm && (
            <button 
              onClick={() => onSearchChange('')} 
              className="absolute right-3.5 bg-slate-200 hover:bg-slate-300 text-slate-600 rounded-full text-xs p-1 font-bold transition-all"
            >
              clear
            </button>
          )}
        </div>

        {/* Right: Desktop Quote Cart Action button */}
        <button 
          onClick={onCartClick}
          className="hidden lg:flex items-center gap-3.5 px-5 py-2.5 bg-navy-dark hover:bg-navy-deep text-white rounded-md font-bold text-sm transition-all shadow-sm group border-b-2 border-slate-800"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 text-slate-200 group-hover:scale-110 transition-transform" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-safety-amber text-white text-[9px] font-extrabold rounded-full px-1.5 py-0.5 border border-white animate-pulse">
                {cartCount}
              </span>
            )}
          </div>
          <div className="text-left">
            <span className="block text-[10px] font-semibold text-slate-300 uppercase tracking-wider leading-none">Quote Cart</span>
            <span className="block font-mono text-[11px] text-safety-amber font-semibold leading-none mt-0.5">
              {cartCount === 0 ? 'Empty Cart' : `${cartCount} ${cartCount === 1 ? 'Item' : 'Items'} Selected`}
            </span>
          </div>
        </button>
      </div>

      {/* 3. Category Bar Navigation */}
      <div className="bg-ice-blue border-t border-slate-200 px-4 md:px-8 flex justify-center lg:justify-start overflow-x-auto whitespace-nowrap scrollbar-none font-sans">
        <div className="flex w-full max-w-7xl mx-auto py-1 justify-between items-center">
          <div className="flex gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    onCategorySelect(cat.id as any);
                    onScrollToInventory();
                  }}
                  className={`px-4 py-3 text-xs font-bold tracking-wider transition-all border-b-2 uppercase ${
                    isActive
                      ? 'border-safety-amber text-navy-dark font-extrabold bg-white shadow-sm'
                      : 'border-transparent text-slate-600 hover:text-navy-dark hover:bg-slate-100'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
          <span className="hidden xl:inline-block text-[11px] font-extrabold text-navy-dark/70 tracking-widest bg-white py-1.5 px-3 rounded border border-slate-200/50 shadow-xs">
            ⚡ INDUSTRIAL-GRADE LIFETIME SUPPORT
          </span>
        </div>
      </div>
    </header>
  );
}

// Inline helper components for the header trigger so we don't depend on complex sub-imports
function Truck({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1a1 1 0 001-1V9a1 1 0 011-1h3m-4 5h5m0 0L21 9m0 0H18v3" />
    </svg>
  );
}
