import { BillingCycle, PlanTierConfig, PlanTierId } from '../types';

export const PRICING_PLANS: PlanTierConfig[] = [
  {
    id: 'free',
    name: 'Starter Free',
    shortLabel: 'STARTER FREE',
    tagline: 'Launch a clean mobile WhatsApp catalog in 2 minutes with zero upfront cost.',
    monthlyPriceNGN: 0,
    quarterlyPriceNGN: 0,
    maxProducts: 15,
    maxMonthlyOrders: 30,
    aiCreditsPerMonth: 2,
    features: [
      { label: 'Up to 15 storefront products', included: true },
      { label: 'Up to 30 WhatsApp orders / month', included: true },
      { label: 'Standard catalog & cart checkout', included: true },
      { label: '2 sample AI status captions', included: true },
      { label: 'Custom branded short link & domain', included: false },
      { label: 'Verified payment links & QR posters', included: false }
    ],
    ctaLabel: 'Start Free Shop',
    accent: 'slate'
  },
  {
    id: 'basic',
    name: 'Basic',
    shortLabel: 'BASIC PLAN',
    tagline: 'Built for growing social sellers ready for branded links and order tracking.',
    monthlyPriceNGN: 3500,
    quarterlyPriceNGN: 9000,
    maxProducts: 50,
    maxMonthlyOrders: null,
    aiCreditsPerMonth: 15,
    features: [
      { label: 'Up to 50 storefront products', included: true },
      { label: 'Unlimited WhatsApp orders', included: true },
      { label: 'Custom branded short link (wa.lnk)', included: true },
      { label: 'Sales overview & CSV export', included: true },
      { label: '15 AI status captions / month', included: true },
      { label: 'Remove Vendorkit footer badge', included: false }
    ],
    ctaLabel: 'Upgrade to Basic',
    accent: 'sky'
  },
  {
    id: 'pro',
    name: 'Pro',
    shortLabel: 'PRO PLAN',
    badge: 'Most Popular',
    tagline: 'Full growth suite to stop fake transfer alerts and turn daily Status views into sales.',
    monthlyPriceNGN: 9000,
    quarterlyPriceNGN: 24000,
    maxProducts: 300,
    maxMonthlyOrders: null,
    aiCreditsPerMonth: 60,
    features: [
      { label: 'Up to 300 storefront products', included: true },
      { label: 'Unlimited orders & custom theme accents', included: true },
      { label: 'Verified Paystack / payment link checkout', included: true },
      { label: 'AI Logo Designer + 60 AI captions / mo', included: true },
      { label: 'Tabletop QR Stand & 9:16 Story Posters', included: true },
      { label: 'Watermark-free storefront', included: true }
    ],
    ctaLabel: 'Upgrade to Pro',
    accent: 'emerald'
  },
  {
    id: 'premium',
    name: 'Premium',
    shortLabel: 'PREMIUM PLAN',
    badge: 'Best Value',
    tagline: 'Unrestricted catalog scale for established boutiques, wholesalers & multi-staff teams.',
    monthlyPriceNGN: 20000,
    quarterlyPriceNGN: 55000,
    maxProducts: null,
    maxMonthlyOrders: null,
    aiCreditsPerMonth: null,
    features: [
      { label: 'Unlimited storefront products', included: true },
      { label: 'Unlimited orders & AI Studio credits', included: true },
      { label: 'Multi-staff access (up to 5 team seats)', included: true },
      { label: 'Wholesale & bulk pricing support', included: true },
      { label: 'Full accounting & order CSV exports', included: true },
      { label: 'Priority discount on Custom Website', included: true }
    ],
    ctaLabel: 'Go Premium',
    accent: 'purple'
  }
];

const TIER_RANK: Record<PlanTierId, number> = {
  free: 0,
  basic: 1,
  pro: 2,
  premium: 3
};

const CURRENCY_RATE_FROM_NGN: Record<string, number> = {
  NGN: 1,
  GHS: 0.01,
  KES: 0.085,
  ZAR: 0.012,
  USD: 0.00065
};

export function getPlanById(id: PlanTierId): PlanTierConfig {
  return PRICING_PLANS.find((p) => p.id === id) || PRICING_PLANS[0];
}

export function getPlanPrice(
  plan: PlanTierConfig,
  cycle: BillingCycle,
  currency: string = 'NGN'
): number {
  const baseNGN = cycle === 'quarterly' ? plan.quarterlyPriceNGN : plan.monthlyPriceNGN;
  if (baseNGN === 0) return 0;
  if (currency === 'NGN') return baseNGN;

  const rate = CURRENCY_RATE_FROM_NGN[currency] ?? CURRENCY_RATE_FROM_NGN.USD;
  const converted = baseNGN * rate;
  return converted >= 100 ? Math.round(converted / 10) * 10 : Math.max(1, Math.round(converted));
}

export function formatProductLimit(maxProducts: number | null): string {
  return maxProducts === null ? 'Unlimited products' : `Up to ${maxProducts} products`;
}

export function isHigherTier(candidate: PlanTierId, current: PlanTierId): boolean {
  return TIER_RANK[candidate] > TIER_RANK[current];
}
