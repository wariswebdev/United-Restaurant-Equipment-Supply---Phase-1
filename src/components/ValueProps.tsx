import React from 'react';
import { Truck, CreditCard, DraftingCompass, Shield, Award, Sparkles } from 'lucide-react';
import { VALUE_PROPS } from '../data';

export default function ValueProps() {
  
  const getIcon = (name: string) => {
    const className = "w-10 h-10 text-safety-amber";
    switch (name) {
      case 'Dolly':
        return <Truck className={className} />;
      case 'CreditCard':
        return <CreditCard className={className} />;
      case 'Layout':
        return <DraftingCompass className={className} />;
      default:
        return <Award className={className} />;
    }
  };

  return (
    <section className="w-full bg-white py-16 px-4 md:px-8 border-b border-slate-200">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="text-center mb-14">
          <span className="text-xs font-black text-navy-dark uppercase tracking-[0.25em] block mb-2">
            🏗️ INDUSTRIAL INFRASTRUCTURE ASSURANCES
          </span>
          <h2 className="font-display font-black text-3xl md:text-4xl text-navy-dark tracking-tight">
            The United Advantage
          </h2>
          <p className="text-slate-500 font-medium text-sm md:text-base mt-2 max-w-lg mx-auto">
            We are not just a warehouse catalog; we provide complete logistics, custom financing rails, and layout layout engineering to ensure successful health inspections and fast startup.
          </p>
        </div>

        {/* 3-Column Advantage Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {VALUE_PROPS.map((prop) => (
            <div
              key={prop.id}
              className="p-8 rounded-lg bg-slate-50 border border-slate-200/80 hover:border-navy-dark hover:bg-white transition-all duration-350 flex flex-col justify-between h-full group hover:shadow-lg"
            >
              <div className="space-y-5 text-left">
                {/* Badge Tag */}
                <span className="inline-block text-[10px] font-black text-navy-dark bg-steel-light/70 border border-steel-muted/20 px-2.5 py-1 rounded-sm uppercase tracking-wider">
                  {prop.badge}
                </span>

                {/* Styled Icon frame */}
                <div className="p-4 bg-white rounded-md w-fit border border-slate-150 group-hover:bg-navy-dark/5 transition-colors shadow-xs">
                  {getIcon(prop.iconName)}
                </div>

                {/* Title */}
                <h3 className="font-display font-black text-xl text-navy-dark tracking-tight group-hover:text-navy-deep transition-colors">
                  {prop.title}
                </h3>

                {/* Detailed Spec representation */}
                <p className="text-slate-500 font-medium text-sm leading-relaxed max-w-sm">
                  {prop.description}
                </p>
              </div>

              {/* Little detail block at the bottom */}
              <div className="mt-8 pt-4 border-t border-slate-150 flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>SERVICE INTEGRATION READY</span>
                <span className="text-safety-amber font-bold group-hover:scale-110 transition-transform">✓</span>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic B2B Trust numbers ticker banner */}
        <div className="mt-16 bg-[#0B2545]/5 rounded-xl border border-navy-dark/15 p-8 flex flex-col md:flex-row gap-8 justify-around text-center">
          <div className="space-y-1">
            <span className="block font-mono text-3xl font-black text-navy-dark">180,000+</span>
            <span className="block text-xs font-bold text-steel-muted uppercase tracking-wider">Shipments Successfully Crated</span>
          </div>
          <div className="hidden md:block h-12 w-px bg-slate-350 my-auto"></div>
          <div className="space-y-1">
            <span className="block font-mono text-3xl font-black text-navy-dark">50 States</span>
            <span className="block text-xs font-bold text-steel-muted uppercase tracking-wider">Freight & Logistics Covered</span>
          </div>
          <div className="hidden md:block h-12 w-px bg-slate-350 my-auto"></div>
          <div className="space-y-1">
            <span className="block font-mono text-3xl font-black text-navy-dark">$120M+</span>
            <span className="block text-xs font-bold text-steel-muted uppercase tracking-wider">Preserved Kitchen Capital financed</span>
          </div>
          <div className="hidden md:block h-12 w-px bg-slate-350 my-auto"></div>
          <div className="space-y-1">
            <span className="block font-mono text-3xl font-black text-[#F26419]">24hr</span>
            <span className="block text-xs font-bold text-steel-muted uppercase tracking-wider">Rapid Specialist Quoting Return</span>
          </div>
        </div>

      </div>
    </section>
  );
}
