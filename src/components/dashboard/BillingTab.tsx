import React from 'react';
import { BillingCycle, PlanTierId, ShopConfig } from '../../types';
import { Check, CreditCard, Globe, Sparkles, X } from 'lucide-react';
import {
  formatProductLimit,
  getPlanPrice,
  isHigherTier,
  PRICING_PLANS
} from '../../data/pricingPlans';
import { ShowToastFn } from './dashboardTypes';

interface BillingTabProps {
  shopConfig: ShopConfig;
  activePlan: PlanTierId;
  billingCycle: BillingCycle;
  setBillingCycle: React.Dispatch<React.SetStateAction<BillingCycle>>;
  onSelectUpgrade: (planId: PlanTierId) => void;
  showToast: ShowToastFn;
}

export default function BillingTab({
  shopConfig,
  activePlan,
  billingCycle,
  setBillingCycle,
  onSelectUpgrade,
  showToast
}: BillingTabProps) {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header & Billing Cycle Toggle */}
      <div className="p-4 bg-purple-950/5 border border-purple-500/10 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <CreditCard className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-slate-800">4-Tier Monetization & Paystack Upgrades</h4>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Flexible plans built for African SMEs — scale from Starter Free to Unlimited Enterprise with zero sales commission.
            </p>
          </div>
        </div>

        <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setBillingCycle('monthly')}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-all ${
              billingCycle === 'monthly' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBillingCycle('quarterly')}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-all flex items-center gap-1 ${
              billingCycle === 'quarterly' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <span>Quarterly</span>
            <span className="bg-emerald-100 text-emerald-800 text-[8px] px-1.5 py-0.5 rounded-full font-extrabold">
              Save ~15%
            </span>
          </button>
        </div>
      </div>

      {/* 4-Tier Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {PRICING_PLANS.map((plan) => {
          const isCurrent = plan.id === activePlan;
          const canUpgrade = isHigherTier(plan.id, activePlan);
          const price = getPlanPrice(plan, billingCycle, shopConfig.currency);
          const cycleSuffix = billingCycle === 'quarterly' ? '/ qtr' : '/ mo';

          const borderClass = isCurrent
            ? 'border-emerald-500 shadow-md shadow-emerald-500/5'
            : plan.id === 'pro'
              ? 'border-emerald-200 shadow-sm hover:-translate-y-0.5'
              : plan.id === 'premium'
                ? 'border-purple-200 shadow-sm hover:-translate-y-0.5'
                : 'border-slate-200/80 shadow-xs hover:border-slate-300';

          return (
            <div
              key={plan.id}
              className={`bg-white border-2 p-5 rounded-2xl flex flex-col justify-between relative transition-all ${borderClass}`}
            >
              {plan.badge && !isCurrent && (
                <span
                  className={`absolute -top-3 right-4 text-white font-extrabold text-[8.5px] font-mono py-0.5 px-2.5 rounded-full uppercase tracking-wider shadow-xs ${
                    plan.id === 'premium'
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600'
                      : 'bg-emerald-600'
                  }`}
                >
                  {plan.badge}
                </span>
              )}

              {isCurrent && (
                <span className="absolute -top-3 right-4 bg-emerald-600 text-white font-extrabold text-[8.5px] font-mono py-0.5 px-2.5 rounded-full uppercase tracking-wider shadow-xs">
                  Active Plan
                </span>
              )}

              <div>
                <span
                  className={`text-[9.5px] font-mono font-bold block mb-1 uppercase ${
                    plan.accent === 'purple'
                      ? 'text-purple-600'
                      : plan.accent === 'emerald'
                        ? 'text-emerald-600'
                        : plan.accent === 'sky'
                          ? 'text-sky-600'
                          : 'text-slate-400'
                  }`}
                >
                  {plan.shortLabel}
                </span>
                <h3 className="text-sm font-extrabold text-slate-800">{plan.name}</h3>
                <p className="text-[10.5px] text-slate-500 mt-1 leading-relaxed min-h-[34px]">
                  {plan.tagline}
                </p>

                <div className="my-4 flex items-baseline gap-1">
                  <span className="text-2xl font-mono font-extrabold text-slate-900">
                    {shopConfig.currencySymbol}
                    {price.toLocaleString()}
                  </span>
                  <span className="text-[11px] font-sans text-slate-400">
                    {price === 0 ? '/ forever' : cycleSuffix}
                  </span>
                </div>

                <div className="mb-3 inline-flex items-center gap-1 text-[9.5px] font-mono font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200/70">
                  {formatProductLimit(plan.maxProducts)}
                </div>

                <ul className="space-y-2 text-[10.5px] text-slate-600 border-t border-slate-100 pt-3.5">
                  {plan.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className={`flex items-start gap-1.5 ${
                        feat.included ? 'text-slate-700' : 'text-slate-400 line-through'
                      }`}
                    >
                      {feat.included ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      ) : (
                        <X className="w-3.5 h-3.5 text-slate-300 shrink-0 mt-0.5" />
                      )}
                      <span>{feat.label}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                {isCurrent ? (
                  <div className="bg-emerald-50 border border-emerald-200 p-2 text-center text-[10px] font-extrabold text-emerald-800 rounded-xl">
                    ✓ Current Active Plan
                  </div>
                ) : canUpgrade ? (
                  <button
                    type="button"
                    onClick={() => onSelectUpgrade(plan.id)}
                    className={`w-full text-center text-white font-bold text-xs py-2.5 rounded-xl cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-1.5 shadow-sm ${
                      plan.id === 'premium'
                        ? 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700'
                        : plan.id === 'pro'
                          ? 'bg-emerald-600 hover:bg-emerald-700'
                          : 'bg-sky-600 hover:bg-sky-700'
                    }`}
                  >
                    {plan.ctaLabel}
                  </button>
                ) : (
                  <div className="bg-slate-100 p-2 text-center text-[10px] font-bold text-slate-500 rounded-xl">
                    Included in your plan
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Standalone Custom Website Upsell */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950 text-white rounded-2xl p-5 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-lg">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[9.5px] font-mono uppercase tracking-wider text-amber-300 font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            High-Growth Upsell
          </div>
          <h4 className="text-sm font-extrabold flex items-center gap-2">
            <Globe className="w-4 h-4 text-emerald-400 shrink-0" />
            Outgrowing a Storefront Link? Get a Standalone Custom Website
          </h4>
          <p className="text-[11px] text-slate-300 max-w-2xl leading-relaxed">
            Upgrade to a bespoke e-commerce webstore on your own <code className="text-emerald-300">.com</code> /{' '}
            <code className="text-emerald-300">.com.ng</code> domain with full SEO, custom checkout, and synced WhatsApp order routing.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            showToast(
              'Custom Website inquiry logged! Our onboarding team will reach out with package options.',
              'info'
            )
          }
          className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs px-4 py-2.5 rounded-xl cursor-pointer transition-all shrink-0 whitespace-nowrap"
        >
          Request Custom Website →
        </button>
      </div>
    </div>
  );
}
