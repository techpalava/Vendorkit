export type PlanTierId = 'free' | 'basic' | 'pro' | 'premium';

export type BillingCycle = 'monthly' | 'quarterly';

export interface PlanTierConfig {
  id: PlanTierId;
  name: string;
  shortLabel: string;
  badge?: string;
  tagline: string;
  monthlyPriceNGN: number;
  quarterlyPriceNGN: number;
  maxProducts: number | null;
  maxMonthlyOrders: number | null;
  aiCreditsPerMonth: number | null;
  features: { label: string; included: boolean }[];
  ctaLabel: string;
  accent: 'slate' | 'sky' | 'emerald' | 'purple';
}

export interface ShopConfig {
  name: string;
  slug?: string;
  niche: string;
  phone: string;
  currency: string;
  currencySymbol: string;
  slogan: string;
  logoUrl?: string;
  themeColor: string;
  paystackLink?: string;
  planTier?: PlanTierId;
}

export interface Product {
  id: string;
  title: string;
  price: number;
  category: string;
  imageUrl: string;
  description: string;
  inStock: boolean;
  stockRemaining?: number;
  paymentLink?: string;
  isVisible?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  deliveryType: 'delivery' | 'pickup';
  deliveryZone?: string;
  deliveryFee?: number;
  paymentMethod: 'whatsapp_confirm' | 'payment_link';
  paymentVerified?: boolean;
  paymentRef?: string;
  items: {
    productId: string;
    title: string;
    price: number;
    quantity: number;
  }[];
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'dispatched' | 'completed' | 'cancelled';
  timestamp: string;
  dateString?: string;
  whatsappMessageContent: string;
}

export interface StrategySection {
  id: string;
  title: string;
  icon: string;
  category: 'vision' | 'product' | 'marketing' | 'tech';
  shortDesc: string;
  content: string; // Markdown/HTML structured
}
