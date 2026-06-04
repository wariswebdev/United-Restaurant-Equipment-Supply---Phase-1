import React from 'react';
import { ChefHat, Truck, Building2, Wine, ArrowRight } from 'lucide-react';
import { IndustryType } from '../types';
import { INDUSTRIES } from '../data';

interface IndustrySelectorProps {
  selectedIndustryId: string | null;
  onSelectIndustry: (id: string | null) => void;
}

export default function IndustrySelector({
  selectedIndustryId,
  onSelectIndustry
}: IndustrySelectorProps) {

  // Map icon name to Lucide Icon component
  const renderIcon = (name: string, isActive: boolean) => {
    const className = `w-8 h-8 transition-colors ${
      isActive ? 'text-safety-amber' : 'text-navy-dark group-hover:text-safety-amber'
    }`;

    switch (name) {
      case 'ChefHat':
        return <ChefHat className={className} />;
      case 'Truck':
        return <Truck className={className} />;
      case 'Building2':
        return <Building2 className={className} />;
      case 'Wine':
        return <Wine className={className} />;
      default:
        return <ChefHat className={className} />;
    }
  };

  return (
    <section className="w-full bg-white py-16 px-4 md:px-8 border-b border-slate-200">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="text-left">
            <span className="text-xs font-black text-safety-amber uppercase tracking-[0.2em] block mb-2">
              🛠️ TARGETED SOLUTIONS
            </span>
            <h2 className="font-display font-black text-3xl md:text-4xl text-navy-dark tracking-tight">
              Shop by Your Kitchen Type
            </h2>
            <p className="text-slate-500 font-medium text-sm md:text-base mt-2 max-w-xl">
              Commercial kitchens are not one-size-fits-all. Select your sector to narrow down industrial items pre-calibrated to fit your layout and municipal utility guidelines.
            </p>
          </div>
          
          {selectedIndustryId && (
            <button
              onClick={() => onSelectIndustry(null)}
              className="text-xs font-bold text-navy-dark hover:text-safety-amber tracking-wider uppercase border-b-2 border-slate-300 hover:border-safety-amber pb-0.5 transition-all w-fit"
            >
              Clear Industry Filter [x]
            </button>
          )}
        </div>

        {/* The 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INDUSTRIES.map((ind) => {
            const isActive = selectedIndustryId === ind.id;
            
            return (
              <button
                key={ind.id}
                onClick={() => onSelectIndustry(isActive ? null : ind.id)}
                className={`group text-left p-6 md:p-8 rounded-lg border-2 transition-all duration-300 flex flex-col justify-between h-72 relative overflow-hidden cursor-pointer ${
                  isActive
                    ? 'border-navy-dark bg-[#0B2545]/5 shadow-lg scale-[1.02] ring-1 ring-navy-dark/30'
                    : 'border-slate-200 bg-white hover:border-navy-dark hover:scale-[1.01] hover:shadow-xl'
                }`}
              >
                {/* Background blueprint details for premium industrial aesthetics */}
                <div className="absolute right-0 top-0 text-slate-100 opacity-20 -mr-6 -mt-6 select-none pointer-events-none group-hover:opacity-45 transition-opacity">
                  <svg className="w-40 h-40" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
                    <line x1="10" y1="10" x2="90" y2="90" />
                    <line x1="90" y1="10" x2="10" y2="90" />
                    <circle cx="50" cy="50" r="30" />
                  </svg>
                </div>

                {/* Card Icon Header */}
                <div className="space-y-4 relative z-10">
                  <div className={`p-4 rounded-md w-fit transition-all ${
                    isActive ? 'bg-navy-dark text-white' : 'bg-steel-light group-hover:bg-navy-dark/10'
                  }`}>
                    {renderIcon(ind.iconName, isActive)}
                  </div>
                  <h3 className="font-display font-black text-xl text-navy-dark tracking-tight">
                    {ind.title}
                  </h3>
                </div>

                {/* Card Description */}
                <div className="space-y-4 pt-4 relative z-10">
                  <p className="text-slate-500 font-medium text-xs leading-relaxed line-clamp-3">
                    {ind.description}
                  </p>
                  
                  {/* CTA Text and Indicator */}
                  <div className="flex items-center justify-between text-navy-dark font-extrabold uppercase text-[10px] tracking-wider pt-2 border-t border-slate-100 group-hover:border-slate-300 transition-colors">
                    <span className="group-hover:text-safety-amber transition-colors">
                      {isActive ? 'Showing Recommended ●' : 'View Tailored Equipment'}
                    </span>
                    <ArrowRight className={`w-3.5 h-3.5 text-safety-amber transition-transform ${
                      isActive ? 'translate-x-1' : 'group-hover:translate-x-1.5'
                    }`} />
                  </div>
                </div>

                {/* Bottom colored bar indicating active status */}
                <div className={`absolute bottom-0 left-0 right-0 h-1.5 transition-all ${
                  isActive ? 'bg-safety-amber' : 'bg-transparent'
                }`} />
              </button>
            );
          })}
        </div>

        {/* Tailored Notification */}
        {selectedIndustryId && (
          <div className="mt-8 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-md text-xs font-semibold flex items-center justify-between shadow-xs">
            <span className="flex items-center gap-2">
              <span className="text-emerald-500">✔</span>
              <span>Showing curated inventory recommendations specifically engineered for <strong>{INDUSTRIES.find(x => x.id === selectedIndustryId)?.title}</strong> below.</span>
            </span>
            <button 
              onClick={() => onSelectIndustry(null)}
              className="underline text-emerald-900 hover:text-emerald-950 uppercase text-[10px] tracking-wider"
            >
              Reset view
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
