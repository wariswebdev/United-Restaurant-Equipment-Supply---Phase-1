import React from 'react';
import { X, Plus, Minus, Trash2, FileText, CheckCircle2, ArrowRight } from 'lucide-react';
import { EquipmentItem, CartItem } from '../types';

interface QuoteCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItemsList: { item: EquipmentItem; quantity: number }[];
  onUpdateQty: (itemId: string, change: number) => void;
  onRemoveItem: (itemId: string) => void;
  onScrollToQuote: () => void;
}

export default function QuoteCartDrawer({
  isOpen,
  onClose,
  cartItemsList,
  onUpdateQty,
  onRemoveItem,
  onScrollToQuote
}: QuoteCartDrawerProps) {
  if (!isOpen) return null;

  const calculateSubtotal = () => {
    return cartItemsList.reduce((sum, item) => sum + (item.item.price * item.quantity), 0);
  };

  const subtotal = calculateSubtotal();

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Background Overlay */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-navy-dark/40 backdrop-blur-xs transition-opacity duration-300"
      ></div>

      {/* Sliding Side Panel container */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l border-slate-200 flex flex-col shadow-2xl h-full animate-in slide-in-from-right duration-350 ease-out">
          
          {/* Drawer Header */}
          <div className="px-6 py-5 bg-navy-dark text-white flex justify-between items-center border-b-4 border-safety-amber">
            <div className="flex items-center gap-2">
              <span className="p-1 px-2.5 bg-white/10 rounded-xs text-[#F26419] font-black text-xs font-mono">UREQ</span>
              <h3 className="font-display font-black text-lg tracking-tight">Active Quote Cart</h3>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-safety-amber bg-white/10 hover:bg-white/15 p-1.5 rounded-full transition-all focus:outline-none"
              aria-label="Close Cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body lists */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {cartItemsList.length === 0 ? (
              <div className="text-center py-20 space-y-4">
                <span className="text-5xl block">📥</span>
                <h4 className="font-display font-black text-navy-dark text-base">Your Cart is Currently Empty</h4>
                <p className="text-slate-400 text-xs max-w-xs mx-auto leading-relaxed">
                  Browse our high-end inventory blocks (refrigeration, ranges, dishwashers) and click "Add To Quote" to build your custom equipment deck list.
                </p>
                <button
                  onClick={onClose}
                  className="px-4 py-2 bg-navy-dark text-white font-bold text-xs uppercase rounded-sm hover:bg-navy-deep transition-all"
                >
                  Continue Browsing
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block border-b border-slate-100 pb-2">
                  SELECTED SHOWROOM ITEMS ({cartItemsList.length})
                </span>

                <div className="divide-y divide-slate-150">
                  {cartItemsList.map(({ item, quantity }) => (
                    <div key={item.id} className="py-4 flex gap-4 items-start text-left">
                      {/* Item Thumbnail */}
                      <div className="w-16 h-16 rounded overflow-hidden border border-slate-200 shrink-0 bg-slate-100 aspect-square">
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Info details */}
                      <div className="flex-1 space-y-1.5 min-w-0">
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-sans font-bold text-xs text-navy-dark line-clamp-2 leading-tight">
                            {item.name}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-slate-400 hover:text-red-650 p-0.5 rounded transition-colors"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        
                        <div className="font-mono text-[9px] text-slate-400 font-bold uppercase">
                          Model No: {item.modelNumber} • {item.brand}
                        </div>

                        {/* Interactive adjustments row */}
                        <div className="flex justify-between items-center pt-1">
                          {/* Qty count control */}
                          <div className="flex items-center border border-slate-200 rounded-sm bg-slate-50 h-[26px]">
                            <button
                              onClick={() => onUpdateQty(item.id, -1)}
                              className="px-2 font-black text-slate-500 hover:bg-slate-200 text-xs h-full"
                            >
                              -
                            </button>
                            <span className="px-2 font-mono text-xs font-bold text-navy-dark">
                              {quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQty(item.id, 1)}
                              className="px-2 font-black text-slate-500 hover:bg-slate-200 text-xs h-full"
                            >
                              +
                            </button>
                          </div>

                          {/* Computed pricing tag */}
                          <div className="text-right">
                            <span className="block font-mono text-xs font-black text-navy-dark leading-none">
                              ${(item.price * quantity).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </span>
                            {quantity > 1 && (
                              <span className="block text-[9px] font-mono text-slate-400 mt-1">
                                (${item.price.toLocaleString()} ea)
                              </span>
                            )}
                          </div>

                        </div>

                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* B2B Consultation Info box if items are loaded */}
            {cartItemsList.length > 0 && (
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-md text-xs font-medium text-slate-600 leading-relaxed text-left space-y-2">
                <span className="block font-black text-navy-dark uppercase text-[10px] tracking-wide">
                  🏛️ SPECIAL DEALER DIRECT ACCESS
                </span>
                <p>• Adding high volume items makes your company eligible for automated volume discounts of up to 15% during project engineering reviews.</p>
                <p>• Power phase alignments (Single vs 3-Phase) will be customized prior to warehouse crating.</p>
              </div>
            )}

          </div>

          {/* Drawer Footer summary metrics */}
          {cartItemsList.length > 0 && (
            <div className="p-6 bg-slate-50 border-t border-slate-200 text-left space-y-4">
              
              {/* MSRP Subtotal label */}
              <div className="flex justify-between items-baseline font-mono text-slate-700">
                <span className="text-xs font-semibold uppercase text-slate-400">United MSRP Subtotal:</span>
                <span className="text-lg font-black text-[#0B2545]">
                  ${subtotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              
              {/* Volume Discount Estimation Notice */}
              <div className="text-[11px] text-emerald-800 bg-emerald-50 p-2.5 rounded border border-emerald-250 font-sans font-semibold">
                ✔ Volume discounts apply! Final custom quote layout will calculate automatic rate reductions based on your project budget selection.
              </div>

              {/* Main Submit Anchor Action */}
              <button
                onClick={() => {
                  onClose();
                  onScrollToQuote();
                }}
                className="w-full py-3.5 bg-safety-amber hover:bg-[#D44A00] text-white font-black text-sm uppercase tracking-wider rounded-md text-center transition-all flex items-center justify-center gap-2 border-b-4 border-[#B04100] active:translate-y-[2px]"
              >
                <span>Request Quotation Review</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>

              <button
                onClick={onClose}
                className="w-full text-center text-xs text-slate-500 font-bold uppercase tracking-wider hover:text-navy-dark hover:underline transition-all mt-1"
              >
                Continue Spec Matching
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
