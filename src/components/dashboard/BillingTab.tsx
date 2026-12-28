import React from 'react';
import { ShopConfig } from '../../types';
import { CreditCard } from 'lucide-react';

interface BillingTabProps {
  shopConfig: ShopConfig;
  isSubscribed: boolean;
  onOpenPaystackModal: () => void;
}

export default function BillingTab({
  shopConfig,
  isSubscribed,
  onOpenPaystackModal
}: BillingTabProps) {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="p-4 bg-purple-950/5 border border-purple-500/10 rounded-2xl flex items-start gap-3.5">
        <CreditCard className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-bold text-slate-800">SaaS Monetization & Paystack Upgrades</h4>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Simulate the actual SaaS checkout experience. Overcome friction in African SaaS monetization by deploying local secure dynamic gateways!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Plan Card 1: Starter */}
        <div className="bg-white border-2 border-slate-100 p-6 rounded-2xl flex flex-col justify-between relative shadow-xs">
          <div>
            <span className="text-[10px] font-mono font-bold text-slate-400 block mb-1">CURRENT ACTIVE STATUS</span>
            <h3 className="text-base font-extrabold text-slate-800">Starter Free Account</h3>
            <p className="text-[11px] text-slate-500 mt-1">
              Free standard mobile catalog mapping for micro businesses starting out.
            </p>

            <div className="my-4 text-2xl font-mono font-extrabold text-slate-950">
              {shopConfig.currencySymbol}0{' '}
              <span className="text-xs font-sans text-slate-400 font-normal">/ month forever</span>
            </div>

            <ul className="space-y-2 text-[11px] text-slate-600 border-t border-slate-50 pt-4">
              <li className="flex items-center gap-2">✔ Mapping of up to 5 storefront products</li>
              <li className="flex items-center gap-2">✔ Standard catalog design & templates</li>
              <li className="flex items-center gap-2">✔ Direct outbound WhatsApp text</li>
              <li className="text-slate-400">✖ Custom domain link name support</li>
              <li className="text-slate-400">✖ AI automatic product descriptions</li>
            </ul>
          </div>

          <div className="mt-6 bg-slate-100 p-2.5 text-center text-[10px] font-bold text-slate-500 rounded-xl">
            {isSubscribed ? 'Restricted / Downgraded' : 'Active Free Account'}
          </div>
        </div>

        {/* Plan Card 2: Pro */}
        <div
          className={`bg-white border-2 p-6 rounded-2xl flex flex-col justify-between relative shadow-md transition-all ${
            isSubscribed
              ? 'border-emerald-500 shadow-emerald-500/5'
              : 'border-purple-200 shadow-purple-500/5 hover:-translate-y-0.5'
          }`}
        >
          {!isSubscribed && (
            <span className="absolute -top-3 right-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-extrabold text-[9px] font-mono py-1 px-3 rounded-full uppercase tracking-wider shadow-xs">
              Popular
            </span>
          )}

          <div>
            <span className="text-[10px] font-mono font-bold text-purple-600 block mb-1">SME SELLER PRO</span>
            <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-1.5">
              Vendor Pro Tier
              <span className="bg-purple-100 text-purple-800 font-bold text-[9px] px-2 py-0.5 rounded-full">
                Scale conversions
              </span>
            </h3>
            <p className="text-[11px] text-slate-500 mt-1">
              Unlock massive catalog sizes, automated marketing copy tools, and advanced metrics reports.
            </p>

            <div className="my-4 text-2xl font-mono font-extrabold text-slate-950 flex items-baseline gap-1">
              {shopConfig.currencySymbol}7,500
              <span className="text-xs font-sans text-slate-400 font-normal">/ month</span>
            </div>

            <ul className="space-y-2 text-[11px] text-slate-600 border-t border-purple-50 pt-4">
              <li className="flex items-center gap-2">✔ Unlimited products catalog items mapping</li>
              <li className="flex items-center gap-2">✔ Premium color theme accents configurations</li>
              <li className="flex items-center gap-2">✔ AI status templates copy tools unlocked</li>
              <li className="flex items-center gap-2">✔ Standard user analytics tracking active</li>
              <li className="flex items-center gap-2">✔ Paystack online client direct links support</li>
            </ul>
          </div>

          {isSubscribed ? (
            <div className="mt-6 bg-emerald-50 border border-emerald-200 p-2.5 text-center text-[10px] font-extrabold text-emerald-800 rounded-xl">
              ✓ Vendor Pro Activated - Billing active
            </div>
          ) : (
            <button
              onClick={onOpenPaystackModal}
              className="mt-6 w-full text-center text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 font-bold text-xs py-2.5 rounded-xl cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-1.5 shadow-md shadow-purple-500/10"
            >
              🚀 Upgrade Now to Pro plan
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
