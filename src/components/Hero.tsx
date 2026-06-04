import React from 'react';
import { ChefHat, ShieldCheck, Flame, Zap } from 'lucide-react';

interface HeroProps {
  onScrollToInventory: () => void;
  onScrollToQuote: () => void;
}

export default function Hero({ onScrollToInventory, onScrollToQuote }: HeroProps) {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-tr from-slate-100 via-white to-steel-light border-b border-slate-200">
      <div className="absolute inset-0 bg-grid-slate-200 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] opacity-60"></div>
      
      {/* Visual background accents to represent a digital showroom */}
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-navy-dark/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-safety-amber/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20 lg:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column (60% equivalent) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-slate-200 rounded-sm shadow-xs">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-safety-amber opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-safety-amber"></span>
              </span>
              <span className="text-[10px] md:text-xs font-black tracking-widest text-[#001D3D] uppercase">
                🚀 COMMERCIAL SHOWROOM & FREIGHT TERMINAL ACTIVE
              </span>
            </div>

            {/* H1 Title */}
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-5xl xl:text-6xl text-navy-dark leading-tight tracking-tight">
              Outfitting the <span className="text-[#0B2545] border-b-4 border-safety-amber">Kitchens</span> that Feed the Nation.
            </h1>

            {/* Sub-headline */}
            <p className="text-slate-600 font-medium text-base sm:text-lg max-w-xl leading-relaxed">
              Heavy-duty commercial kitchen equipment, industry-leading warranties, and rapid nationwide delivery. From individual replacement units to massive enterprise custom rollouts.
            </p>

            {/* B2B Mini Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 w-full text-sm font-semibold text-slate-700 pt-2">
              <div className="flex items-center gap-2">
                <div className="p-1 bg-navy-dark text-white rounded-xs">
                  <ShieldCheck className="w-4 h-4 text-safety-amber" />
                </div>
                <span>Full Factory-backed Warranties</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-1 bg-navy-dark text-white rounded-xs">
                  <Flame className="w-4 h-4 text-safety-amber" />
                </div>
                <span>High-output EnergyStar Tested</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-1 bg-navy-dark text-white rounded-xs">
                  <Zap className="w-4 h-4 text-safety-amber" />
                </div>
                <span>Flexible Capital Leasing Assured</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-1 bg-navy-dark text-white rounded-xs">
                  <ChefHat className="w-4 h-4 text-safety-amber" />
                </div>
                <span>Layout Design Support Free</span>
              </div>
            </div>

            {/* CTA Actions */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
              <button
                onClick={onScrollToInventory}
                className="px-8 py-4 bg-navy-dark hover:bg-navy-deep text-white font-black text-sm uppercase tracking-wider rounded-md shadow-md hover:shadow-lg transition-all border-b-4 border-slate-900 flex items-center justify-center gap-2"
              >
                Browse Inventory
              </button>
              <button
                onClick={onScrollToQuote}
                className="px-8 py-4 bg-white hover:bg-slate-50 text-navy-dark border border-slate-300 font-black text-sm uppercase tracking-wider rounded-md shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 group"
              >
                <span>Get a Custom Quote</span>
                <span className="text-safety-amber group-hover:translate-x-1.5 transition-transform">→</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-6 items-center text-xs opacity-75 grayscale hover:grayscale-0 transition-all font-mono">
              <span className="font-semibold text-slate-500 uppercase tracking-wider">Authorized Master Distributer of</span>
              <div className="flex gap-4 font-black text-navy-dark">
                <span>VULCAN</span>
                <span>•</span>
                <span>TRUE</span>
                <span>•</span>
                <span>HOBART</span>
              </div>
            </div>

          </div>

          {/* Right Visual Column (40% equivalent) */}
          <div className="lg:col-span-5 relative w-full h-full flex items-center justify-center">
            
            {/* Visual Frame wrapper representing industrial strength */}
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-full rounded-2xl overflow-hidden border-8 border-white shadow-2xl bg-slate-900 aspect-4/3 lg:aspect-square">
              {/* Actual image showing gleaming steel kitchen */}
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80"
                alt="Gleaming commercial stainless steel kitchen under professional warming lights"
                className="w-full h-full object-cover object-center opacity-90 transition-all hover:scale-105 duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/60 via-transparent to-transparent"></div>
              
              {/* Floating Real-time inventory status card */}
              <div className="absolute bottom-4 left-4 right-4 bg-navy-dark/95 backdrop-blur-xs p-3.5 rounded-xs border border-white/10 flex items-center justify-between text-white font-sans text-xs">
                <div>
                  <span className="block font-bold text-safety-amber text-xs uppercase tracking-wider leading-none">UREQ SHOWROOM</span>
                  <span className="block text-slate-300 font-medium leading-normal mt-1">Live Freight Cargo Grid</span>
                </div>
                <div className="text-right">
                  <span className="block font-mono text-white font-bold leading-none">12,500+ Sq Ft</span>
                  <span className="block text-[10px] font-bold text-emerald-400 capitalize mt-1 leading-none">● Fully Stocked</span>
                </div>
              </div>
            </div>

            {/* Tiny accent decoration for that industrial blueprint vibe */}
            <div className="absolute -top-3 -left-3 w-10 h-10 border-t-2 border-l-2 border-navy-dark"></div>
            <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b-2 border-r-2 border-navy-dark"></div>
          </div>

        </div>
      </div>
    </section>
  );
}
