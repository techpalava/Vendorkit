import React from 'react';
import { BillingCycle, PlanTierConfig, ShopConfig } from '../../types';
import { getPlanPrice } from '../../data/pricingPlans';

interface PaystackModalProps {
  isOpen: boolean;
  shopConfig: ShopConfig;
  targetPlan: PlanTierConfig | null;
  billingCycle: BillingCycle;
  onClose: () => void;
  onSuccess: (e: React.FormEvent) => void;
}

export default function PaystackModal({
  isOpen,
  shopConfig,
  targetPlan,
  billingCycle,
  onClose,
  onSuccess
}: PaystackModalProps) {
  if (!isOpen || !targetPlan) return null;

  const amount = getPlanPrice(targetPlan, billingCycle, shopConfig.currency);
  const formattedAmount = `${shopConfig.currencySymbol}${amount.toLocaleString()}.00`;

  return (
    <div
      className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center z-50 p-4 sm:p-6 animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[90vh]">
        {/* Paystack Header style */}
        <div className="bg-teal-900 text-white p-5 flex justify-between items-center relative overflow-hidden shrink-0 gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-mono tracking-wider text-teal-300">
                PAYSTACK GATEWAY
              </span>
              <span className="bg-white/15 text-[9px] font-mono px-2 py-0.5 rounded uppercase font-semibold">
                TESTING
              </span>
            </div>
            <h3 className="text-sm font-extrabold text-slate-200 mt-0.5">
              Upgrade to {targetPlan.name} ({billingCycle === 'quarterly' ? 'Quarterly' : 'Monthly'})
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close Paystack modal"
            onClick={onClose}
            className="text-white/75 hover:text-white w-8 h-8 flex items-center justify-center hover:bg-white/15 rounded-full cursor-pointer shrink-0"
          >
            ✕
          </button>
        </div>

        <form onSubmit={onSuccess} className="p-5 space-y-4">
          <div className="bg-teal-50 border border-teal-100 p-3 rounded-lg flex justify-between items-center text-xs">
            <span className="text-teal-900 font-bold">Total Amount Due</span>
            <span className="font-mono text-teal-900 font-extrabold">{formattedAmount}</span>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase">Card Number</label>
              <input
                type="text"
                required
                defaultValue="4012 8821 9904 1251"
                placeholder="Card digits"
                className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-xs font-mono"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase">Expiration</label>
                <input
                  type="text"
                  required
                  defaultValue="12 / 28"
                  className="w-full bg-slate-50 border border-slate-200 p-2 rounded text-xs text-center font-mono"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase">CVV</label>
                <input
                  type="password"
                  required
                  defaultValue="381"
                  className="w-full bg-slate-50 border border-slate-200 p-2 rounded text-xs text-center font-mono"
                />
              </div>
            </div>
          </div>

          <div className="text-[10px] text-slate-400 text-center leading-relaxed">
            Your credentials are secured with end-to-end sandbox banking guidelines. No real deductions apply.
          </div>

          <button
            type="submit"
            className="w-full text-white bg-teal-600 hover:bg-teal-700 font-bold py-2.5 rounded-lg text-xs cursor-pointer transition-all uppercase tracking-wide flex items-center justify-center gap-1.5"
          >
            <span>🔒 Pay {formattedAmount}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
