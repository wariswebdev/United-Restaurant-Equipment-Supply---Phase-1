import React, { useState } from 'react';
import { Mail, Phone, User, Landmark, HelpCircle, CheckCircle2, FileDown, ArrowRight, Printer, RefreshCw } from 'lucide-react';
import { EquipmentItem, QuoteInquiry } from '../types';

interface QuoteEngineProps {
  cartItemsList: { item: EquipmentItem; quantity: number }[];
  onClearCart: () => void;
}

export default function QuoteEngine({ cartItemsList, onClearCart }: QuoteEngineProps) {
  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    email: '',
    phone: '',
    budget: '$5,000 - $20,000',
    projectTimeline: '1-3 Months',
    message: ''
  });

  const [submittedInquiry, setSubmittedInquiry] = useState<QuoteInquiry | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    
    // Simple verification checks
    if (!formData.name || !formData.email || !formData.phone || !formData.companyName) {
      setErrorMessage('Please fill in some basic company parameters to authorize a commercial quote request.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate high-speed B2B API verification
    setTimeout(() => {
      const inquiry: QuoteInquiry = {
        name: formData.name,
        companyName: formData.companyName,
        email: formData.email,
        phone: formData.phone,
        budget: formData.budget,
        projectTimeline: formData.projectTimeline,
        message: formData.message,
        cartItems: cartItemsList.map(c => ({
          itemId: c.item.id,
          itemName: c.item.name,
          model: c.item.modelNumber,
          quantity: c.quantity,
          price: c.item.price
        }))
      };

      setSubmittedInquiry(inquiry);
      setIsSubmitting(false);
      onClearCart(); // Auto clear the cart after submission
    }, 1200);
  };

  const handleReset = () => {
    setSubmittedInquiry(null);
    setFormData({
      name: '',
      companyName: '',
      email: '',
      phone: '',
      budget: '$5,000 - $20,000',
      projectTimeline: '1-3 Months',
      message: ''
    });
  };

  // Calculations for custom B2B preview slip
  const getCartTotals = (items: { price: number; quantity: number }[]) => {
    const originalTotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Dynamic volume discounts based on budget selected
    let rate = 0.05; // default 5%
    if (formData.budget === '$20,000 - $50,000') rate = 0.10; // 10% B2B
    if (formData.budget === '$50,000+') rate = 0.15; // 15% Franchise

    const discountAmount = originalTotal * rate;
    const finalProjectedCost = originalTotal - discountAmount;

    return {
      originalTotal,
      discountAmount,
      finalProjectedCost,
      rateText: `${rate * 100}%`
    };
  };

  return (
    <section id="quote-engine" className="w-full bg-[#0B2545] text-white py-20 px-4 md:px-8 relative overflow-hidden border-b border-navy-deep">
      {/* Blueprint Grid Lines Decor */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none">
        <svg className="w-full h-full" width="100" height="100" viewBox="0 0 100 100">
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        
        {!submittedInquiry ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Description Panel */}
            <div className="lg:col-span-5 text-left space-y-6">
              <span className="text-xs font-black text-safety-amber uppercase tracking-[0.25em] block">
                💼 EXECUTIVE PROCUREMENT DECK
              </span>
              <h2 className="font-display font-black text-3xl md:text-4xl text-white tracking-tight leading-tight">
                Planning a New Build or Major Upgrade?
              </h2>
              <p className="text-slate-300 font-medium text-sm md:text-base leading-relaxed">
                Connect with our commercial kitchen specialists today. Receive a custom layout evaluation, freight quote integration, and volume discounts on full-line setups.
              </p>

              {/* B2B Trust benefits list */}
              <div className="space-y-4 pt-4 border-t border-white/15">
                <div className="flex gap-3">
                  <div className="p-1 h-fit bg-white/10 rounded border border-white/10">
                    <span className="text-safety-amber text-xs font-bold font-mono">1</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white">Full Blueprint Volume Pricing</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Scale discounts activated when bundles cross minimum budget limits.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="p-1 h-fit bg-white/10 rounded border border-white/10">
                    <span className="text-safety-amber text-xs font-bold font-mono">2</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white">Utility Validation Reports</h4>
                    <p className="text-xs text-slate-400 mt-0.5">We review power phasing and municipal gas hookups before finalizing fabrication.</p>
                  </div>
                </div>
              </div>

              {/* Display items in active quote card */}
              {cartItemsList.length > 0 && (
                <div className="bg-white/5 border border-white/10 p-4 rounded-md space-y-2.5">
                  <span className="block text-[11px] font-mono text-safety-amber font-extrabold uppercase">
                    📦 Current Items Pre-merged To This Request:
                  </span>
                  <div className="max-h-32 overflow-y-auto space-y-1.5 pr-2">
                    {cartItemsList.map((c, idx) => (
                      <div key={idx} className="flex justify-between text-xs font-semibold text-slate-300 border-b border-white/5 pb-1">
                        <span className="truncate max-w-[200px]">{c.item.name}</span>
                        <span className="font-mono text-[11px] text-white">
                          ({c.quantity}x) - ${c.item.price.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                  <span className="block text-[10px] text-slate-400">
                    * Items will be auto-attached to your specialist review queue.
                  </span>
                </div>
              )}

            </div>

            {/* Right Standard Inline Form (60%) */}
            <div className="lg:col-span-7 bg-white text-slate-800 p-8 rounded-xl border border-slate-200 shadow-2xl">
              <h3 className="font-display font-black text-navy-dark text-xl text-left border-b border-slate-100 pb-3 mb-6">
                Submit Commercial Quote Request
              </h3>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                
                {errorMessage && (
                  <div className="p-3 bg-red-50 border border-red-250 text-red-800 text-xs font-semibold rounded text-left flex items-start gap-2">
                    <AlertSquare className="w-4 h-4 shrink-0 text-red-650" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Contact Person</label>
                    <div className="relative flex items-center">
                      <User className="absolute left-3 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-sm text-sm focus:border-navy-dark focus:ring-1 focus:ring-navy-dark font-medium"
                      />
                    </div>
                  </div>

                  {/* Company/Establishment */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Business Name</label>
                    <div className="relative flex items-center">
                      <Landmark className="absolute left-3 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        name="companyName"
                        required
                        placeholder="Premier Bistro Group"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-sm text-sm focus:border-navy-dark focus:ring-1 focus:ring-navy-dark font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Commercial Email</label>
                    <div className="relative flex items-center">
                      <Mail className="absolute left-3 w-4 h-4 text-slate-400" />
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="procurement@hotel.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-sm text-sm focus:border-navy-dark focus:ring-1 focus:ring-navy-dark font-medium"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Direct Line</label>
                    <div className="relative flex items-center">
                      <Phone className="absolute left-3 w-4 h-4 text-slate-400" />
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="1-234-567-8910"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-sm text-sm focus:border-navy-dark focus:ring-1 focus:ring-navy-dark font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Estimated Project Budget */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Estimated Budget</label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-slate-300 rounded-sm text-sm bg-white focus:border-navy-dark focus:ring-1 focus:ring-navy-dark font-medium"
                    >
                      <option value="$5,000 - $20,000">$5,000 - $20,000</option>
                      <option value="$20,000 - $50,000">$20,000 - $50,000</option>
                      <option value="$50,000+">$50,000+ (High-Yield Franchise Bundle)</option>
                    </select>
                  </div>

                  {/* Estimated Timeline */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Target Timeline</label>
                    <select
                      name="projectTimeline"
                      value={formData.projectTimeline}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-slate-300 rounded-sm text-sm bg-white focus:border-navy-dark focus:ring-1 focus:ring-navy-dark font-medium"
                    >
                      <option value="Immediate Replace">Immediate Unit Replacement</option>
                      <option value="1-3 Months">1-3 Months (Construction phase)</option>
                      <option value="3-6 Months">3-6 Months (Planning Approval)</option>
                    </select>
                  </div>
                </div>

                {/* Optional Message */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Notes & Workflow Specifications</label>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Provide specific notes like 'Need gas ranges configured for liquid propane', or 'Looking for Revit CAD blocks for standard layout reviews'..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-sm text-xs font-medium focus:border-navy-dark focus:ring-1 focus:ring-navy-dark leading-relaxed"
                  />
                </div>

                {/* Submit button in safety amber */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-safety-amber hover:bg-[#D44A00] disabled:bg-slate-400 text-white font-black text-sm uppercase tracking-wider rounded-md transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer border-b-4 border-[#B04100]"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" strokeWidth={3} />
                      <span>Transmitting CAD Data Matrix...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Request</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="text-[10px] text-slate-400 text-center font-mono leading-none pt-1">
                  🔒 Encrypted HTTPS B2B Data Frame. No consumer retail trackers are loaded.
                </p>

              </form>
            </div>

          </div>
        ) : (
          /* SUCCESS INVOICE PREVIEW DECK SCREEN */
          <div className="bg-white text-slate-800 p-8 rounded-xl border-4 border-[#F26419] shadow-2xl max-w-3xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-250">
            
            {/* Header Success block */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b-2 border-slate-100 pb-5 text-left">
              <div className="flex items-center gap-3">
                <div className="bg-emerald-100 p-2 rounded-full text-emerald-600">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-display font-black text-navy-dark text-xl md:text-2xl tracking-tight">
                    Procurement File Transmitted
                  </h3>
                  <p className="text-slate-400 text-xs font-mono font-bold uppercase mt-0.5">
                    Ticket ID: UREQ-{Math.floor(100000 + Math.random() * 900000)}-DECK
                  </p>
                </div>
              </div>
              <div className="font-mono text-xs bg-[#EEF4F8] text-navy-dark border border-sky-150 px-3.5 py-1.5 rounded-sm font-bold">
                ESTIMATED RESPONSE TIMELINE: &lt; 2 HOURS
              </div>
            </div>

            {/* Client summary info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left text-xs bg-slate-50 p-4 rounded-md border border-slate-150">
              <div>
                <span className="text-[10px] text-slate-400 block font-black uppercase">CONTACT PERSON</span>
                <span className="block font-bold text-navy-dark text-sm mt-1">{submittedInquiry.name}</span>
                <span className="block text-slate-500 font-semibold mt-0.5">{submittedInquiry.email}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-black uppercase">ESTABLISHED CLIENT</span>
                <span className="block font-bold text-navy-dark text-sm mt-1">{submittedInquiry.companyName}</span>
                <span className="block text-slate-500 font-semibold mt-0.5">{submittedInquiry.phone}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-black uppercase">FINANCIAL BAND / PIPELINE</span>
                <span className="block font-bold text-[#F26419] text-sm mt-1">{submittedInquiry.budget}</span>
                <span className="block text-slate-500 font-semibold mt-0.5">Installation: {submittedInquiry.projectTimeline}</span>
              </div>
            </div>

            {/* Bundled Items lists */}
            {submittedInquiry.cartItems.length > 0 && (
              <div className="text-left space-y-3">
                <span className="text-xs font-black text-navy-dark uppercase tracking-wider block">
                  ⚙️ AUTOMATICALLY ATTACHED MACHINERY DECK
                </span>
                
                <div className="border border-slate-200 rounded-sm overflow-hidden text-xs">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-100 font-black border-b border-slate-200">
                        <th className="p-3">Model #</th>
                        <th className="p-3">Hardware Description</th>
                        <th className="p-3 text-center">Qty</th>
                        <th className="p-3 text-right">MSRP Rate</th>
                        <th className="p-3 text-right">Line Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-150 font-medium">
                      {submittedInquiry.cartItems.map((cartRecord, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50">
                          <td className="p-3 font-mono text-[11px] text-navy-dark font-extrabold">{cartRecord.model}</td>
                          <td className="p-3 text-slate-600 truncate max-w-[240px]">{cartRecord.itemName}</td>
                          <td className="p-3 text-center font-bold">{cartRecord.quantity}</td>
                          <td className="p-3 text-right font-mono text-slate-500">${cartRecord.price.toLocaleString(undefined, {minimumFractionDigits:2})}</td>
                          <td className="p-3 text-right font-mono text-navy-dark font-bold">${(cartRecord.price * cartRecord.quantity).toLocaleString(undefined, {minimumFractionDigits:2})}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Estimate Calculations */}
                {(() => {
                  const totals = getCartTotals(submittedInquiry.cartItems);
                  return (
                    <div className="flex flex-col items-end pt-2 text-xs font-semibold space-y-1.5 font-mono text-right">
                      <div>
                        <span className="text-slate-400 mr-2">MSRP Base Deck Subtotal:</span>
                        <span className="text-slate-700">${totals.originalTotal.toLocaleString(undefined, {minimumFractionDigits:2})}</span>
                      </div>
                      <div className="text-emerald-600">
                        <span className="mr-2">B2B Volume Reduction ({totals.rateText}):</span>
                        <span>-${totals.discountAmount.toLocaleString(undefined, {minimumFractionDigits:2})}</span>
                      </div>
                      <div className="text-sm font-black text-navy-dark pt-1 border-t border-slate-250 w-64 flex justify-between">
                        <span>Projected Hardware:</span>
                        <span>${totals.finalProjectedCost.toLocaleString(undefined, {minimumFractionDigits:2})}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 capitalize block pt-1 font-sans">
                        * Exact freight delivery fee, CAD alignments, and lease rates will be configured by assigned engineer.
                      </span>
                    </div>
                  );
                })()}

              </div>
            )}

            {/* Timeline info */}
            <div className="p-4 bg-emerald-50 border border-emerald-250 text-left text-xs rounded-md leading-relaxed text-emerald-800 space-y-1.5 font-medium">
              <span className="block font-black uppercase text-[11px] text-emerald-950">
                🚀 TRANSMISSION TIMELINE COMPLIANCE LOGS
              </span>
              <div>• B2B verification server verified successfully. Routing parameters established.</div>
              <div>• Certified commercial kitchen design specialist assigned: <strong>Marcus Vance (Snr Consultant)</strong>.</div>
              <div>• Your direct quote file and factory alignment metrics are being crunched. We will call you within two working hours.</div>
            </div>

            {/* Print action and Reset buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => window.print()}
                className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs uppercase font-extrabold rounded-md flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Spec Summary</span>
              </button>
              
              <button
                onClick={handleReset}
                className="flex-1 px-6 py-3 bg-navy-dark hover:bg-navy-deep text-white text-xs uppercase font-extrabold rounded-md flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Initiate Secondary Project Review</span>
                <ArrowRight className="w-4 h-4 text-safety-amber" />
              </button>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}

// Inline fallback icon for validation errors
function AlertSquare({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  );
}
