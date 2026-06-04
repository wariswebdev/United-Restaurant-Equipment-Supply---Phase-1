import React, { useState } from 'react';
import { Shield, Hammer, ClipboardList, Info, ShoppingCart, Check, AlertCircle } from 'lucide-react';
import { EquipmentItem } from '../types';
import { EQUIPMENT_ITEMS, BRANDS } from '../data';

interface CategoryGridProps {
  searchTerm: string;
  selectedCategory: string;
  selectedIndustryId: string | null;
  onSelectCategory: (category: 'all' | 'refrigeration' | 'cooking' | 'prep' | 'warewashing' | 'smallwares') => void;
  onAddToCart: (item: EquipmentItem, qty: number) => void;
  cartItems: { [key: string]: number };
}

export default function CategoryGrid({
  searchTerm,
  selectedCategory,
  selectedIndustryId,
  onSelectCategory,
  onAddToCart,
  cartItems
}: CategoryGridProps) {
  const [selectedProductDetails, setSelectedProductDetails] = useState<EquipmentItem | null>(null);
  const [qtyToAdd, setQtyToAdd] = useState<{ [key: string]: number }>({});

  const categoryCards = [
    {
      id: 'refrigeration',
      title: 'Commercial Refrigerators & Freezers',
      count: '32 Items Available',
      iconText: '❄️',
      colorClass: 'hover:border-blue-500'
    },
    {
      id: 'cooking',
      title: 'Ranges, Ovens, & Fryers',
      count: '41 Items Available',
      iconText: '🔥',
      colorClass: 'hover:border-orange-500'
    },
    {
      id: 'prep',
      title: 'Stainless Work Tables & Sinks',
      count: '18 Items Available',
      iconText: '🧱',
      colorClass: 'hover:border-slate-500'
    },
    {
      id: 'warewashing',
      title: 'Commercial Dishwashers',
      count: '12 Items Available',
      iconText: '🫧',
      colorClass: 'hover:border-teal-500'
    },
    {
      id: 'refrigeration', // Ice machines are also mapped to refrigeration or we flag them
      specialFilter: 'ice',
      title: 'Ice Machines',
      count: '15 Items Available',
      iconText: '🧊',
      colorClass: 'hover:border-sky-500'
    },
    {
      id: 'prep', // Food processors / mixers are mapped to prep
      specialFilter: 'processors',
      title: 'Food Processors & Mixers',
      count: '24 Items Available',
      iconText: '🔌',
      colorClass: 'hover:border-indigo-500'
    }
  ];

  // Helper to filter down the inventory items
  const filteredProducts = EQUIPMENT_ITEMS.filter((item) => {
    // 1. Text Search Filter
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      const matchText = (item.name + ' ' + item.brand + ' ' + item.modelNumber + ' ' + item.description + ' ' + item.category).toLowerCase();
      if (!matchText.includes(q)) return false;
    }

    // 2. Main Category Filter
    if (selectedCategory !== 'all' && item.category !== selectedCategory) {
      return false;
    }

    // 3. Industry Curated Pre-Mappings
    if (selectedIndustryId) {
      if (selectedIndustryId === 'restaurants') {
        // High capacity cooking, reach ins, standard processors
        return ['ref-01', 'ref-03', 'cook-01', 'cook-02', 'prep-01', 'prep-02', 'ware-01'].includes(item.id);
      }
      if (selectedIndustryId === 'ghost-kitchens') {
        // Space efficiency, rapid frying, fast process
        return ['ref-02', 'cook-03', 'prep-01', 'prep-03', 'ware-01', 'small-01'].includes(item.id);
      }
      if (selectedIndustryId === 'institutional') {
        // Double deck ovens, planetary massive mixer, heavy sinks, door-type monster washer
        return ['ref-01', 'ref-03', 'cook-02', 'prep-02', 'prep-03', 'ware-02'].includes(item.id);
      }
      if (selectedIndustryId === 'bars-breweries') {
        // Under-counters, high dice cube yields, rapid glassware under-counters, smallware pans
        return ['ref-02', 'ref-03', 'ware-01', 'small-01', 'small-02'].includes(item.id);
      }
    }

    return true;
  });

  const handleQtyChange = (itemId: string, change: number) => {
    const currentVal = qtyToAdd[itemId] || 1;
    const newVal = Math.max(1, currentVal + change);
    setQtyToAdd({ ...qtyToAdd, [itemId]: newVal });
  };

  const currentQtyFor = (itemId: string) => {
    return qtyToAdd[itemId] || 1;
  };

  return (
    <section id="inventory-grid" className="w-full bg-slate-50 py-16 px-4 md:px-8 border-b border-slate-200">
      <div className="max-w-7xl mx-auto">
        
        {/* SECTION HEADER: Category Grid (6-Columns, Clean Rectangles) */}
        <div className="text-center mb-10">
          <span className="text-xs font-black text-[#F26419] uppercase tracking-[0.2em] block mb-2">
            🕋 EXCLUSIVE SHOWROOM DIRECTORY
          </span>
          <h2 className="font-display font-black text-3xl md:text-4xl text-navy-dark tracking-tight">
            Featured Categories & Top Tier Brands
          </h2>
          <p className="text-slate-500 font-medium text-sm md:text-base mt-2 max-w-xl mx-auto">
            Browse through our premium, heavy-hitting B2B machinery. Click any clean category rectangle to instantly isolate matching inventory.
          </p>
        </div>

        {/* 6-Columns Category Selector Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {categoryCards.map((card, idx) => {
            const isSelected = selectedCategory === card.id;
            return (
              <button
                key={idx}
                onClick={() => onSelectCategory(card.id as any)}
                className={`p-5 rounded-md border-2 bg-white text-left transition-all hover:shadow-md cursor-pointer flex flex-col justify-between h-40 ${card.colorClass} ${
                  isSelected ? 'border-navy-dark ring-2 ring-navy-dark/15 shadow-inner' : 'border-slate-200'
                }`}
              >
                <div className="text-3xl filter saturate-100">{card.iconText}</div>
                <div className="mt-4">
                  <h4 className="font-display font-bold text-xs md:text-sm text-navy-dark leading-tight tracking-tight line-clamp-2">
                    {card.title}
                  </h4>
                  <span className="text-[10px] text-slate-400 font-bold block mt-1">
                    {card.count}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* BRAND TRUST LOOPING MARQUEE */}
        <div className="w-full bg-navy-dark text-white p-6 rounded-lg mb-16 overflow-hidden relative shadow-md">
          <div className="absolute top-0 bottom-0 left-0 w-16 bg-gradient-to-r from-navy-dark to-transparent z-10 pointer-events-none"></div>
          <div className="absolute top-0 bottom-0 right-0 w-16 bg-gradient-to-l from-navy-dark to-transparent z-10 pointer-events-none"></div>
          
          <div className="text-center md:text-left md:flex justify-between items-center border-b border-white/10 pb-4 mb-4">
            <span className="text-[11px] font-black tracking-widest text-[#F26419] uppercase">
              🛡️ AUTHORIZED MANUFACTURER RECOGNITIONS
            </span>
            <span className="hidden md:inline text-xs text-slate-300 font-mono">
              Certified full-factory parts & labor warranties active
            </span>
          </div>

          {/* Endless horizontal loop slider representation */}
          <div className="relative flex overflow-x-hidden py-3">
            <div className="animate-marquee whitespace-nowrap flex gap-12 text-sm font-black tracking-widest text-slate-300 font-mono">
              {BRANDS.map((brand, bIdx) => (
                <div key={bIdx} className="inline-flex items-center gap-2 hover:text-white transition-colors cursor-help group" title={`Original Facility: ${brand.origin}`}>
                  <span className="text-[#8DA9C4] font-sans">▪</span>
                  <span>{brand.logoText}</span>
                  <span className="text-[9px] font-bold text-safety-amber bg-white/10 px-1.5 py-0.5 rounded-xs ml-1">USA</span>
                </div>
              ))}
              {/* Duplicate loop for seamless infinite visual flow */}
              {BRANDS.map((brand, bIdx) => (
                <div key={`dup-${bIdx}`} className="inline-flex items-center gap-2 hover:text-white transition-colors cursor-help" title={`Original Facility: ${brand.origin}`}>
                  <span className="text-[#8DA9C4] font-sans">▪</span>
                  <span>{brand.logoText}</span>
                  <span className="text-[9px] font-bold text-safety-amber bg-white/10 px-1.5 py-0.5 rounded-xs ml-1">USA</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* INVENTORY CATALOG SPLIT GRID */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Side Info Rail */}
          <div className="w-full lg:w-1/4 bg-white p-6 rounded-lg border border-slate-200 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="font-display font-black text-navy-dark text-base uppercase tracking-tight">Showroom Filter</h3>
              <p className="text-slate-400 text-xs mt-1">Refine and lock specifications</p>
            </div>

            {/* Quick Filters */}
            <div className="space-y-2">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Select Category</span>
              <div className="flex flex-wrap lg:flex-col gap-1.5">
                {['all', 'refrigeration', 'cooking', 'prep', 'warewashing', 'smallwares'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => onSelectCategory(cat as any)}
                    className={`px-3 py-1.5 text-xs text-left font-bold capitalize rounded-md transition-all ${
                      selectedCategory === cat
                        ? 'bg-navy-dark text-white shadow-xs'
                        : 'text-slate-600 bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    {cat === 'all' ? 'All Inventory' : cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-3.5">
              <div className="flex items-center gap-2 text-xs text-slate-600 font-semibold">
                <Shield className="w-4 h-4 text-safety-amber shrink-0" />
                <span>OEM Authorized Direct Distributor</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600 font-semibold">
                <Hammer className="w-4 h-4 text-safety-amber shrink-0" />
                <span>Pre-Crated Freight Insured</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600 font-semibold">
                <ClipboardList className="w-4 h-4 text-safety-amber shrink-0" />
                <span>Revit CAD Models Available</span>
              </div>
            </div>
            
            <div className="bg-[#EEF4F8] p-4 rounded-md border border-sky-150">
              <span className="block text-xs font-black text-navy-dark uppercase tracking-wide">💡 B2B TIP</span>
              <p className="text-[11px] font-semibold text-slate-600 leading-relaxed mt-1">
                Add replacement hardware straight to your custom Cart. Your unified specs deck will auto-bundle when requesting an official corporate price matrix inquiry!
              </p>
            </div>
          </div>

          {/* MAIN PRODUCT CATALOG CONTAINER */}
          <div className="w-full lg:w-3/4 space-y-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-lg border border-slate-200 shadow-xs">
              <span className="text-xs font-bold text-slate-500">
                Found <strong className="text-navy-dark font-black">{filteredProducts.length}</strong> matching heavy units
              </span>
              <span className="text-xs font-semibold text-slate-400 font-mono">
                Showing {selectedCategory === 'all' ? 'Full Grid' : `Curated: ${selectedCategory}`}
              </span>
            </div>

            {/* Zero results state */}
            {filteredProducts.length === 0 && (
              <div className="bg-white p-12 text-center rounded-lg border border-slate-200 shadow-sm space-y-4">
                <span className="text-4xl">🔍</span>
                <h4 className="font-display font-black text-navy-dark text-lg">No Matching Hardware Located</h4>
                <p className="text-slate-500 text-sm max-w-sm mx-auto">
                  No products matched your exact search phrase or active industry parameters. Try resetting your active category or typing simpler terms.
                </p>
                <button
                  onClick={() => {
                    onSelectCategory('all');
                    onSelectCategory('all'); // Clear all
                  }}
                  className="px-4 py-2 bg-navy-dark text-white font-bold text-xs uppercase rounded-sm hover:bg-navy-deep transition-all"
                >
                  Reset Showroom View
                </button>
              </div>
            )}

            {/* PRODUCT CARD GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProducts.map((item) => {
                const totalInCart = cartItems[item.id] || 0;
                
                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col h-full"
                  >
                    {/* Upper cover visual */}
                    <div className="relative h-48 bg-slate-900 border-b border-slate-150 overflow-hidden">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover opacity-90 hover:scale-105 transition-all duration-500"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Top tags */}
                      <span className="absolute top-3 left-3 bg-navy-dark text-white text-[10px] font-mono px-2 py-0.5 font-bold tracking-wider uppercase rounded-xs">
                        {item.brand}
                      </span>

                      {/* Stock Check tag */}
                      <div className="absolute top-3 right-3">
                        {item.inStock ? (
                          <span className="bg-emerald-500/95 text-white text-[10px] font-bold tracking-wide px-2 py-0.5 rounded-xs">
                            ● In Stock - Ready to Crate
                          </span>
                        ) : (
                          <span className="bg-amber-500/95 text-white text-[10px] font-bold tracking-wide px-2 py-0.5 rounded-xs">
                            ● 4-Week Factory Lead
                          </span>
                        )}
                      </div>

                      {/* Monospace Model tag overlay */}
                      <div className="absolute bottom-3 left-3 bg-black/75 backdrop-blur-xs text-white text-[10px] font-mono px-2 py-1 rounded-sm border border-white/10">
                        {item.modelNumber}
                      </div>
                    </div>

                    {/* Card Content parameters */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      
                      <div className="space-y-2">
                        <span className="text-[10px] uppercase font-black text-steel-muted tracking-widest block leading-none">
                          {item.category}
                        </span>
                        <h3 className="font-display font-bold text-lg text-navy-dark tracking-tight leading-snug line-clamp-2">
                          {item.name}
                        </h3>
                        <p className="text-xs text-slate-500 font-medium leading-relaxed line-clamp-2">
                          {item.description}
                        </p>
                      </div>

                      {/* Quick Specification Deck */}
                      <div className="text-[11px] bg-slate-50 p-3 rounded border border-slate-150 font-mono text-slate-600 leading-normal space-y-1">
                        <div><strong className="text-navy-dark">DIM:</strong> {item.dimensions}</div>
                        <div><strong className="text-navy-dark">POWER:</strong> {item.power}</div>
                        <div><strong className="text-navy-dark">WARRANTY:</strong> {item.warranty}</div>
                      </div>

                      {/* Lower Actions Block */}
                      <div className="pt-4 border-t border-slate-100 flex flex-col space-y-3">
                        {/* Price Display */}
                        <div className="flex justify-between items-baseline">
                          <span className="text-xs font-semibold text-slate-400">United Suggested List:</span>
                          <span className="font-mono text-xl font-bold text-navy-dark tracking-tight">
                            ${item.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </div>

                        {/* Interactive Quoting Panel */}
                        <div className="flex items-center gap-2">
                          {/* Details Trigger */}
                          <button
                            onClick={() => setSelectedProductDetails(item)}
                            className="p-2.5 border border-slate-300 hover:bg-slate-50 text-slate-500 rounded-md transition-colors font-medium flex items-center justify-center gap-1.5 text-xs uppercase"
                            title="View Full Tech Specs Sheets"
                          >
                            <Info className="w-4 h-4" />
                            <span>Specs Sheet</span>
                          </button>

                          {/* Qty Selector controls */}
                          <div className="flex items-center border border-slate-300 rounded-md bg-white">
                            <button
                              onClick={() => handleQtyChange(item.id, -1)}
                              className="px-2.5 py-1.5 text-slate-500 hover:bg-slate-100 font-black text-xs h-full"
                            >
                              -
                            </button>
                            <span className="px-2.5 font-mono text-xs font-black text-navy-dark">
                              {currentQtyFor(item.id)}
                            </span>
                            <button
                              onClick={() => handleQtyChange(item.id, 1)}
                              className="px-2.5 py-1.5 text-slate-500 hover:bg-slate-100 font-black text-xs h-full"
                            >
                              +
                            </button>
                          </div>

                          {/* Quick Add To Quote */}
                          <button
                            onClick={() => {
                              onAddToCart(item, currentQtyFor(item.id));
                              // reset quantity counter for this item to 1
                              setQtyToAdd({ ...qtyToAdd, [item.id]: 1 });
                            }}
                            className="flex-1 py-2.5 bg-safety-amber hover:bg-[#D44A00] text-white font-bold text-xs uppercase tracking-wider rounded-md transition-all flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98]"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" />
                            <span>Add To Quote</span>
                          </button>
                        </div>

                        {/* Added Toast label */}
                        {totalInCart > 0 && (
                          <div className="bg-emerald-50 text-emerald-800 text-[10px] font-bold p-1.5 rounded-sm flex items-center gap-1.5 justify-center border border-emerald-200">
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span>{totalInCart} Curated active in Quote Cart</span>
                          </div>
                        )}

                      </div>

                    </div>

                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>

      {/* FULL DETAILED TECH SPECS MODAL SHEET (B2B Authority Detail) */}
      {selectedProductDetails && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-lg border-2 border-navy-dark shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-250">
            {/* Modal Cover banner */}
            <div className="bg-navy-dark text-white p-6 flex justify-between items-start border-b border-[#F26419] border-b-4">
              <div>
                <span className="text-[10px] font-mono text-slate-300 font-bold uppercase tracking-widest block">
                  {selectedProductDetails.brand} • ORIGINAL MANUFACTURE SPEC SHEET
                </span>
                <h3 className="font-display font-black text-xl md:text-2xl mt-1 tracking-tight">
                  Model No: {selectedProductDetails.modelNumber}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProductDetails(null)}
                className="bg-white/10 hover:bg-white/20 text-white rounded-full p-1.5 focus:outline-none transition-colors"
                aria-label="Close Specs Modal"
              >
                ✕
              </button>
            </div>

            {/* Modal Specifications container */}
            <div className="p-6 md:p-8 space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-4 rounded overflow-hidden border border-slate-200 aspect-video md:aspect-square">
                  <img
                    src={selectedProductDetails.imageUrl}
                    alt={selectedProductDetails.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="md:col-span-8 text-left space-y-3">
                  <span className="text-[10px] font-black uppercase text-safety-amber bg-orange-50 px-2 py-0.5 border border-orange-200 rounded-sm">
                    {selectedProductDetails.category}
                  </span>
                  <h4 className="font-display font-bold text-lg text-navy-dark leading-tight">
                    {selectedProductDetails.name}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    {selectedProductDetails.description}
                  </p>
                </div>
              </div>

              {/* Utility Specs matrix block */}
              <div className="border-t border-b border-slate-200 py-4 space-y-3">
                <span className="text-[11px] font-black text-navy-dark uppercase tracking-wider block">
                  ⚙️ MECHANICAL UTILITY MATRIX (REVIT DECK READY)
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
                  <div className="bg-slate-50 p-3 rounded border border-slate-150">
                    <span className="text-[10px] text-slate-400 font-black block">PHYSICAL FOOTPRINT</span>
                    <span className="text-navy-dark font-bold block mt-1">{selectedProductDetails.dimensions}</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded border border-slate-150">
                    <span className="text-[10px] text-slate-400 font-black block">ELECTRICAL / THERMAL DRAW</span>
                    <span className="text-navy-dark font-bold block mt-1">{selectedProductDetails.power}</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded border border-slate-150">
                    <span className="text-[10px] text-slate-400 font-black block">STANDARD LABELS</span>
                    <span className="text-navy-dark font-bold block mt-1">NSF-7, UL-Safety, EnergyStar Rated</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded border border-slate-150">
                    <span className="text-[10px] text-slate-400 font-black block">FACTORY WARRANTY PROLONG</span>
                    <span className="text-navy-dark font-bold block mt-1">{selectedProductDetails.warranty}</span>
                  </div>
                </div>
              </div>

              {/* High precision spec list bullets */}
              <div className="space-y-2">
                <span className="text-[11px] font-black text-navy-dark uppercase tracking-wider block">
                  📐 INDUSTRIAL ARCHITECTURAL SPECIFICATIONS
                </span>
                <ul className="space-y-1.5 text-xs font-semibold text-slate-600 list-inside list-disc text-left">
                  {selectedProductDetails.specs.map((itemSpec, spIdx) => (
                    <li key={spIdx}>{itemSpec}</li>
                  ))}
                  <li>Heavy-duty 304 marine-grade brushed stainless steel exterior shielding prevents corrosion.</li>
                  <li>Intelligent thermal mapping probes micro-regulate interior coils saving on baseline electricity draws.</li>
                </ul>
              </div>

            </div>

            {/* Modal Bottom control Row */}
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-between items-center">
              <span className="font-mono text-lg font-extrabold text-navy-dark">
                List Rate: ${selectedProductDetails.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedProductDetails(null)}
                  className="px-4 py-2 border border-slate-300 bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold uppercase rounded-md transition-all"
                >
                  Close Doc
                </button>
                <button
                  onClick={() => {
                    onAddToCart(selectedProductDetails, 1);
                    setSelectedProductDetails(null);
                  }}
                  className="px-5 py-2 bg-safety-amber hover:bg-[#D44A00] text-white text-xs font-black uppercase rounded-md shadow-sm transition-all flex items-center gap-1.5"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>Lock in Quote Bundle</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
