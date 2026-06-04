import React from 'react';
import { Linkedin, Youtube, Instagram, ShieldAlert, CheckSquare, ShieldCheck, Mail, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  onCategorySelect: (category: 'all' | 'refrigeration' | 'cooking' | 'prep' | 'warewashing' | 'smallwares') => void;
  onScrollToQuote: () => void;
  onScrollToInventory: () => void;
}

export default function Footer({ onCategorySelect, onScrollToQuote, onScrollToInventory }: FooterProps) {
  
  const handleInventoryClick = (category: any) => {
    onCategorySelect(category);
    onScrollToInventory();
  };

  return (
    <footer className="w-full bg-[#111827] text-gray-300 font-sans border-t-8 border-navy-dark pt-16">
      
      {/* 4-Columns Main Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gray-800 text-left">
        
        {/* Column 1: Company Parameters */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="bg-white/10 text-white p-2 rounded-xs border border-white/10 flex items-center justify-center">
              <svg className="w-5 h-5 text-safety-amber" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
              </svg>
            </div>
            <div className="leading-tight">
              <span className="block font-display font-black text-sm text-white tracking-widest">UNITED RESTAURANT</span>
              <span className="block text-[9px] font-black text-[#8DA9C4] uppercase tracking-widest mt-0.5">Equipment & Supply</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed font-semibold">
            Partnering with commercial foodservice professionals nationwide. Outfitting high-volume dining centers, cloud kitchens, and standard culinary hotspots with heavy-duty crated hardware.
          </p>
          <div className="space-y-2 text-xs font-semibold font-mono text-slate-400">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-safety-amber shrink-0" />
              <span>100 Terminal Road, Suite B, Cleveland, OH 44114</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-safety-amber shrink-0" />
              <span>1-800-555-UREQ (8am - 6pm EST)</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-safety-amber shrink-0" />
              <span>specifications@ureq-direct.com</span>
            </div>
          </div>
          
          {/* Social icons */}
          <div className="flex gap-4 pt-2">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-safety-amber transition-colors text-slate-400" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-safety-amber transition-colors text-slate-400" aria-label="YouTube">
              <Youtube className="w-5 h-5" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-safety-amber transition-colors text-slate-400" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Column 2: Fast Shop Links */}
        <div className="space-y-4">
          <h3 className="font-display font-black text-xs text-white uppercase tracking-widest border-l-2 border-safety-amber pl-2.5">
            SHOP INVENTORY
          </h3>
          <ul className="space-y-2.5 text-xs font-semibold">
            <li>
              <button onClick={() => handleInventoryClick('refrigeration')} className="hover:text-safety-amber hover:underline transition-colors cursor-pointer text-slate-400">
                Commercial Refrigeration
              </button>
            </li>
            <li>
              <button onClick={() => handleInventoryClick('cooking')} className="hover:text-safety-amber hover:underline transition-colors cursor-pointer text-slate-400">
                Cooking Gear & Ranges
              </button>
            </li>
            <li>
              <button onClick={() => handleInventoryClick('prep')} className="hover:text-safety-amber hover:underline transition-colors cursor-pointer text-slate-400">
                Food Prep Machinery
              </button>
            </li>
            <li>
              <button onClick={() => handleInventoryClick('warewashing')} className="hover:text-safety-amber hover:underline transition-colors cursor-pointer text-slate-400">
                Tables, Sinks & Shelving
              </button>
            </li>
            <li>
              <button onClick={() => handleInventoryClick('all')} className="hover:text-safety-amber hover:underline transition-colors cursor-pointer text-[#F26419] font-black">
                Featured Closeout Deals ●
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Customer Care Policy lines */}
        <div className="space-y-4">
          <h3 className="font-display font-black text-xs text-white uppercase tracking-widest border-l-2 border-safety-amber pl-2.5">
            CUSTOMER CARE
          </h3>
          <ul className="space-y-2.5 text-xs text-slate-400 font-semibold">
            <li><a href="#shipping-policy" className="hover:text-safety-amber transition-colors">Shipping & Freight Crate Policy</a></li>
            <li><a href="#warranty-register" className="hover:text-safety-amber transition-colors">Factory Warranty Registration</a></li>
            <li><a href="#returns" className="hover:text-safety-amber transition-colors">Returns & Damaged Goods Logistics</a></li>
            <li><a href="#financing-faq" className="hover:text-safety-amber transition-colors">B2B Commercial Financing FAQ</a></li>
            <li><a href="#parts-claim" className="hover:text-safety-amber transition-colors">Direct OEM Replacement Parts Portal</a></li>
          </ul>
        </div>

        {/* Column 4: Professional Services */}
        <div className="space-y-4">
          <h3 className="font-display font-black text-xs text-white uppercase tracking-widest border-l-2 border-safety-amber pl-2.5">
            SERVICES & OPERATIONS
          </h3>
          <ul className="space-y-2.5 text-xs text-slate-400 font-semibold">
            <li>
              <button onClick={onScrollToQuote} className="hover:text-safety-amber hover:underline transition-colors text-slate-400 text-left">
                Full Custom CAD Kitchen Layouts
              </button>
            </li>
            <li><a href="#gov-sales" className="hover:text-safety-amber transition-colors">Government & Institutional GSA Sales</a></li>
            <li><a href="#corp" className="hover:text-safety-amber transition-colors">Corporate Multi-Unit Accounts</a></li>
            <li><a href="#contact-eng" className="hover:text-safety-amber transition-colors">Contact Certified Design Engineer</a></li>
            <li className="pt-2">
              <div className="flex items-center gap-1.5 text-emerald-400 bg-white/5 border border-white/5 px-2.5 py-1.5 rounded-sm font-mono text-[10px]">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>OEM-MASTER COVENANT ACTIVE</span>
              </div>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Legal subheader */}
      <div className="bg-[#0b0f19] py-8 text-center text-xs text-slate-500 font-medium">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="leading-relaxed text-left max-w-xl md:max-w-2xl">
            <span>© 2026 United Restaurant Equipment & Supply, LLC. All B2B Corporate Rights Reserved.</span>
            <span className="block mt-1 text-[10px] text-slate-600">
              Vulcan, True, Hobart, Manitowoc, and Robot Coupe logos and branding parameters remain registered trademarks of their respective manufacturers. Products are listed under direct B2B authorized commercial distribution covenant lines.
            </span>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2.5 font-mono text-[10px] text-slate-500 font-bold justify-center">
            <a href="#privacy" className="hover:text-slate-300 transition-colors">PRIVACY POLICY</a>
            <span>•</span>
            <a href="#terms" className="hover:text-slate-300 transition-colors">TERMS OF SALE</a>
            <span>•</span>
            <a href="#ada" className="hover:text-slate-300 transition-colors">ADA COMPLIANCE STATEMENT</a>
          </div>
        </div>
      </div>

    </footer>
  );
}
