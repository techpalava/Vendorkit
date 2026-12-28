import React, { useState } from 'react';
import { STRATEGY_SECTIONS } from '../data/strategyData';
import { getPlanById, PRICING_PLANS } from '../data/pricingPlans';
import { PlanTierId } from '../types';
import { 
  Compass, Zap, Activity, Eye, Share2, DollarSign, Database, TrendingUp,
  BookOpen, Calculator, Sparkles, AlertCircle, RefreshCw, BarChart2
} from 'lucide-react';

const iconMap: { [key: string]: any } = {
  Compass,
  Zap,
  Activity,
  Eye,
  Share2,
  DollarSign,
  Database,
  TrendingUp
};

export default function SaaSStrategyPortal() {
  const [selectedSection, setSelectedSection] = useState<string>(STRATEGY_SECTIONS[0].id);
  const [activeTab, setActiveTab] = useState<'pitch' | 'calculator'>('pitch');

  // ROI Calculator states
  const [hoursWasted, setHoursWasted] = useState<number>(4);
  const [avgPrice, setAvgPrice] = useState<number>(12000); // 12,000 NGN or KSh/₵-equivalent
  const [currencySymbol, setCurrencySymbol] = useState<string>('₦');
  const [ordersPerDay, setOrdersPerDay] = useState<number>(5);
  const [costPerHour, setCostPerHour] = useState<number>(1500); // Worth of business owner's time hourly
  const [selectedRoiTier, setSelectedRoiTier] = useState<PlanTierId>('pro');

  // ROI Calculations
  const selectedTierConfig = getPlanById(selectedRoiTier);
  const hoursSavedPerMonth = Math.round(hoursWasted * 26 * 0.75); // Assumes 75% repetitive reduction
  const OwnerTimeValueGain = hoursSavedPerMonth * costPerHour;
  const currentMonthlyRevenue = ordersPerDay * avgPrice * 26;
  const salesIncreaseMultiplier = 0.18; // Assumes 18% lift (conservative)
  const expandedRevenueGain = Math.round(currentMonthlyRevenue * salesIncreaseMultiplier);
  const pricingProModel = selectedTierConfig.monthlyPriceNGN || 3500;
  const totalFinancialImpact = OwnerTimeValueGain + expandedRevenueGain;
  const roiMultiple = (totalFinancialImpact / pricingProModel).toFixed(1);

  return (
    <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl overflow-hidden shadow-2xl flex flex-col h-full" id="saas-strategy-portal">
      {/* Portal Header */}
      <div className="bg-slate-950 p-4 sm:p-6 border-b border-slate-800 flex justify-between items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-mono px-2.5 py-1 rounded-full uppercase tracking-wider font-semibold border border-emerald-500/20">
              SaaS Strategy Hub
            </span>
            <span className="text-[10px] text-amber-400 font-mono bg-amber-500/10 px-2 py-1 rounded-full border border-amber-500/20 font-semibold uppercase">
              15-Point Startup Plan
            </span>
          </div>
          <h2 className="text-base sm:text-xl font-bold font-sans tracking-tight text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-400 shrink-0" />
            WhatsApp Store SaaS Playbook
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Comprehensive business layout, schema database design, and ROI matrix for African Web3/Commerce VC presentation.
          </p>
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="flex border-b border-slate-800 bg-slate-950 font-mono text-[11px] sm:text-xs">
        <button
          onClick={() => setActiveTab('pitch')}
          className={`flex-1 py-3 px-2.5 sm:px-4 text-center border-b-2 flex items-center justify-center gap-1.5 sm:gap-2 transition-all font-semibold cursor-pointer ${
            activeTab === 'pitch' 
              ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span className="truncate">Launch Playbook</span>
        </button>
        <button
          onClick={() => setActiveTab('calculator')}
          className={`flex-1 py-3 px-2.5 sm:px-4 text-center border-b-2 flex items-center justify-center gap-1.5 sm:gap-2 transition-all font-semibold cursor-pointer ${
            activeTab === 'calculator' 
              ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Calculator className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span className="truncate">ROI Simulator</span>
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
        {activeTab === 'pitch' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 lg:h-full">
            {/* Mobile chapter dropdown selector */}
            <div className="lg:hidden space-y-1.5">
              <label
                htmlFor="mobile-playbook-chapter"
                className="block text-[10px] font-mono uppercase tracking-wider text-slate-400"
              >
                Choose Playbook Chapter ({STRATEGY_SECTIONS.length})
              </label>
              <select
                id="mobile-playbook-chapter"
                value={selectedSection}
                onChange={(e) => setSelectedSection(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs font-semibold text-white focus:outline-none focus:border-emerald-500"
              >
                {STRATEGY_SECTIONS.map((section) => (
                  <option key={section.id} value={section.id}>
                    {section.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Desktop Sidebar list */}
            <div className="hidden lg:flex lg:col-span-5 flex-col gap-2.5 max-h-[500px] overflow-y-auto pr-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 px-1">Choose Playbook Chapter</span>
              {STRATEGY_SECTIONS.map((section) => {
                const IconComponent = iconMap[section.icon] || Compass;
                const isSelected = selectedSection === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => setSelectedSection(section.id)}
                    className={`text-left p-3 rounded-xl transition-all border flex gap-3 ${
                      isSelected
                        ? 'bg-emerald-500/10 border-emerald-500/40 text-white'
                        : 'bg-slate-950/40 hover:bg-slate-800/50 border-slate-800/50 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${isSelected ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-900 text-slate-500'}`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-xs text-slate-200 leading-tight">{section.title}</h4>
                      <p className="text-[10px] text-slate-500 mt-1 line-clamp-1">{section.shortDesc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Structured details display */}
            <div className="lg:col-span-7 bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-y-auto">
              {STRATEGY_SECTIONS.map((section) => {
                if (section.id !== selectedSection) return null;
                return (
                  <div key={section.id} className="prose prose-invert prose-emerald max-w-none">
                    <div className="flex items-center gap-2.5 mb-2 pb-3 border-b border-slate-800">
                      <span className="text-[10px] font-mono text-emerald-400 uppercase bg-emerald-500/10 px-2 py-0.5 rounded">
                        {section.category}
                      </span>
                    </div>
                    <div 
                      className="text-slate-300 text-xs leading-relaxed space-y-4"
                      dangerouslySetInnerHTML={{ __html: section.content }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="max-w-xl mx-auto space-y-6">
            <div className="bg-emerald-950/30 border border-emerald-500/10 p-5 rounded-2xl flex items-start gap-4">
              <AlertCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div className="text-xs">
                <h4 className="font-bold text-white mb-1">Prove Your ROI to African Merchants</h4>
                <p className="text-slate-400">
                  Most vendors are skeptical of online tool prices. Demonstrating that saving just 3 repetition hours daily converts to actual increased business wealth helps overcome standard SaaS checkout blocks.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-950/50 p-6 rounded-2xl border border-slate-800">
              {/* Inputs */}
              <div className="space-y-4">
                <h3 className="font-mono text-xs text-slate-400 font-bold uppercase tracking-wider pb-2 border-b border-slate-800">
                  Merchant Input Parameters
                </h3>
                
                <div>
                  <label className="block text-[11px] text-slate-400 mb-2">Hourly Worth of Vendor's Time</label>
                  <div className="flex gap-2">
                    <select 
                      value={currencySymbol} 
                      onChange={(e) => {
                        const s = e.target.value;
                        setCurrencySymbol(s);
                        if (s === '₦') { setAvgPrice(12000); setCostPerHour(1500); }
                        else if (s === '₵') { setAvgPrice(350); setCostPerHour(35); }
                        else if (s === 'KSh') { setAvgPrice(2500); setCostPerHour(250); }
                        else { setAvgPrice(30); setCostPerHour(15); }
                      }}
                      className="bg-slate-900 border border-slate-800 rounded px-2 text-xs focus:ring-1 focus:ring-emerald-500 text-white outline-none"
                    >
                      <option value="₦">NGN (₦)</option>
                      <option value="₵">GHS (₵)</option>
                      <option value="KSh">KES (KSh)</option>
                      <option value="$">USD ($)</option>
                    </select>
                    <input 
                      type="number" 
                      value={costPerHour}
                      onChange={(e) => setCostPerHour(parseInt(e.target.value) || 0)}
                      className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Hours Repetitively Replying on WhatsApp Daily</label>
                  <input 
                    type="range" 
                    min="1" 
                    max="8" 
                    value={hoursWasted}
                    onChange={(e) => setHoursWasted(parseInt(e.target.value))}
                    className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                    <span>1 Hour</span>
                    <span className="text-emerald-400 font-bold">{hoursWasted} Hours/Day</span>
                    <span>8 Hours</span>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Average Selling Price per Product</label>
                  <input 
                    type="number" 
                    value={avgPrice}
                    onChange={(e) => setAvgPrice(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Incoming Inquiries/Orders handled daily</label>
                  <input 
                    type="number" 
                    value={ordersPerDay}
                    onChange={(e) => setOrdersPerDay(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Compare Against Paid Tier</label>
                  <select
                    value={selectedRoiTier}
                    onChange={(e) => setSelectedRoiTier(e.target.value as PlanTierId)}
                    className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
                  >
                    {PRICING_PLANS.filter((p) => p.monthlyPriceNGN > 0).map((plan) => (
                      <option key={plan.id} value={plan.id}>
                        {plan.name} (₦{plan.monthlyPriceNGN.toLocaleString()}/mo)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Results View */}
              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800/80 flex flex-col justify-between">
                <div className="space-y-4">
                  <h3 className="font-mono text-xs text-slate-400 font-bold uppercase tracking-wider pb-2 border-b border-slate-800">
                    Calculated Value Creation (Monthly)
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-900 p-2.5 rounded border border-slate-800/60">
                      <span className="text-[10px] text-slate-400 block font-sans">Owner Time Saved</span>
                      <span className="text-sm font-bold text-emerald-400 font-mono">~{hoursSavedPerMonth} Hours</span>
                    </div>

                    <div className="bg-slate-900 p-2.5 rounded border border-slate-800/60">
                      <span className="text-[10px] text-slate-400 block font-sans">Value of Saved Time</span>
                      <span className="text-sm font-bold text-slate-200 font-mono">{currencySymbol}{OwnerTimeValueGain.toLocaleString()}</span>
                    </div>

                    <div className="bg-slate-900 p-2.5 rounded border border-slate-800/60">
                      <span className="text-[10px] text-slate-400 block font-sans">Conversion Value Gain</span>
                      <span className="text-sm font-bold text-slate-200 font-mono">{currencySymbol}{expandedRevenueGain.toLocaleString()}</span>
                    </div>

                    <div className="bg-slate-900 p-2.5 rounded border border-slate-800/60">
                      <span className="text-[10px] text-slate-400 block font-sans">{selectedTierConfig.name} Subscription</span>
                      <span className="text-sm font-bold text-red-400 font-mono">{currencySymbol}{pricingProModel.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="p-4 bg-emerald-900/10 border border-emerald-500/20 rounded-lg text-center">
                    <span className="text-[10px] text-emerald-400 block uppercase tracking-wider font-semibold font-mono mb-1">
                      Total Business Financial Impact
                    </span>
                    <div className="text-2xl font-bold text-emerald-400 font-mono">
                      {currencySymbol}{totalFinancialImpact.toLocaleString()}
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1">
                      Time value gained plus 18% customer cart conversion lift.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-900 text-center flex justify-between items-center bg-slate-900/40 p-2.5 rounded mt-4">
                  <span className="text-[11px] font-bold text-slate-300">ROI Return on Subscription:</span>
                  <span className="text-xs font-mono font-bold text-amber-400 px-2 py-0.5 bg-amber-500/10 rounded border border-amber-500/20">
                    {roiMultiple}x Value Return!
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
