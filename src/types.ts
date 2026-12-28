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
  paymentMethod: 'whatsapp_confirm' | 'payment_link';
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
