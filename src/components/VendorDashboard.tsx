import React, { useState, useEffect } from 'react';
import { ShopConfig, Product, Order } from '../types';
import { 
  ShoppingBag, TrendingUp, Coins, Users, PlusCircle, Trash, Check, CheckCircle2, 
  Sparkles, Share2, CreditCard, ArrowUpRight, Copy, ExternalLink, RefreshCw, Calendar, Download,
  FolderKanban, Tag, QrCode, Megaphone, HelpCircle, ChevronLeft, ChevronRight, MessageCircle, Phone,
  Eye, EyeOff, Link2, Scissors, Globe
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie,
  Legend
} from 'recharts';

interface VendorDashboardProps {
  shopConfig: ShopConfig;
  setShopConfig: React.Dispatch<React.SetStateAction<ShopConfig>>;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
}

const STOCK_CREATIVE_IMAGES = [
  'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80'
];

const BULK_TEMPLATES = [
  {
    name: "👗 Fashion & Apparel Boutique",
    id: "fashion",
    description: "Premium essentials for modern clothing & fashion stores.",
    items: [
      {
        title: "Bespoke Linen Dress",
        price: 15000,
        category: "Clothing",
        imageUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
        description: "Elegant, lightweight organic linen dress designed for everyday comfort."
      },
      {
        title: "Classic Denim Jacket",
        price: 18500,
        category: "Clothing",
        imageUrl: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80",
        description: "Vintage-washed sturdy denim jacket with signature button details."
      },
      {
        title: "Handcrafted Silk Scarf",
        price: 6500,
        category: "Accessories",
        imageUrl: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=600&q=80",
        description: "Pure mulberry silk with vibrant organic dye patterns."
      },
      {
        title: "Premium Chelsea Boots",
        price: 29900,
        category: "Footwear",
        imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
        description: "Water-resistant genuine suede leather boots with elastic side panels."
      }
    ]
  },
  {
    name: "🔌 Tech Essentials & Gadgets",
    id: "tech",
    description: "Must-have smart devices and charging accessories.",
    items: [
      {
        title: "Pro Wireless Earbuds",
        price: 22000,
        category: "Audio",
        imageUrl: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80",
        description: "Active noise cancellation, deep bass, and 30-hour total battery life."
      },
      {
        title: "Smart Sports Watch Active",
        price: 35000,
        category: "Wearables",
        imageUrl: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80",
        description: "Real-time heart rate tracking, oxygen sensor, and built-in workout modes."
      },
      {
        title: "Fast GaN Wall Charger 65W",
        price: 8500,
        category: "Accessories",
        imageUrl: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80",
        description: "Ultra-compact Gallium Nitride tech with dual USB-C ports."
      },
      {
        title: "Aluminum Phone & Tablet Stand",
        price: 4800,
        category: "Accessories",
        imageUrl: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=600&q=80",
        description: "Fully adjustable multi-angle stand with soft anti-slip silicone pads."
      }
    ]
  },
  {
    name: "💄 Cosmetics & Personal Care",
    id: "beauty",
    description: "Daily self-care, skincare serums, and premium cosmetics.",
    items: [
      {
        title: "Hyaluronic Acid Glow Serum",
        price: 9500,
        category: "Skincare",
        imageUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
        description: "Provides multi-depth hydration and visible plumping for all skin types."
      },
      {
        title: "Matte Liquid Lipstick Set",
        price: 11000,
        category: "Makeup",
        imageUrl: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80",
        description: "Smudge-proof, highly pigmented liquid lipsticks in 4 signature shades."
      },
      {
        title: "Volcanic Clay Detox Mask",
        price: 7200,
        category: "Skincare",
        imageUrl: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=600&q=80",
        description: "Sourced from real volcanic minerals, deep-cleans pores and brightens tone."
      },
      {
        title: "Nourishing Night Face Cream",
        price: 13500,
        category: "Skincare",
        imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
        description: "Infused with peptide complex and shea butter for intense overnight cell repair."
      }
    ]
  },
  {
    name: "🍪 Food, Bakery & Pantry",
    id: "food",
    description: "Delicious gourmet food items, spices, and baked goods.",
    items: [
      {
        title: "Gourmet Chocolate Chip Cookies",
        price: 3200,
        category: "Bakery",
        imageUrl: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=600&q=80",
        description: "Freshly baked daily with real dark chocolate chunks and sea salt flakes."
      },
      {
        title: "Honey Roasted Cashew Nuts",
        price: 4500,
        category: "Pantry",
        imageUrl: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80",
        description: "Honey-glazed organic cashews roasted to golden crispy deliciousness."
      },
      {
        title: "Premium Herbal Tea Blend",
        price: 3900,
        category: "Beverages",
        imageUrl: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80",
        description: "Calming blend of organic lavender, wild chamomile flowers, and lemongrass."
      },
      {
        title: "Signature Hot Chili Sauce",
        price: 2500,
        category: "Pantry",
        imageUrl: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80",
        description: "Spicy and tangy habanero-infused chili hot sauce, small-batch crafted."
      }
    ]
  }
];

export default function VendorDashboard({ 
  shopConfig, setShopConfig, products, setProducts, orders, setOrders 
}: VendorDashboardProps) {
  
  const [activeTab, setActiveTab] = useState<'overview' | 'inventory' | 'orders' | 'ai_magic' | 'billing' | 'viral_launch'>('overview');
  
  // Inventory form helpers
  const [newTitle, setNewTitle] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newCategory, setNewCategory] = useState('Best Sellers');
  const [newDescription, setNewDescription] = useState('');
  const [newImgIndex, setNewImgIndex] = useState(0);
  const [newStockRemaining, setNewStockRemaining] = useState('10');

  // Bulk Template states
  const [inventoryActionTab, setInventoryActionTab] = useState<'single' | 'bulk'>('single');
  const [selectedBulkTemplateId, setSelectedBulkTemplateId] = useState<string>('fashion');
  const [bulkStockQty, setBulkStockQty] = useState<string>('15');

  // Custom Category and Filtering states
  const [customCategories, setCustomCategories] = useState<string[]>(() => {
    const defaults = ['Best Sellers', 'New Launch', 'Clearance', 'Preorders'];
    const existing = products.map(p => p.category);
    const combined = Array.from(new Set([...defaults, ...existing])).filter(Boolean);
    return combined;
  });
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');
  const [categoryManagementOpen, setCategoryManagementOpen] = useState(false);
  const [newCustomCategoryInput, setNewCustomCategoryInput] = useState('');
  const [editingCategoryName, setEditingCategoryName] = useState<string | null>(null);
  const [editingCategoryValue, setEditingCategoryValue] = useState('');
  const [chartMetric, setChartMetric] = useState<'revenue' | 'orders'>('revenue');
  
  // AI Magic Status generators
  const [selectedAIProduct, setSelectedAIProduct] = useState<string>('general');
  const [selectedAITone, setSelectedAITone] = useState<'urgent' | 'casual' | 'funny' | 'bold' | 'discount'>('urgent');
  const [generatedCaptions, setGeneratedCaptions] = useState<Array<{ caption: string; headline: string }>>([]);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [activeCaptionIndex, setActiveCaptionIndex] = useState<number>(0);

  // AI Custom Logo Generator States
  const [subAiTab, setSubAiTab] = useState<'captions' | 'logo'>('captions');
  const [logoStyle, setLogoStyle] = useState<'minimalist' | 'luxury' | 'playful' | 'cyber' | 'handcrafted'>('minimalist');
  const [isGeneratingLogo, setIsGeneratingLogo] = useState(false);
  const [generatedLogoUrl, setGeneratedLogoUrl] = useState<string | null>(null);
  const [logoError, setLogoError] = useState<string | null>(null);

  const handleGenerateLogo = async () => {
    setIsGeneratingLogo(true);
    setLogoError(null);
    try {
      const response = await fetch('/api/generate-logo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          shopName: shopConfig.name,
          niche: shopConfig.niche,
          style: logoStyle
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || 'Server error generating logo');
      }

      const data = await response.json();
      if (data.image) {
        setGeneratedLogoUrl(data.image);
      } else {
        throw new Error('Image data was empty');
      }
    } catch (err: any) {
      console.error(err);
      setLogoError(err.message || 'Failed to design custom logo. Please verify connection and retry.');
    } finally {
      setIsGeneratingLogo(false);
    }
  };

  const handleApplyLogo = () => {
    if (!generatedLogoUrl) return;
    setShopConfig(prev => ({
      ...prev,
      logoUrl: generatedLogoUrl
    }));
  };

  // Billing states
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [showPaystackModal, setShowPaystackModal] = useState(false);

  // Branded shortened URL states
  const [shortUrl, setShortUrl] = useState<string>('');
  const [shortDomain, setShortDomain] = useState<string>('wa.lnk');
  const [shortSlug, setShortSlug] = useState<string>(shopConfig.name.toLowerCase().replace(/\s+/g, ''));
  const [isGeneratingShortUrl, setIsGeneratingShortUrl] = useState<boolean>(false);

  const getActiveStoreLink = () => {
    return shortUrl || `wa.store/${shopConfig.name.toLowerCase().replace(/\s+/g, '-')}`;
  };

  // Share Store states
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareContactName, setShareContactName] = useState('My WhatsApp Status');
  const [shareCustomMsg, setShareCustomMsg] = useState(
    `🚀 Check out our amazing storefront catalog at *${shopConfig.name}*! \n\nNo longer waste time waiting for replies in DMs. You can view all our premium products, prices, and complete single-tap order checkout in seconds! 👇\n\n🌐 wa.store/${shopConfig.name.toLowerCase().replace(/\s+/g, '-')}`
  );

  useEffect(() => {
    const finalLink = getActiveStoreLink();
    setShareCustomMsg(
      `🚀 Check out our amazing storefront catalog at *${shopConfig.name}*! \n\nNo longer waste time waiting for replies in DMs. You can view all our premium products, prices, and complete single-tap order checkout in seconds! 👇\n\n🌐 ${finalLink}`
    );
  }, [shortUrl, shopConfig.name]);

  const handleGenerateShortUrl = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!shortSlug.trim()) {
      alert("Please enter a custom slug!");
      return;
    }
    setIsGeneratingShortUrl(true);
    
    // Simulate high-speed route optimization network request
    setTimeout(() => {
      const sanitizedSlug = shortSlug.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '-');
      const generatedLink = `${shortDomain}/${sanitizedSlug}`;
      setShortUrl(generatedLink);
      setIsGeneratingShortUrl(false);
      alert(`🎉 Success! Branded short link is live and fully linked: ${generatedLink}`);
    }, 1200);
  };

  const [isSimulatingSend, setIsSimulatingSend] = useState(false);
  const [simulatedStatus, setSimulatedStatus] = useState<'idle' | 'linking' | 'sending' | 'completed'>('idle');

  const handleLaunchRealWhatsApp = () => {
    const encoded = encodeURIComponent(shareCustomMsg);
    const link = `https://api.whatsapp.com/send?text=${encoded}`;
    window.open(link, '_blank');
  };

  // --- VIRAL GROWTH SUITE SOLUTIONS ---
  const [viralCampaignType, setViralCampaignType] = useState<'launch' | 'freedeliv' | 'coupon'>('launch');
  const [viralDiscountCode, setViralDiscountCode] = useState('WASTART');
  const [viralDiscountPct, setViralDiscountPct] = useState('10');
  
  // Custom states for tabletop stand
  const [tabletopColor, setTabletopColor] = useState<'emerald' | 'indigo' | 'amber' | 'rose'>('emerald');
  const [tabletopSlogan, setTabletopSlogan] = useState('Scan to View our WhatsApp Catalog');
  const [tabletopQrInitials, setTabletopQrInitials] = useState(true);
  
  // Custom states for Story Poster
  const [posterPreset, setPosterPreset] = useState<'gold' | 'neon' | 'organic'>('organic');
  const [posterTitle, setPosterTitle] = useState('We are accepting orders directly on WhatsApp!');
  const [copiedCampaignText, setCopiedCampaignText] = useState(false);

  // --- ORDERS FILTER STATES ---
  const [orderStatusFilter, setOrderStatusFilter] = useState<'all' | 'pending' | 'confirmed' | 'dispatched' | 'completed' | 'cancelled'>('all');
  const [orderStartDate, setOrderStartDate] = useState<string>('');
  const [orderEndDate, setOrderEndDate] = useState<string>('');
  const [orderPresetRange, setOrderPresetRange] = useState<'all' | 'today' | 'week' | 'month' | 'last_month' | '30days' | 'custom'>('all');

  // --- ONBOARDING GUIDED WALKTHROUGH STATES ---
  const [showTour, setShowTour] = useState(false);
  const [tourStep, setTourStep] = useState(0);

  const TOUR_STEPS = [
    {
      title: "🚀 Welcome to your Wa.Store Dashboard!",
      description: "Let's take a quick 1-minute guided tour through the core features designed to automate and scale your WhatsApp business.",
      tab: "overview",
      badge: "Getting Started"
    },
    {
      title: "📈 Real-Time Order & Sales Analytics",
      description: "View dynamic performance analytics such as Store Views, Incoming Cart Clicks, and Awaiting Chat checkout states. Filters by custom timeline ranges.",
      tab: "overview",
      badge: "Dashboard Analytics"
    },
    {
      title: "🛍️ Fast Mapped Storefront Catalog",
      description: "No more sending long PDFs in chat! Create item categories, list brand-new products with images, set custom prices, or toggle items out-of-stock with one click.",
      tab: "inventory",
      badge: "Catalog Manager"
    },
    {
      title: "📦 Structured Incoming Order Tickets",
      description: "Track checkouts in real-time. Copy automated order details directly, dispatch order packages, and update customer ticket workflows easily.",
      tab: "orders",
      badge: "Order Pipeline"
    },
    {
      title: "✨ Instant AI Status Copywriting",
      description: "Automatically generate catchy WhatsApp Status captions, promotional copy, and product highlights using our embedded AI template engine.",
      tab: "ai_magic",
      badge: "AI Auto-Writer"
    },
    {
      title: "📣 SME Viral Rocket Marketing",
      description: "Squeeze massive virality out of your store! Create high-resolution tabletop display posters for cashier desks, customize gorgeous Instagram story flyers, or broadcast grand launch coupons in 1 tap.",
      tab: "viral_launch",
      badge: "Viral Growth Suite"
    },
    {
      title: "💎 Pro Strategy & ROI Center",
      description: "Upgrade to the Pro tier for unlimited products and advanced tools. Calculate custom savings to visualize why our pricing is optimized for small merchants.",
      tab: "billing",
      badge: "Pro Plan Perks"
    }
  ];

  const startTour = () => {
    setTourStep(0);
    setShowTour(true);
    setActiveTab('overview');
  };

  const handleNextTourStep = () => {
    if (tourStep < TOUR_STEPS.length - 1) {
      const nextStep = tourStep + 1;
      setTourStep(nextStep);
      setActiveTab(TOUR_STEPS[nextStep].tab as any);
    } else {
      setShowTour(false);
    }
  };

  const handlePrevTourStep = () => {
    if (tourStep > 0) {
      const prevStep = tourStep - 1;
      setTourStep(prevStep);
      setActiveTab(TOUR_STEPS[prevStep].tab as any);
    }
  };

  const getCurrentCampaignText = () => {
    const storeLink = getActiveStoreLink();
    if (viralCampaignType === 'launch') {
      return `🎉 GRAND LAUNCH ANNOUNCEMENT! 🎉\n\nWe are extremely thrilled to announce that *${shopConfig.name}* is now officially taking orders directly on WhatsApp! \n\nNo more infinite back-and-forth price messages. Browse our complete catalog, view accurate prices, check delivery status, and order in just 2 taps! 👇\n\n🛍️ Click our link to start: ${storeLink}\n\nUse Code *${viralDiscountCode}* for *${viralDiscountPct}% OFF* your first purchase! 🚀`;
    } else if (viralCampaignType === 'freedeliv') {
      return `🚚 FREE WhatsApp Delivery Weekend! 🚚\n\nShopping with *${shopConfig.name}* just got even better! Order your favorite items straight through our new WhatsApp storefront and get 100% FREE DELIVERY on orders over ₦5,000 this weekend!\n\nNo phone call negotiations needed! Browse catalogs, choose your location, and tap checkout to ping us on WhatsApp! 👇\n\n🌐 View our Live Catalog: ${storeLink}\n\nApply code *${viralDiscountCode}* to redeem free delivery! ✨`;
    } else {
      return `🎁 Customer Appreciation Special! 🎁\n\nTo thank our incredible community, we are gifting a *${viralDiscountPct}% DISCOUNT* on all orders completed via our WhatsApp Storefront today!\n\nJust tap the link, add your desired products to the order cart, enter your delivery address, and tap Checkout! It's super fast, secure, and hassle-free. ✨\n\n🛍️ Tap here to claim: ${storeLink}\n\nDiscount Code: *${viralDiscountCode}* (Applies on checkout!)`;
    }
  };

  const handleLaunchWhatsAppCampaign = () => {
    const text = getCurrentCampaignText();
    const encoded = encodeURIComponent(text);
    const link = `https://api.whatsapp.com/send?text=${encoded}`;
    window.open(link, '_blank');
  };

  const handleDownloadTabletop = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 850;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background color scheme mapping
    let bgGradient = ctx.createLinearGradient(0, 0, 0, 850);
    let accentHex = '#10B981'; // Default Emerald
    if (tabletopColor === 'emerald') {
      bgGradient.addColorStop(0, '#022C22');
      bgGradient.addColorStop(1, '#064E3B');
      accentHex = '#10B981';
    } else if (tabletopColor === 'indigo') {
      bgGradient.addColorStop(0, '#1E1B4B');
      bgGradient.addColorStop(1, '#312E81');
      accentHex = '#6366F1';
    } else if (tabletopColor === 'amber') {
      bgGradient.addColorStop(0, '#451A03');
      bgGradient.addColorStop(1, '#78350F');
      accentHex = '#F59E0B';
    } else if (tabletopColor === 'rose') {
      bgGradient.addColorStop(0, '#4C0519');
      bgGradient.addColorStop(1, '#881337');
      accentHex = '#F43F5E';
    }

    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, 600, 850);

    // Draw glowing border accent
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 14;
    ctx.strokeRect(15, 15, 570, 820);

    // Draw decorative dotted pattern or layout
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.strokeRect(30, 30, 540, 790);
    ctx.setLineDash([]); // Reset dashed state

    // 1. Draw top badge/intro
    ctx.fillStyle = accentHex;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(160, 55, 280, 42, 10);
    } else {
      ctx.rect(160, 55, 280, 42);
    }
    ctx.fill();

    ctx.font = 'bold 13px sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText('WE ARE ON WHATSAPP!', 300, 81);

    // 2. Draw Slogan text
    ctx.font = 'extrabold 32px sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText('SCAN TO ORDER', 300, 155);

    ctx.font = 'semibold 15px sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fillText(tabletopSlogan, 300, 192);

    // 3. Central QR Card Container
    ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
    ctx.shadowBlur = 20;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(140, 240, 320, 320, 24);
    } else {
      ctx.rect(140, 240, 320, 320);
    }
    ctx.fill();
    ctx.shadowBlur = 0; // Reset shadow

    // Inner QR frame
    ctx.strokeStyle = '#F1F5F9';
    ctx.lineWidth = 4;
    ctx.strokeRect(160, 260, 280, 280);

    // Mock elegant vector procedural QR blocks
    const drawAnchor = (x: number, y: number) => {
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(x, y, 64, 64);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x + 10, y + 10, 44, 44);
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(x + 18, y + 18, 28, 28);
    };

    drawAnchor(175, 275); // Top-left anchor
    drawAnchor(360, 275); // Top-right anchor
    drawAnchor(175, 460); // Bottom-left anchor

    // Draw little procedural qr pixel blocks elsewhere
    ctx.fillStyle = '#0F172A';
    for (let r = 0; r < 24; r++) {
      for (let c = 0; c < 24; r += r % 3 === 0 ? 2 : 1, c += c % 4 === 0 ? 3 : 1) {
        if (
          // Avoid corners
          (r < 7 && c < 7) ||
          (r > 16 && c < 7) ||
          (r < 7 && c > 16)
        ) continue;
        
        const px = 180 + c * 10.5;
        const py = 280 + r * 10.5;
        if (px >= 165 && px <= 420 && py >= 265 && py <= 520) {
          ctx.fillRect(px, py, 8 + (r % 2), 8 + (c % 2));
        }
      }
    }

    // Centered Badge Initials
    if (tabletopQrInitials) {
      ctx.fillStyle = accentHex;
      ctx.beginPath();
      ctx.arc(300, 400, 28, 0, 2 * Math.PI);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.font = 'bold 16px sans-serif';
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      const initials = shopConfig.name.substring(0, 2).toUpperCase() || 'WS';
      ctx.fillText(initials, 300, 406);
    }

    // 4. Shop info
    ctx.font = 'extrabold 28px sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText(`🛍️ ${shopConfig.name}`, 300, 625);

    if (shopConfig.slogan) {
      ctx.font = 'italic 14px sans-serif';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.fillText(`"${shopConfig.slogan}"`, 300, 660);
    }

    // 5. Short Link URL CTA
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(100, 700, 400, 52, 16);
    } else {
      ctx.rect(100, 700, 400, 52);
    }
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.font = 'bold 20px monospace';
    ctx.fillStyle = accentHex;
    ctx.textAlign = 'center';
    const storeLink = getActiveStoreLink();
    ctx.fillText(storeLink, 300, 733);

    ctx.font = '500 11px sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.fillText('Order instantly in 2 clicks. Powered by Wa.Store Builder', 300, 792);

    try {
      const url = canvas.toDataURL('image/png');
      const dlLink = document.createElement('a');
      dlLink.href = url;
      dlLink.download = `${shopConfig.name.toLowerCase().replace(/\s+/g, '-')}-table-stand.png`;
      dlLink.click();
      alert("🚀 Tabletop QR Counter flyer downloaded! Place this at your checkout counter or slip inside parcel deliveries.");
    } catch (e) {
      alert("Please ensure your browser allows local canvas file downloads. You can also take a screenshot of the live preview!");
    }
  };

  const handleDownloadStoryPoster = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 1138;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let bgGrad = ctx.createLinearGradient(0, 0, 0, 1138);
    let accentHex = '#10B981';
    let textTitle = posterTitle;

    if (posterPreset === 'organic') {
      bgGrad.addColorStop(0, '#0F172A');
      bgGrad.addColorStop(0.5, '#1E293B');
      bgGrad.addColorStop(1, '#020617');
      accentHex = '#34D399';
    } else if (posterPreset === 'neon') {
      bgGrad.addColorStop(0, '#090514');
      bgGrad.addColorStop(0.6, '#180B35');
      bgGrad.addColorStop(1, '#050209');
      accentHex = '#D946EF';
    } else if (posterPreset === 'gold') {
      bgGrad.addColorStop(0, '#1C1917');
      bgGrad.addColorStop(0.5, '#292524');
      bgGrad.addColorStop(1, '#0C0A09');
      accentHex = '#F59E0B';
    }

    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 640, 1138);

    const drawOrb = (cx: number, cy: number, r: number, color: string) => {
      let rGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, r);
      rGrad.addColorStop(0, color);
      rGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = rGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, 2 * Math.PI);
      ctx.fill();
    };

    drawOrb(100, 300, 200, `${accentHex}20`);
    drawOrb(540, 800, 250, `${accentHex}15`);

    ctx.strokeStyle = `${accentHex}40`;
    ctx.lineWidth = 6;
    ctx.strokeRect(30, 30, 580, 1078);

    ctx.strokeStyle = `${accentHex}15`;
    ctx.lineWidth = 1;
    ctx.strokeRect(42, 42, 556, 1054);

    ctx.fillStyle = accentHex;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(180, 75, 280, 33, 8);
    } else {
      ctx.rect(180, 75, 280, 33);
    }
    ctx.fill();

    ctx.font = 'bold 11px monospace';
    ctx.fillStyle = '#020617';
    ctx.textAlign = 'center';
    ctx.fillText('WHATSAPP SHOPPING IS HERE', 300, 95);

    ctx.font = 'extrabold 36px sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    
    const words = textTitle.split(' ');
    let line1 = '';
    let line2 = '';
    for (let i = 0; i < words.length; i++) {
      if ((line1 + words[i]).length < 24 && line2 === '') {
        line1 += words[i] + ' ';
      } else {
        line2 += words[i] + ' ';
      }
    }

    ctx.fillText(line1.trim(), 300, 185);
    if (line2) {
      ctx.fillText(line2.trim(), 300, 235);
    }

    ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
    ctx.shadowBlur = 30;
    
    ctx.fillStyle = '#0F172A';
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(120, 310, 400, 595, 36);
    } else {
      ctx.rect(120, 310, 400, 595);
    }
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.fillStyle = '#E5DDD5';
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(132, 322, 376, 571, 24);
    } else {
      ctx.rect(132, 322, 376, 571);
    }
    ctx.fill();

    ctx.fillStyle = '#075E54';
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(132, 322, 376, 52, [24, 24, 0, 0]);
    } else {
      ctx.rect(132, 322, 376, 52);
    }
    ctx.fill();

    ctx.font = 'bold 13px sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'left';
    ctx.fillText(`🛍️ ${shopConfig.name}`, 155, 353);

    ctx.font = '400 9px sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fillText(`Online catalog active`, 155, 366);

    const drawChatBubble = (txt: string, isMe: boolean, y: number) => {
      ctx.shadowColor = 'rgba(0,0,0,0.06)';
      ctx.shadowBlur = 4;
      ctx.fillStyle = isMe ? '#E2F9CD' : '#FFFFFF';
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        if (isMe) {
          ctx.roundRect(210, y, 280, 52, 10);
        } else {
          ctx.roundRect(152, y, 280, 52, 10);
        }
      } else {
        if (isMe) {
          ctx.rect(210, y, 280, 52);
        } else {
          ctx.rect(152, y, 280, 52);
        }
      }
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.fillStyle = '#333333';
      ctx.font = 'semibold 10px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(txt, isMe ? 222 : 164, y + 20);

      ctx.font = 'normal 9px monospace';
      ctx.fillStyle = '#888888';
      ctx.fillText(`Tap checkout to buy...`, isMe ? 222 : 164, y + 38);
    };

    drawChatBubble(`"I'd love to order from your Wa.Store!"`, false, 400);
    drawChatBubble(`"Absolutely! Here's our catalog link: "`, true, 470);

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(190, 545, 280, 110, 12);
    } else {
      ctx.rect(190, 545, 280, 110);
    }
    ctx.fill();
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#10B981';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText(`🚀 ${getActiveStoreLink()}`, 205, 574);

    ctx.fillStyle = '#1E293B';
    ctx.font = 'extrabold 12px sans-serif';
    ctx.fillText(shopConfig.name, 205, 595);

    ctx.fillStyle = '#64748B';
    ctx.font = 'normal 9.5px sans-serif';
    ctx.fillText('Order products instantly in 2 clicks.', 205, 615);
    ctx.fillText('Zero app installations to checkout!', 205, 631);

    ctx.fillStyle = '#25D366';
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(190, 675, 280, 36, 10);
    } else {
      ctx.rect(190, 675, 280, 36);
    }
    ctx.fill();

    ctx.font = 'bold 11px sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText('💬 TAP TO ORDER VIA WHATSAPP', 330, 697);

    ctx.font = 'bold 24px monospace';
    ctx.fillStyle = accentHex;
    ctx.fillText(getActiveStoreLink(), 300, 975);

    ctx.font = 'bold 12px sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('TAP LINK IN BIO TO SHOP ONLINE NOW!', 300, 1010);

    try {
      const url = canvas.toDataURL('image/png');
      const dlLink = document.createElement('a');
      dlLink.href = url;
      dlLink.download = `${shopConfig.name.toLowerCase().replace(/\s+/g, '-')}-instagram-story.png`;
      dlLink.click();
      alert("🎉 Viral Launch social story poster downloaded successfully! Share this high-res flyer on Socials to alert your customer base.");
    } catch (e) {
      alert("Please ensure your browser allows canvas downloads or screenshot the live design!");
    }
  };

  const handleRunSimulatedSend = () => {
    setIsSimulatingSend(true);
    setSimulatedStatus('linking');
    setTimeout(() => {
      setSimulatedStatus('sending');
      setTimeout(() => {
        setSimulatedStatus('completed');
        setIsSimulatingSend(false);
      }, 1500);
    }, 1200);
  };

  const handleResetSimulation = () => {
    setIsSimulatingSend(false);
    setSimulatedStatus('idle');
  };

  // Date range picker states
  const [presetRange, setPresetRange] = useState<'today' | '3days' | '7days' | 'custom'>('7days');
  const [startDate, setStartDate] = useState<string>('2026-05-19');
  const [endDate, setEndDate] = useState<string>('2026-05-25');

  const handlePresetChange = (preset: 'today' | '3days' | '7days' | 'custom', customStart?: string, customEnd?: string) => {
    setPresetRange(preset);
    if (preset === 'today') {
      setStartDate('2026-05-25');
      setEndDate('2026-05-25');
    } else if (preset === '3days') {
      setStartDate('2026-05-23');
      setEndDate('2026-05-25');
    } else if (preset === '7days') {
      setStartDate('2026-05-19');
      setEndDate('2026-05-25');
    } else if (preset === 'custom') {
      if (customStart) setStartDate(customStart);
      if (customEnd) setEndDate(customEnd);
    }
  };

  // Dynamic Base Days Pool representing historical and live views
  const filteredBaseDays = (() => {
    const baseDaysPool = [
      { date: '2026-05-10', day: 'May 10', Revenue: 12000, Orders: 1, RevenueCompleted: 12000, RevenuePending: 0, OrdersCompleted: 1, OrdersPending: 0 },
      { date: '2026-05-11', day: 'May 11', Revenue: 14500, Orders: 2, RevenueCompleted: 9500, RevenuePending: 5000, OrdersCompleted: 1, OrdersPending: 1 },
      { date: '2026-05-12', day: 'May 12', Revenue: 9000, Orders: 1, RevenueCompleted: 9000, RevenuePending: 0, OrdersCompleted: 1, OrdersPending: 0 },
      { date: '2026-05-13', day: 'May 13', Revenue: 16000, Orders: 2, RevenueCompleted: 16000, RevenuePending: 0, OrdersCompleted: 2, OrdersPending: 0 },
      { date: '2026-05-14', day: 'May 14', Revenue: 21050, Orders: 2, RevenueCompleted: 15000, RevenuePending: 6050, OrdersCompleted: 1, OrdersPending: 1 },
      { date: '2026-05-15', day: 'May 15', Revenue: 18000, Orders: 2, RevenueCompleted: 18000, RevenuePending: 0, OrdersCompleted: 2, OrdersPending: 0 },
      { date: '2026-05-16', day: 'May 16', Revenue: 30400, Orders: 3, RevenueCompleted: 21000, RevenuePending: 9400, OrdersCompleted: 2, OrdersPending: 1 },
      { date: '2026-05-17', day: 'May 17', Revenue: 27500, Orders: 3, RevenueCompleted: 27500, RevenuePending: 0, OrdersCompleted: 3, OrdersPending: 0 },
      { date: '2026-05-18', day: 'May 18', Revenue: 19500, Orders: 2, RevenueCompleted: 13000, RevenuePending: 6500, OrdersCompleted: 1, OrdersPending: 1 },
      { date: '2026-05-19', day: 'May 19', Revenue: 18500, Orders: 2, RevenueCompleted: 18500, RevenuePending: 0, OrdersCompleted: 2, OrdersPending: 0 },
      { date: '2026-05-20', day: 'May 20', Revenue: 24000, Orders: 3, RevenueCompleted: 16000, RevenuePending: 8000, OrdersCompleted: 2, OrdersPending: 1 },
      { date: '2026-05-21', day: 'May 21', Revenue: 15000, Orders: 1, RevenueCompleted: 15000, RevenuePending: 0, OrdersCompleted: 1, OrdersPending: 0 },
      { date: '2026-05-22', day: 'May 22', Revenue: 32000, Orders: 4, RevenueCompleted: 24000, RevenuePending: 8000, OrdersCompleted: 3, OrdersPending: 1 },
      { date: '2026-05-23', day: 'May 23', Revenue: 28000, Orders: 3, RevenueCompleted: 28000, RevenuePending: 0, OrdersCompleted: 3, OrdersPending: 0 },
      { date: '2026-05-24', day: 'May 24', Revenue: 45000, Orders: 5, RevenueCompleted: 36000, RevenuePending: 9000, OrdersCompleted: 4, OrdersPending: 1 },
      { date: '2026-05-25', day: 'Today', Revenue: 38000, Orders: 4, RevenueCompleted: 26000, RevenuePending: 12000, OrdersCompleted: 3, OrdersPending: 1 },
    ];
    
    // Filter base days by selected date range
    let filtered = baseDaysPool.filter(d => d.date >= startDate && d.date <= endDate);

    // If 'Today' (2026-05-25) is within the date range, let's inject any custom session orders placed by the user!
    const isTodayIncluded = startDate <= '2026-05-25' && endDate >= '2026-05-25';
    if (isTodayIncluded && orders.length > 0) {
      const liveOrdersRevenue = orders.reduce((sum, o) => sum + o.totalPrice, 0);
      const liveOrdersCount = orders.length;

      const liveCompletedOrders = orders.filter(o => o.status === 'completed');
      const livePendingOrders = orders.filter(o => o.status !== 'completed');

      const liveCompletedRevenue = liveCompletedOrders.reduce((sum, o) => sum + o.totalPrice, 0);
      const livePendingRevenue = livePendingOrders.reduce((sum, o) => sum + o.totalPrice, 0);

      const liveCompletedCount = liveCompletedOrders.length;
      const livePendingCount = livePendingOrders.length;
      
      filtered = filtered.map(d => {
        if (d.date === '2026-05-25') {
          return {
            ...d,
            Revenue: d.Revenue + liveOrdersRevenue,
            Orders: d.Orders + liveOrdersCount,
            RevenueCompleted: d.RevenueCompleted + liveCompletedRevenue,
            RevenuePending: d.RevenuePending + livePendingRevenue,
            OrdersCompleted: d.OrdersCompleted + liveCompletedCount,
            OrdersPending: d.OrdersPending + livePendingCount
          };
        }
        return d;
      });
    }
    
    return filtered;
  })();

  // Stats responding to selected date range picker
  const totalCompletedSales = filteredBaseDays.reduce((sum, d) => sum + d.Revenue, 0) + (isSubscribed ? 25000 : 0);
  const totalOrdersCount = filteredBaseDays.reduce((sum, d) => sum + d.Orders, 0);

  // Sum of processed orders (confirmed, dispatched, or completed)
  const processedOrders = orders.filter(o => o.status === 'confirmed' || o.status === 'dispatched' || o.status === 'completed');
  const totalRevenueGenerated = processedOrders.reduce((sum, o) => sum + o.totalPrice, 0);

  const daysDiff = (() => {
    try {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1 || 1;
    } catch (e) {
      return 7;
    }
  })();
  const totalUniqueViews = Math.round((28 + (orders.length * 8)) * daysDiff);

  // Dynamic Chart 1: Sales Revenue Trend (binds cleanly to filteredBaseDays)
  const weeklySalesData = filteredBaseDays;

  // Dynamic Chart 2: Popular Catalog Items data, also scaled/filtered
  const popularItemsData = (() => {
    // Collect stats per product
    const itemMap: { [title: string]: { count: number; revenue: number } } = {};

    // Seed live catalog items with organic starting baseline so charts look alive immediately
    products.forEach((p, idx) => {
      // Scale baseline interest value matching selected filter duration
      const durationFactor = daysDiff / 7;
      const baseMockCount = idx === 0 ? 8 : idx === 1 ? 5 : idx === 2 ? 3 : 2;
      const mockCount = Math.max(1, Math.round(baseMockCount * durationFactor));
      
      itemMap[p.title] = {
        count: mockCount,
        revenue: mockCount * p.price
      };
    });

    // Layer on actual checked-out orders only if today is in the range
    const isTodayIncluded = startDate <= '2026-05-25' && endDate >= '2026-05-25';
    if (isTodayIncluded) {
      orders.forEach(o => {
        o.items.forEach(item => {
          if (itemMap[item.title]) {
            itemMap[item.title].count += item.quantity;
            itemMap[item.title].revenue += item.price * item.quantity;
          } else {
            itemMap[item.title] = {
              count: item.quantity,
              revenue: item.price * item.quantity
            };
          }
        });
      });
    }

    const colors = ['#10B981', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444', '#EC4899'];
    return Object.entries(itemMap)
      .map(([name, data], idx) => ({
        name: name.length > 15 ? name.substring(0, 12) + '...' : name,
        fullTitle: name,
        Quantity: data.count,
        Revenue: data.revenue,
        color: colors[idx % colors.length]
      }))
      .sort((a, b) => b.Quantity - a.Quantity)
      .slice(0, 5); // display top 5 items
  })();

  // Dynamic Chart 3: Category demand data (recharts pie chart breakdown)
  const categoryDemandData = (() => {
    const categoryMap: { [category: string]: { count: number; revenue: number } } = {};

    // Seed live catalog categories with organic starting baseline so charts look alive immediately
    products.forEach((p, idx) => {
      const cat = p.category || 'General';
      // Scale baseline interest value matching selected filter duration
      const durationFactor = daysDiff / 7;
      const baseMockCount = idx === 0 ? 8 : idx === 1 ? 5 : idx === 2 ? 3 : 2;
      const mockCount = Math.max(1, Math.round(baseMockCount * durationFactor));

      if (!categoryMap[cat]) {
        categoryMap[cat] = { count: 0, revenue: 0 };
      }
      categoryMap[cat].count += mockCount;
      categoryMap[cat].revenue += mockCount * p.price;
    });

    // Layer on actual checked-out orders only if today is in the range
    const isTodayIncluded = startDate <= '2026-05-25' && endDate >= '2026-05-25';
    if (isTodayIncluded) {
      orders.forEach(o => {
        o.items.forEach(item => {
          // Find product category from products array
          const prod = products.find(p => p.id === item.productId || p.title === item.title);
          const cat = prod?.category || 'General';

          if (!categoryMap[cat]) {
            categoryMap[cat] = { count: 0, revenue: 0 };
          }
          categoryMap[cat].count += item.quantity;
          categoryMap[cat].revenue += item.price * item.quantity;
        });
      });
    }

    const colors = ['#10B981', '#6366F1', '#EC4899', '#F59E0B', '#3B82F6', '#8B5CF6', '#EF4444', '#14B8A6'];
    return Object.entries(categoryMap)
      .map(([name, data], idx) => ({
        name: name || 'General',
        value: data.count,
        revenue: data.revenue,
        color: colors[idx % colors.length]
      }))
      .sort((a, b) => b.value - a.value);
  })();

  // Export filtered performance data to CSV
  const handleExportCSV = () => {
    const csvRows = [];
    
    // Metadata/Headers
    csvRows.push([`Performance Report`, `${startDate} to ${endDate}`]);
    csvRows.push([`Generated On`, new Date().toISOString().split('T')[0]]);
    csvRows.push([]);
    
    // Highlights Summary
    csvRows.push([`Key Metric`, `Value`]);
    csvRows.push([`Total Completed Sales (${shopConfig.currencySymbol})`, totalCompletedSales]);
    csvRows.push([`Total Orders Count`, totalOrdersCount]);
    csvRows.push([`Total Estimated Shop Views`, totalUniqueViews]);
    csvRows.push([]);
    
    // Daily Segment
    csvRows.push([`DAILY SALES PERFORMANCE`]);
    csvRows.push([`Date`, `Day Label`, `Total Revenue (${shopConfig.currencySymbol})`, `Completed Revenue (${shopConfig.currencySymbol})`, `Pending Revenue (${shopConfig.currencySymbol})`, `Total Orders`, `Completed Orders`, `Pending Orders`]);
    filteredBaseDays.forEach(day => {
      csvRows.push([
        day.date, 
        day.day, 
        day.Revenue, 
        day.RevenueCompleted ?? day.Revenue, 
        day.RevenuePending ?? 0, 
        day.Orders,
        day.OrdersCompleted ?? day.Orders,
        day.OrdersPending ?? 0
      ]);
    });
    csvRows.push([]);
    
    // Popular Items Segment
    csvRows.push([`MOST POPULAR CATALOG ITEMS`]);
    csvRows.push([`Product Name`, `Quantity Ordered`, `Revenue (${shopConfig.currencySymbol})`]);
    popularItemsData.forEach(item => {
      csvRows.push([item.fullTitle, item.Quantity, item.Revenue]);
    });
    
    // CSV conversion handling quote escaping, commas and linebreaks
    const csvContent = csvRows
      .map(row => row.map(val => {
        const textStr = String(val === undefined || val === null ? '' : val);
        if (textStr.includes(',') || textStr.includes('"') || textStr.includes('\n')) {
          return `"${textStr.replace(/"/g, '""')}"`;
        }
        return textStr;
      }).join(','))
      .join('\n');
      
    // Blob-based secure download logic
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `shop_performance_${startDate}_to_${endDate}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Export all current orders to CSV
  const handleExportOrders = () => {
    const csvRows = [];
    
    // Metadata/Headers
    csvRows.push([`Store Orders Report`, shopConfig.name]);
    csvRows.push([`Generated On`, new Date().toISOString().split('T')[0]]);
    csvRows.push([]);
    
    // Table Headers
    csvRows.push([
      'Order ID',
      'Date',
      'Customer Name',
      'Phone Number',
      'Delivery Address',
      'Items Ordered',
      'Total Items Count',
      `Total Price (${shopConfig.currencySymbol})`,
      'Status'
    ]);
    
    orders.forEach(o => {
      const date = o.dateString || new Date().toISOString().split('T')[0];
      const itemsList = o.items.map(item => `${item.title} (x${item.quantity})`).join('; ');
      const totalItemsCount = o.items.reduce((sum, item) => sum + item.quantity, 0);
      
      csvRows.push([
        o.id.toUpperCase(),
        date,
        o.customerName,
        o.customerPhone,
        o.customerAddress,
        itemsList,
        totalItemsCount,
        o.totalPrice,
        o.status.toUpperCase()
      ]);
    });
    
    // CSV conversion handling quote escaping, commas and linebreaks
    const csvContent = csvRows
      .map(row => row.map(val => {
        const textStr = String(val === undefined || val === null ? '' : val);
        if (textStr.includes(',') || textStr.includes('"') || textStr.includes('\n')) {
          return `"${textStr.replace(/"/g, '""')}"`;
        }
        return textStr;
      }).join(','))
      .join('\n');
      
    // Blob-based secure download logic
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `${shopConfig.name.toLowerCase().replace(/\s+/g, '_')}_orders_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOrderPresetChange = (preset: 'all' | 'today' | 'week' | 'month' | 'last_month' | '30days' | 'custom', customStart?: string, customEnd?: string) => {
    setOrderPresetRange(preset);
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];

    if (preset === 'all') {
      setOrderStartDate('');
      setOrderEndDate('');
    } else if (preset === 'today') {
      setOrderStartDate(todayStr);
      setOrderEndDate(todayStr);
    } else if (preset === 'week') {
      // Monday of current week
      const d = new Date();
      const day = d.getDay();
      const diff = d.getDate() - day + (day === 0 ? -6 : 1);
      const monday = new Date(d.setDate(diff));
      setOrderStartDate(monday.toISOString().split('T')[0]);
      setOrderEndDate(todayStr);
    } else if (preset === 'month') {
      // 1st of current month
      const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
      setOrderStartDate(firstDay.toISOString().split('T')[0]);
      setOrderEndDate(todayStr);
    } else if (preset === 'last_month') {
      // 1st to last of last month
      const firstDayLastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
      const lastDayLastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      setOrderStartDate(firstDayLastMonth.toISOString().split('T')[0]);
      setOrderEndDate(lastDayLastMonth.toISOString().split('T')[0]);
    } else if (preset === '30days') {
      // 30 days ago
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      setOrderStartDate(thirtyDaysAgo.toISOString().split('T')[0]);
      setOrderEndDate(todayStr);
    } else if (preset === 'custom') {
      if (customStart !== undefined) setOrderStartDate(customStart);
      if (customEnd !== undefined) setOrderEndDate(customEnd);
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newPrice) return;

    const freshProd: Product = {
      id: 'prod-' + Math.random().toString(36).substring(2, 9),
      title: newTitle,
      price: Number(newPrice),
      category: newCategory,
      imageUrl: STOCK_CREATIVE_IMAGES[newImgIndex],
      description: newDescription || "Genuine item sourced directly, highly rated.",
      inStock: true,
      stockRemaining: newStockRemaining ? Number(newStockRemaining) : 10
    };

    setProducts(prev => [freshProd, ...prev]);
    
    // Reset Form
    setNewTitle('');
    setNewPrice('');
    setNewDescription('');
    setNewStockRemaining('10');
    alert("New product catalogs successfully loaded into your Wa.Store link!");
    setActiveTab('inventory');
  };

  const handleBulkAddProducts = () => {
    const template = BULK_TEMPLATES.find(t => t.id === selectedBulkTemplateId);
    if (!template) return;

    const qty = Number(bulkStockQty) || 15;
    const newItemsToAdd: Product[] = template.items.map(item => ({
      id: 'prod-' + Math.random().toString(36).substring(2, 9),
      title: item.title,
      price: item.price,
      category: item.category,
      imageUrl: item.imageUrl,
      description: item.description,
      inStock: true,
      stockRemaining: qty
    }));

    // Add missing custom categories automatically
    const uniqueTemplateCategories = Array.from(new Set(template.items.map(item => item.category)));
    const categoriesToAdd = uniqueTemplateCategories.filter(cat => 
      !customCategories.some(existing => existing.toLowerCase() === cat.toLowerCase())
    );

    if (categoriesToAdd.length > 0) {
      setCustomCategories(prev => [...prev, ...categoriesToAdd]);
    }

    setProducts(prev => [...newItemsToAdd, ...prev]);
    alert(`Successfully bulk-imported ${newItemsToAdd.length} placeholder products from the "${template.name}" template into your live Wa.Store catalog!`);
  };

  const handleToggleStock = (id: string) => {
    setProducts(prev => prev.map(p => 
      p.id === id ? { ...p, inStock: !p.inStock } : p
    ));
  };

  const handleToggleVisibility = (id: string) => {
    setProducts(prev => prev.map(p => 
      p.id === id ? { ...p, isVisible: p.isVisible === false ? true : false } : p
    ));
  };

  const handleUpdateStock = (id: string, newStock: number) => {
    setProducts(prev => prev.map(p => 
      p.id === id ? { ...p, stockRemaining: newStock } : p
    ));
  };

  const handleDeleteProduct = (id: string) => {
    const product = products.find(p => p.id === id);
    const productName = product ? `"${product.title}"` : 'this product';
    if (window.confirm(`Are you sure you want to delete ${productName} from your mobile catalog? This action cannot be undone.`)) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newCustomCategoryInput.trim();
    if (!clean) return;
    if (customCategories.map(c => c.toLowerCase()).includes(clean.toLowerCase())) {
      alert("A category with this name already exists!");
      return;
    }
    setCustomCategories(prev => [...prev, clean]);
    setNewCustomCategoryInput('');
    setNewCategory(clean);
  };

  const handleRenameCategory = (oldName: string) => {
    const clean = editingCategoryValue.trim();
    if (!clean) return;
    if (clean === oldName) {
      setEditingCategoryName(null);
      return;
    }
    if (customCategories.filter(c => c !== oldName).map(c => c.toLowerCase()).includes(clean.toLowerCase())) {
      alert("Another category already has this name.");
      return;
    }
    setCustomCategories(prev => prev.map(c => c === oldName ? clean : c));
    setProducts(prev => prev.map(p => p.category === oldName ? { ...p, category: clean } : p));
    if (newCategory === oldName) {
      setNewCategory(clean);
    }
    if (activeCategoryFilter === oldName) {
      setActiveCategoryFilter(clean);
    }
    setEditingCategoryName(null);
  };

  const handleDeleteCategory = (catToDelete: string) => {
    if (customCategories.length <= 1) {
      alert("You must have at least one category remaining in your catalog.");
      return;
    }
    const productCount = products.filter(p => p.category === catToDelete).length;
    let fallback = customCategories.find(c => c !== catToDelete) || 'General';
    
    const confirmMessage = productCount > 0 
      ? `Are you sure you want to delete "${catToDelete}"? Clear catalog category: ${productCount} items will be moved to "${fallback}".`
      : `Are you sure you want to delete the empty category "${catToDelete}"?`;

    if (window.confirm(confirmMessage)) {
      setCustomCategories(prev => prev.filter(c => c !== catToDelete));
      setProducts(prev => prev.map(p => p.category === catToDelete ? { ...p, category: fallback } : p));
      if (activeCategoryFilter === catToDelete) {
        setActiveCategoryFilter('All');
      }
    }
  };

  const handleUpdateOrderStatus = (orderId: string, status: 'pending' | 'confirmed' | 'dispatched' | 'completed' | 'cancelled') => {
    setOrders(prev => prev.map(o => 
      o.id === orderId ? { ...o, status } : o
    ));
  };

  const handleGenerateAISocials = async () => {
    setIsGeneratingAI(true);
    setGeneratedCaptions([]);

    const selectedProducts = selectedAIProduct === 'general' 
      ? products 
      : products.filter(p => p.id === selectedAIProduct);

    try {
      const response = await fetch("/api/generate-captions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          shopName: shopConfig.name,
          slogan: shopConfig.slogan,
          niche: shopConfig.niche,
          phone: shopConfig.phone,
          products: selectedProducts,
          vibe: selectedAITone,
          currencySymbol: shopConfig.currencySymbol,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed server-side AI generation");
      }

      const data = await response.json();
      if (data.captions && data.captions.length > 0) {
        // Replace [Store Link] placeholder with the actual store link
        const finalLink = getActiveStoreLink();
        const processed = data.captions.map((item: any) => ({
          headline: item.headline,
          caption: item.caption.replace(/\[Store Link\]|\[Link\]/gi, finalLink)
        }));
        setGeneratedCaptions(processed);
        setActiveCaptionIndex(0);
      } else {
        throw new Error("Empty captions array received");
      }
    } catch (err) {
      console.warn("Falling back to local high-conversion status copywriting engine...", err);
      // Fallback implementation
      const finalLink = getActiveStoreLink();
      const prodName = selectedProducts[0] ? selectedProducts[0].title : "our latest catalog collection";
      const prodPrice = selectedProducts[0] ? `${shopConfig.currencySymbol}${selectedProducts[0].price.toLocaleString()}` : "";
      
      const localFallbacks = [
        {
          headline: "💥 Exclusive Direct Catalog Drop",
          caption: `🔥 *HOT STOCK ALERT: ${prodName.toUpperCase()}* 🔥\n\nNo more "how much?" in my DMs! Click below to see all pictures, prices, and check out instantly on WhatsApp! 🛒\n\n🌐 *SHOP NOW:* ${finalLink}\n\n📦 Fast dispatch nationwide!`
        },
        {
          headline: "✨ Pure Luxury Ordering Experience",
          caption: `✨ Treat yourself to *${prodName}* from ${shopConfig.name}! \n\nSkip the long chats. View our fully-loaded storefront, add to cart, and checkout in exactly 2 seconds. Single-tap magic! \n\n🔗 *ORDER HERE:* ${finalLink}${prodPrice ? `\n\n💸 Price: ${prodPrice}` : ""}`
        },
        {
          headline: "📢 DM-Free Self Checkout",
          caption: `📢 Stop waiting hours for DM replies! 😤\n\nWe've set up a dynamic digital catalog with real-time checkout directly to our WhatsApp.\n\nBrowse *${prodName}* and order now:\n👉 ${finalLink}`
        }
      ];
      setGeneratedCaptions(localFallbacks);
      setActiveCaptionIndex(0);
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleCopyClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Formatted copy secured to clipboard! Share on WhatsApp status to start receiving orders.");
  };

  const handlePaystackSimulation = (e: React.FormEvent) => {
    e.preventDefault();
    setShowPaystackModal(false);
    setIsSubscribed(true);
    alert(`Payment successful! You are now subscribed to Wa.Store Vendor Pro! Premium features configured.`);
  };

  return (
    <div className="bg-white border border-slate-100 rounded-2xl shadow-lg flex flex-col h-full overflow-hidden" id="vendor-admin-dashboard">
      
      {/* Dashboard Top Navigation */}
      <div className="bg-slate-50 border-b border-slate-100 p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-wider font-extrabold text-emerald-600">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            Merchant Control Room
          </div>
          <h2 className="text-base font-extrabold text-slate-800 font-sans tracking-tight mt-1 flex items-center gap-2">
            🛍️ {shopConfig.name} Portal  
            <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">
              {isSubscribed ? "VENDOR PRO" : "STARTER PLAN"}
            </span>
          </h2>
          <div className="text-[11px] text-slate-500 mt-1 flex flex-wrap items-center gap-2">
            <span>Store Link:</span>
            <a 
              href={`#`} 
              onClick={(e) => { e.preventDefault(); setShowShareModal(true); }}
              className="text-emerald-600 hover:text-emerald-700 underline font-mono font-bold flex items-center gap-1 bg-emerald-50/50 px-1.5 py-0.5 rounded border border-emerald-100"
              title="Click to simulate sharing this storefront"
            >
              {getActiveStoreLink()}
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
            <button
              onClick={() => setShowShareModal(true)}
              className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 active:translate-y-[1px] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-xl transition-all cursor-pointer shadow-xs shadow-emerald-650/10"
              id="header-share-store-btn"
            >
              <Share2 className="w-3 h-3" />
              <span>Share Store</span>
            </button>
            <button
              onClick={startTour}
              className="inline-flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 active:translate-y-[1px] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-xl transition-all cursor-pointer shadow-xs shadow-indigo-650/10 animate-bounce"
              id="header-onboarding-tour-btn"
              title="Start guided onboarding walkthrough"
            >
              <HelpCircle className="w-3 h-3 text-indigo-200" />
              <span>💡 Tour</span>
            </button>
          </div>
        </div>

        {/* Action Menu */}
        <div className="flex gap-1.5 bg-slate-200/55 p-1 rounded-xl self-start sm:self-auto scrollbar-none max-w-full overflow-x-auto shrink-0">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
              activeTab === 'overview' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('inventory')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
              activeTab === 'inventory' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Catalog
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all relative ${
              activeTab === 'orders' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Orders
            {orders.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-white font-bold w-4 h-4 rounded-full text-[9px] flex items-center justify-center animate-bounce">
                {orders.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('ai_magic')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
              activeTab === 'ai_magic' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            💫 AI Copy
          </button>
          <button
            onClick={() => setActiveTab('viral_launch')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
              activeTab === 'viral_launch' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            🚀 Viral Launch
          </button>
          <button
            onClick={() => setActiveTab('billing')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
              activeTab === 'billing' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            💎 Pricing
          </button>
        </div>
      </div>

      {/* Main Body container */}
      <div className="flex-1 overflow-y-auto p-5">
        
        {/* TAB 1: OVERVIEW METRICS */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Dynamic Date Range Picker Toolbar */}
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xs" id="date-range-filter-toolbar">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-600 shrink-0 animate-pulse" />
                <div>
                  <h3 className="text-xs font-bold text-slate-800 font-sans">Performance Timeframe Filter</h3>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    Showing statistics from <span className="font-mono font-bold text-slate-700 bg-slate-250/60 px-1.5 py-0.5 rounded">{startDate}</span> to <span className="font-mono font-bold text-slate-700 bg-slate-250/60 px-1.5 py-0.5 rounded">{endDate}</span> ({daysDiff} days)
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Presets */}
                <div className="flex bg-slate-200/50 p-1 rounded-xl border border-slate-200/30">
                  <button
                    onClick={() => handlePresetChange('today')}
                    className={`px-3 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
                      presetRange === 'today' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-850'
                    }`}
                  >
                    Today
                  </button>
                  <button
                    onClick={() => handlePresetChange('3days')}
                    className={`px-3 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
                      presetRange === '3days' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-850'
                    }`}
                  >
                    3 Days
                  </button>
                  <button
                    onClick={() => handlePresetChange('7days')}
                    className={`px-3 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
                      presetRange === '7days' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-850'
                    }`}
                  >
                    7 Days
                  </button>
                  <button
                    onClick={() => handlePresetChange('custom')}
                    className={`px-3 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
                      presetRange === 'custom' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-850'
                    }`}
                  >
                    Custom Range
                  </button>
                </div>

                {/* Custom input fields */}
                <div className="flex items-center gap-1.5 text-xs">
                  <input
                    type="date"
                    value={startDate}
                    min="2026-05-10"
                    max="2026-05-25"
                    onChange={(e) => handlePresetChange('custom', e.target.value, endDate)}
                    className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-[11px] font-mono font-semibold text-slate-700 focus:outline-none focus:border-emerald-500"
                  />
                  <span className="text-slate-400 text-[10px] font-bold uppercase">To</span>
                  <input
                    type="date"
                    value={endDate}
                    min={startDate}
                    max="2026-05-25"
                    onChange={(e) => handlePresetChange('custom', startDate, e.target.value)}
                    className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-[11px] font-mono font-semibold text-slate-700 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                {/* Export Performance Data Button */}
                <button
                  id="export-performance-csv-btn"
                  onClick={handleExportCSV}
                  className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3.5 py-1.5 rounded-xl text-[10px] uppercase tracking-wider cursor-pointer shadow-xs hover:shadow-sm active:translate-y-[1px] transition-all"
                  title="Export current filtered data to CSV"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/* Total Revenue Summary Card */}
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between shadow-sm">
              <div>
                <h3 className="text-emerald-800 font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                  <Coins className="w-5 h-5 text-emerald-600" />
                  Total Revenue
                </h3>
                <p className="text-emerald-600/80 text-xs mt-1">Sum of all completed orders</p>
              </div>
              <div className="mt-4 md:mt-0 text-3xl font-mono font-black text-emerald-700">
                {shopConfig.currencySymbol}{orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.totalPrice, 0).toLocaleString()}
              </div>
            </div>

            {/* Main Bento Cards stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 relative overflow-hidden">
                <span className="text-[10px] font-semibold text-slate-400 uppercase font-sans">Shop Views</span>
                <span className="text-xl font-mono font-bold block text-slate-800 mt-1">{totalUniqueViews}</span>
                <p className="text-[9px] text-slate-500 mt-2 flex items-center gap-1">
                  <span className="text-emerald-500">↑ 14.5%</span> this week
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
                <span className="text-[10px] font-semibold text-slate-400 uppercase">Incoming Carts</span>
                <span className="text-xl font-mono font-bold block text-slate-800 mt-1">{totalOrdersCount}</span>
                <p className="text-[9px] text-slate-500 mt-2 flex items-center gap-1">
                  <span className="text-emerald-500">↑ 8.2%</span> order boost
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
                <span className="text-[10px] font-semibold text-slate-400 uppercase">Awaiting Chat</span>
                <span className="text-xl font-mono font-bold block text-amber-600 mt-1">
                  {orders.filter(o => o.status === 'pending').length}
                </span>
                <p className="text-[9px] text-slate-500 mt-2">Active buyers checking out</p>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 relative overflow-hidden bg-emerald-50/10 border-emerald-100/50" id="total-revenue-generated-card">
                <span className="text-[10px] font-semibold text-emerald-700 uppercase">Total Revenue Generated</span>
                <span className="text-xl font-mono font-bold block text-emerald-600 mt-1">
                  {shopConfig.currencySymbol}{totalRevenueGenerated.toLocaleString()}
                </span>
                <p className="text-[9px] text-slate-500 mt-2 font-mono">
                  From {processedOrders.length} processed order{processedOrders.length !== 1 ? 's' : ''}
                </p>
                <div className="absolute right-0 bottom-0 w-16 h-16 bg-gradient-to-br from-transparent to-emerald-100/15 rounded-br-xl pointer-events-none" />
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
                <span className="text-[10px] font-semibold text-slate-400 uppercase">Completed Revenue</span>
                <span className="text-xl font-mono font-bold block text-emerald-600 mt-1">
                  {shopConfig.currencySymbol}{totalCompletedSales.toLocaleString()}
                </span>
                <p className="text-[9px] text-slate-500 mt-2 font-mono">Simulated platform earnings</p>
              </div>
            </div>

            {/* Integrated Performance Visualizations (Recharts) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Sales Revenue & Traffic Trend Chart */}
              <div className="border border-slate-100 rounded-2xl p-5 bg-slate-50/40 lg:col-span-12" id="weekly-sales-trend-panel">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                  <div>
                    <h3 className="text-xs font-bold text-slate-800">Weekly Sales Trend</h3>
                    <span className="text-[10px] text-slate-500 flex items-center gap-1">Active tracking of checkout totals & order volume over the last 7 days</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {/* Interactive metric switcher */}
                    <div className="bg-slate-100 p-0.5 rounded-lg border border-slate-200 flex text-[9px] font-bold uppercase select-none">
                      <button
                        onClick={() => setChartMetric('revenue')}
                        className={`px-2 py-1 rounded-md transition-all cursor-pointer ${
                          chartMetric === 'revenue' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        Revenue
                      </button>
                      <button
                        onClick={() => setChartMetric('orders')}
                        className={`px-2 py-1 rounded-md transition-all cursor-pointer ${
                          chartMetric === 'orders' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        Orders
                      </button>
                    </div>
                    <div className="flex items-center gap-1 font-mono text-[9px] text-emerald-700 bg-emerald-50 px-2 py-1 rounded border border-emerald-100/50 shrink-0">
                      <TrendingUp className="w-3 h-3" />
                      <span>7d Active</span>
                    </div>
                  </div>
                </div>

                <div className="h-56 w-full text-xs font-sans">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={weeklySalesData}
                      margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="areaColorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#10B981" stopOpacity={0.0}/>
                        </linearGradient>
                        <linearGradient id="areaColorOrders" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#6366F1" stopOpacity={0.0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis 
                        dataKey="day" 
                        tickLine={false}
                        axisLine={false}
                        style={{ fontSize: '10px', fill: '#64748B', fontFamily: 'monospace' }}
                      />
                      <YAxis 
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => chartMetric === 'revenue' ? `${shopConfig.currencySymbol}${value.toLocaleString()}` : value.toLocaleString()}
                        style={{ fontSize: '10px', fill: '#64748B', fontFamily: 'monospace' }}
                      />
                      <RechartsTooltip 
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            const data = payload[0].payload;
                            return (
                              <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 shadow-lg text-xs font-sans space-y-2.5 min-w-[190px]">
                                <div className="border-b border-slate-100 pb-1.5 flex justify-between items-center gap-4">
                                  <div>
                                    <p className="font-bold text-slate-800 text-[11px] font-mono leading-none">{data.day}</p>
                                    <span className="text-[9px] text-slate-400 font-mono">{data.date}</span>
                                  </div>
                                  <span className={`text-[8.5px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded font-sans ${
                                    chartMetric === 'revenue' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                                  }`}>
                                    {chartMetric}
                                  </span>
                                </div>
                                <div className="space-y-1.5 text-[11px]">
                                  <div className={`flex justify-between items-center gap-6 ${chartMetric === 'revenue' ? 'font-bold text-slate-900 bg-emerald-50/30 p-1 rounded-md px-1.5' : ''}`}>
                                    <span className="text-slate-500 font-medium font-sans">Est. Revenue:</span>
                                    <span className="font-bold font-mono text-slate-800">{shopConfig.currencySymbol}{data.Revenue.toLocaleString()}</span>
                                  </div>
                                  <div className="flex justify-between items-center gap-6 pl-2 border-l-2 border-emerald-500">
                                    <span className="text-emerald-600 font-medium font-sans">Completed:</span>
                                    <span className="font-semibold font-mono text-emerald-600">
                                      {shopConfig.currencySymbol}{(data.RevenueCompleted ?? data.Revenue).toLocaleString()}
                                    </span>
                                  </div>
                                  <div className="flex justify-between items-center gap-6 pl-2 border-l-2 border-amber-500">
                                    <span className="text-amber-600 font-medium font-sans">Pending:</span>
                                    <span className="font-semibold font-mono text-amber-600">
                                      {shopConfig.currencySymbol}{(data.RevenuePending ?? 0).toLocaleString()}
                                    </span>
                                  </div>
                                </div>
                                
                                <div className={`text-[10px] text-slate-500 font-mono border-t border-slate-100 pt-2 space-y-1 ${chartMetric === 'orders' ? 'font-bold text-slate-900 bg-indigo-50/20 p-1 rounded-md px-1.5' : ''}`}>
                                  <div className="flex justify-between items-center">
                                    <span>Total Orders:</span>
                                    <span className="font-bold text-slate-700">{data.Orders}</span>
                                  </div>
                                  <div className="flex justify-between items-center text-emerald-600 pl-2">
                                    <span>• Completed:</span>
                                    <span className="font-semibold">{data.OrdersCompleted ?? data.Orders}</span>
                                  </div>
                                  <div className="flex justify-between items-center text-amber-600 pl-2">
                                    <span>• Pending:</span>
                                    <span className="font-semibold">{data.OrdersPending ?? 0}</span>
                                  </div>
                                </div>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey={chartMetric === 'revenue' ? 'Revenue' : 'Orders'} 
                        stroke={chartMetric === 'revenue' ? '#10B981' : '#6366F1'} 
                        strokeWidth={2.5}
                        fillOpacity={1} 
                        fill={chartMetric === 'revenue' ? 'url(#areaColorRevenue)' : 'url(#areaColorOrders)'} 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Popular Products Chart */}
              <div className="border border-slate-100 rounded-2xl p-5 bg-slate-50/40 lg:col-span-6" id="popular-catalog-items-panel">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="text-xs font-bold text-slate-800">Most Popular Items</h3>
                    <span className="text-[10px] text-slate-500">Live & simulated catalog checkout volume (units)</span>
                  </div>
                  <span className="text-[9px] font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100/50">
                    Popularity Index
                  </span>
                </div>

                <div className="h-56 w-full text-xs font-sans">
                  {popularItemsData.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400">
                      <ShoppingBag className="w-8 h-8 opacity-40 mb-2" />
                      <span className="text-xs font-semibold">No catalog items configured</span>
                    </div>
                  ) : (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={popularItemsData}
                        margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                        <XAxis 
                          dataKey="name" 
                          tickLine={false}
                          axisLine={false}
                          style={{ fontSize: '10.5px', fill: '#64748B', fontWeight: 500 }}
                        />
                        <YAxis 
                          tickLine={false}
                          axisLine={false}
                          allowDecimals={false}
                          style={{ fontSize: '10px', fill: '#64748B', fontFamily: 'monospace' }}
                        />
                        <RechartsTooltip 
                          formatter={(value: any, name: any, props: any) => [
                            `${value} items ordered (${shopConfig.currencySymbol}${props.payload.Revenue.toLocaleString()})`, 
                            'Popularity'
                          ]}
                          contentStyle={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', fontSize: '11px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}
                          labelFormatter={(label) => {
                            const found = popularItemsData.find(d => d.name === label);
                            return found ? found.fullTitle : label;
                          }}
                        />
                        <Bar 
                          dataKey="Quantity" 
                          radius={[6, 6, 0, 0]} 
                          maxBarSize={38}
                        >
                          {popularItemsData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>

              {/* Category Demand Pie Chart */}
              <div className="border border-slate-100 rounded-2xl p-5 bg-slate-50/40 lg:col-span-6 flex flex-col justify-between" id="category-demand-pie-panel">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="text-xs font-bold text-slate-800">Category Demand Breakdown</h3>
                      <span className="text-[10px] text-slate-500">Distribution of audience purchases by category</span>
                    </div>
                    <span className="text-[9px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100/50">
                      Demand Distribution
                    </span>
                  </div>

                  <div className="h-56 w-full text-xs font-sans relative flex items-center justify-center">
                    {categoryDemandData.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-slate-400">
                        <ShoppingBag className="w-8 h-8 opacity-40 mb-2" />
                        <span className="text-xs font-semibold">No category data available</span>
                      </div>
                    ) : (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={categoryDemandData}
                            cx="50%"
                            cy="50%"
                            innerRadius={55}
                            outerRadius={75}
                            paddingAngle={3}
                            dataKey="value"
                          >
                            {categoryDemandData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <RechartsTooltip
                            formatter={(value: any, name: any, props: any) => [
                              `${value} items ordered (${shopConfig.currencySymbol}${props.payload.revenue.toLocaleString()})`,
                              name
                            ]}
                            contentStyle={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', fontSize: '11px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    )}
                  </div>
                </div>

                {/* Custom Legend / Category Badges below the Pie Chart */}
                <div className="mt-2 pt-3 border-t border-slate-100/80">
                  <div className="flex flex-wrap gap-1.5 justify-center">
                    {categoryDemandData.slice(0, 6).map((item, idx) => (
                      <div 
                        key={idx}
                        className="flex items-center gap-1.5 px-2 py-1 rounded-full border border-slate-100/60 bg-white shadow-3xs text-[10px] text-slate-600 font-medium"
                      >
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                        <span className="truncate max-w-[90px]">{item.name}</span>
                        <span className="font-mono text-[9px] font-bold text-slate-400 bg-slate-50 px-1 rounded">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* Quick Actions Setup Reminder lists */}
            <div className="bg-emerald-900/[0.02] border border-emerald-500/10 p-4 rounded-xl space-y-3">
              <h4 className="text-xs font-bold text-slate-700">SaaS Store Builder Checklist</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] text-slate-600">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 bg-emerald-100 rounded-full p-0.5 shrink-0" />
                  <span>Onboarding registered & dynamic URL online</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 bg-emerald-100 rounded-full p-0.5 shrink-0" />
                  <span>WhatsApp Business endpoint mapped</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 bg-emerald-100 rounded-full p-0.5 shrink-0" />
                  <span>Catalog loaded with active products ({products.length})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full border border-orange-500 text-orange-600 font-bold flex items-center justify-center text-[9px] shrink-0">!</span>
                  <span className="font-semibold text-slate-700">Add payment checkout processing links (Optional)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CATALOG INVENTORY MANAGER */}
        {activeTab === 'inventory' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Split page layout: Add item + Active items lists */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              
              {/* Product insert form / template bulk add */}
              <div className="lg:col-span-2 bg-slate-50 rounded-xl p-5 border border-slate-100/80">
                <div className="flex border-b border-slate-200/60 mb-4 pb-1">
                  <button
                    type="button"
                    onClick={() => setInventoryActionTab('single')}
                    className={`flex-1 text-[10px] uppercase tracking-wider font-extrabold pb-2 border-b-2 text-center cursor-pointer transition-all ${
                      inventoryActionTab === 'single'
                        ? 'border-emerald-600 text-slate-800'
                        : 'border-transparent text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    📝 Single Product
                  </button>
                  <button
                    type="button"
                    onClick={() => setInventoryActionTab('bulk')}
                    className={`flex-1 text-[10px] uppercase tracking-wider font-extrabold pb-2 border-b-2 text-center cursor-pointer transition-all ${
                      inventoryActionTab === 'bulk'
                        ? 'border-emerald-600 text-slate-800'
                        : 'border-transparent text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    ⚡ Bulk Templates
                  </button>
                </div>

                {inventoryActionTab === 'single' ? (
                  <>
                    <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-1">
                      <PlusCircle className="w-4 h-4 text-emerald-600" />
                      Add New Catalog Product
                    </h3>

                    <form onSubmit={handleAddProduct} className="space-y-3.5">
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-500 uppercase">Item Title</label>
                        <input 
                          type="text" 
                          required
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          placeholder="e.g. Designer Scent 100ml"
                          className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-semibold text-slate-500 uppercase">Price ({shopConfig.currencySymbol})</label>
                          <input 
                            type="number" 
                            required
                            value={newPrice}
                            onChange={(e) => setNewPrice(e.target.value)}
                            placeholder="Price"
                            className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-semibold text-slate-500 uppercase">Category Tag</label>
                          <select
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-705 focus:outline-none focus:border-emerald-500 cursor-pointer"
                          >
                            {customCategories.map(cat => (
                              <option key={cat} value={cat}>{cat}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold text-slate-500 uppercase">Initial Stock Remaining</label>
                        <input 
                          type="number" 
                          required
                          min={0}
                          value={newStockRemaining}
                          onChange={(e) => setNewStockRemaining(e.target.value)}
                          placeholder="e.g. 10"
                          className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold text-slate-500 uppercase mb-1">Pick High-Quality Stock Image Preset</label>
                        <div className="grid grid-cols-4 gap-1.5 bg-white p-2 border border-slate-100 rounded-lg">
                          {STOCK_CREATIVE_IMAGES.map((url, index) => (
                            <button
                              key={index}
                              type="button"
                              onClick={() => setNewImgIndex(index)}
                              className={`aspect-square rounded border-2 overflow-hidden relative ${
                                newImgIndex === index ? 'border-amber-400 scale-105 filter brightness-95' : 'border-transparent'
                              }`}
                            >
                              <img src={url} alt="preset" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold text-slate-500 uppercase">Description (Size/Fit/Delivery)</label>
                        <textarea 
                          value={newDescription}
                          onChange={(e) => setNewDescription(e.target.value)}
                          placeholder="e.g. Fits perfectly, breathable fabric, next day delivery across Abuja"
                          rows={2}
                          className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-emerald-500/5 cursor-pointer"
                      >
                        🚀 Load into Storefront Link
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="space-y-4">
                    <div className="text-left">
                      <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                        Bulk Preset Package Import
                      </h3>
                      <p className="text-[10px] text-slate-500 leading-relaxed">
                        Instantly seed your storefront with pre-defined high-quality products categorized by your specific business niche.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">Select Niche Template</label>
                        <select
                          value={selectedBulkTemplateId}
                          onChange={(e) => setSelectedBulkTemplateId(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-semibold cursor-pointer"
                        >
                          {BULK_TEMPLATES.map(t => (
                            <option key={t.id} value={t.id}>{t.name}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">Initial Stock for Template Products</label>
                        <input 
                          type="number" 
                          required
                          min={1}
                          value={bulkStockQty}
                          onChange={(e) => setBulkStockQty(e.target.value)}
                          placeholder="e.g. 15"
                          className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-mono"
                        />
                      </div>

                      {(() => {
                        const t = BULK_TEMPLATES.find(x => x.id === selectedBulkTemplateId);
                        if (!t) return null;
                        return (
                          <div className="space-y-1.5 pt-2">
                            <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                              Package Items Preview ({t.items.length})
                            </span>
                            <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                              {t.items.map((item, idx) => (
                                <div key={idx} className="flex gap-2 p-2 bg-white rounded-xl border border-slate-200/40 text-left">
                                  <img 
                                    src={item.imageUrl} 
                                    alt={item.title} 
                                    className="w-9 h-9 rounded-lg object-cover shrink-0 bg-slate-55 border border-slate-100" 
                                    referrerPolicy="no-referrer" 
                                  />
                                  <div className="min-w-0 flex-1">
                                    <div className="flex justify-between items-start gap-1">
                                      <p className="text-[11px] font-bold text-slate-800 truncate font-sans leading-none">{item.title}</p>
                                      <span className="text-[10px] font-mono font-bold text-emerald-600 shrink-0 leading-none">
                                        {shopConfig.currencySymbol}{item.price.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-1 mt-0.5">
                                      <span className="text-[8px] font-extrabold uppercase px-1 rounded bg-slate-100 text-slate-500 font-sans tracking-wide leading-none shrink-0">
                                        {item.category}
                                      </span>
                                      <p className="text-[9px] text-slate-400 truncate font-sans leading-none">
                                        {item.description}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })()}
                    </div>

                    <button
                      type="button"
                      onClick={handleBulkAddProducts}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-emerald-500/10 cursor-pointer mt-2"
                    >
                      🚀 Bulk Import template Package
                    </button>
                  </div>
                )}
              </div>

              {/* Active list column */}
              <div className="lg:col-span-3 space-y-4">
                <div className="flex justify-between items-center bg-slate-100 p-3 rounded-xl border border-slate-200/50">
                  <span className="text-[10px] font-mono font-bold text-slate-700 uppercase">
                    LIVE CATALOG ITEMS ({products.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setCategoryManagementOpen(!categoryManagementOpen)}
                    className="text-[10px] font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1.5 cursor-pointer bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-xs transition-hover"
                  >
                    <FolderKanban className="w-3.5 h-3.5 shrink-0" />
                    <span>Manage Categories</span>
                    <span className="bg-emerald-50 text-emerald-800 text-[8px] px-1 rounded font-mono font-black">{customCategories.length}</span>
                  </button>
                </div>

                {/* Inline Category Management Panel */}
                {categoryManagementOpen && (
                  <div className="bg-emerald-50/30 border border-emerald-100/80 rounded-2xl p-4 space-y-3 animate-fadeIn mb-2" id="category-editor-panel">
                    <div className="flex justify-between items-center border-b border-emerald-100/50 pb-1.5">
                      <div className="flex items-center gap-1">
                        <Tag className="w-3.5 h-3.5 text-emerald-700" />
                        <h4 className="text-[10px] font-extrabold text-emerald-800 uppercase tracking-wider">Catalog Categories Editor</h4>
                      </div>
                      <button 
                        type="button"
                        onClick={() => setCategoryManagementOpen(false)}
                        className="text-slate-400 hover:text-slate-600 text-[10px] font-bold"
                      >
                        ✕ Close
                      </button>
                    </div>

                    {/* Create New Category Form */}
                    <form onSubmit={handleCreateCategory} className="flex gap-2">
                      <input 
                        type="text"
                        required
                        value={newCustomCategoryInput}
                        onChange={(e) => setNewCustomCategoryInput(e.target.value)}
                        placeholder="Add new category (e.g. Shoes, Clothes)..."
                        className="flex-1 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-sans"
                      />
                      <button 
                        type="submit"
                        className="bg-emerald-600 hover:bg-emerald-750 text-white text-[10.5px] uppercase font-bold tracking-wider px-3.5 py-1.5 rounded-lg shrink-0 transition-all cursor-pointer whitespace-nowrap active:translate-y-[0.5px]"
                      >
                        Add Category
                      </button>
                    </form>

                    {/* Categories List with Editing inline and Deletion */}
                    <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1">
                      {customCategories.map((cat) => (
                        <div key={cat} className="flex justify-between items-center bg-white p-2 border border-slate-150 rounded-xl text-xs shadow-xs">
                          {editingCategoryName === cat ? (
                            <div className="flex items-center gap-2 flex-1">
                              <input 
                                type="text"
                                value={editingCategoryValue}
                                onChange={(e) => setEditingCategoryValue(e.target.value)}
                                className="flex-1 bg-slate-50 border border-slate-300 rounded px-2 py-1 text-xs focus:outline-none focus:border-emerald-500 font-sans font-semibold text-slate-800"
                                autoFocus
                              />
                              <button 
                                type="button"
                                onClick={() => handleRenameCategory(cat)}
                                className="text-emerald-700 font-extrabold hover:underline text-[10.5px]"
                              >
                                Save
                              </button>
                              <button 
                                type="button"
                                onClick={() => setEditingCategoryName(null)}
                                className="text-slate-400 font-bold hover:underline text-[10.5px]"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <>
                              <div className="flex items-center gap-1.5 font-semibold text-slate-700 font-sans">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                <span>{cat}</span>
                                <span className="text-[9px] text-slate-400 font-normal font-mono">({products.filter(p => p.category === cat).length} items)</span>
                              </div>
                              <div className="flex items-center gap-2.5 shrink-0 select-none">
                                <button 
                                  type="button"
                                  onClick={() => {
                                    setEditingCategoryName(cat);
                                    setEditingCategoryValue(cat);
                                  }}
                                  className="text-[10px] text-slate-500 hover:text-emerald-700 hover:underline cursor-pointer font-bold"
                                >
                                  Rename
                                </button>
                                <button 
                                  type="button"
                                  onClick={() => handleDeleteCategory(cat)}
                                  className="text-[10px] text-red-500 hover:text-red-750 cursor-pointer font-bold"
                                >
                                  Delete
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Category Filtering Chips */}
                <div className="bg-slate-50 p-2 rounded-xl border border-slate-150 flex flex-wrap gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveCategoryFilter('All')}
                    className={`px-2.5 py-1 text-[11px] font-extrabold rounded-lg cursor-pointer transition-all ${
                      activeCategoryFilter === 'All'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    📂 All ({products.length})
                  </button>
                  {customCategories.map(cat => {
                    const count = products.filter(p => p.category === cat).length;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setActiveCategoryFilter(cat)}
                        className={`px-2.5 py-1 text-[11px] font-extrabold rounded-lg cursor-pointer transition-all flex items-center gap-1 ${
                          activeCategoryFilter === cat
                            ? 'bg-emerald-600 text-white shadow-xs'
                            : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                        }`}
                      >
                        <span>{cat}</span>
                        <span className={`text-[9px] px-1 rounded-xs font-mono font-bold ${
                          activeCategoryFilter === cat ? 'bg-emerald-700 text-emerald-100' : 'bg-slate-100 text-slate-500'
                        }`}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Catalog list viewport */}
                <div className="grid grid-cols-1 gap-2.5 max-h-[400px] overflow-y-auto pr-1">
                  {(() => {
                    const filtered = activeCategoryFilter === 'All' 
                      ? products 
                      : products.filter(p => p.category === activeCategoryFilter);
                    
                    if (filtered.length === 0) {
                      return (
                        <div className="text-center py-12 bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-6">
                          <span className="text-2xl block mb-1">🏷️</span>
                          <p className="text-xs font-bold text-slate-600">No items under "{activeCategoryFilter}"</p>
                          <p className="text-[10px] text-slate-400 mt-1 max-w-[220px] mx-auto leading-relaxed">
                            No loaded catalog products match this filter. Create items or change tags to see them here!
                          </p>
                        </div>
                      );
                    }

                    return filtered.map((p) => (
                      <div key={p.id} className="bg-white border border-slate-100 p-3 rounded-xl flex justify-between items-center shadow-xs transition-hover hover:border-slate-200">
                        <div className="flex gap-3">
                          <div className="w-12 h-12 bg-slate-50 rounded-lg border border-slate-150 overflow-hidden shrink-0 relative">
                            <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-800 text-xs truncate max-w-[160px]">{p.title}</h4>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="font-mono text-[11px] font-semibold text-slate-700">
                                {shopConfig.currencySymbol}{p.price.toLocaleString()}
                              </span>
                              <span className="text-[9px] text-emerald-800 border border-emerald-100 bg-emerald-50 px-1.5 py-0.5 rounded font-bold font-sans">
                                {p.category}
                              </span>
                            </div>

                            {/* Stock Controller & Automated Warning Notification Badge */}
                            <div className="flex items-center flex-wrap gap-2 mt-2">
                              <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg px-2 py-0.5 gap-2">
                                <span className="text-[9px] text-slate-450 font-bold uppercase tracking-wider">Qty:</span>
                                <button
                                  type="button"
                                  onClick={() => handleUpdateStock(p.id, Math.max(0, (p.stockRemaining ?? 10) - 1))}
                                  className="w-4 h-4 rounded bg-slate-200 hover:bg-slate-300 active:scale-95 text-[10px] font-black flex items-center justify-center cursor-pointer select-none border border-slate-300"
                                  title="Reduce stock quantity"
                                >
                                  -
                                </button>
                                <span className="font-mono text-xs font-black text-slate-800 min-w-[14px] text-center">
                                  {p.stockRemaining ?? 10}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleUpdateStock(p.id, (p.stockRemaining ?? 10) + 1)}
                                  className="w-4 h-4 rounded bg-slate-200 hover:bg-slate-300 active:scale-95 text-[10px] font-black flex items-center justify-center cursor-pointer select-none border border-slate-300"
                                  title="Increase stock quantity"
                                >
                                  +
                                </button>
                              </div>

                              {/* Automated Notificative Badge on <= 3 Remaining Stock */}
                              {(p.stockRemaining ?? 10) <= 3 && (
                                <span className="inline-flex items-center gap-1.5 bg-amber-500 text-white font-extrabold text-[9px] uppercase px-2 py-0.5 rounded-md tracking-wider animate-pulse border border-amber-600/20 shadow-xs shadow-amber-500/20">
                                  ⚠️ Low Stock ({p.stockRemaining ?? 10} left)
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-1.5 items-center">
                          <button
                            type="button"
                            onClick={() => handleToggleVisibility(p.id)}
                            className={`flex items-center gap-1.5 text-[10px] font-bold px-2 py-1 rounded-md cursor-pointer transition-all ${
                              p.isVisible !== false 
                                ? 'bg-sky-50 text-sky-700 hover:bg-sky-100 border border-sky-200/50' 
                                : 'bg-slate-100 text-slate-500 hover:bg-slate-200 border border-slate-200'
                            }`}
                            title={p.isVisible !== false ? "Visible on storefront - click to hide" : "Hidden on storefront - click to show"}
                          >
                            {p.isVisible !== false ? (
                              <>
                                <Eye className="w-3.5 h-3.5 text-sky-500" />
                                <span>Shown</span>
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-3.5 h-3.5 text-slate-400" />
                                <span>Hidden</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleToggleStock(p.id)}
                            className={`text-[10px] font-semibold px-2 py-1 rounded-md cursor-pointer transition-all ${
                              p.inStock 
                                ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200/50' 
                                : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200/50'
                            }`}
                          >
                            {p.inStock ? "✓ Live" : "📋 Restocking"}
                          </button>
                          <button 
                            type="button"
                            onClick={() => handleDeleteProduct(p.id)}
                            className="p-1.5 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-lg cursor-pointer"
                          >
                            <Trash className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ));
                  })()}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 3: INBOUND ORDERS REAL-TIME DESK */}
        {activeTab === 'orders' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex justify-between items-center p-3 bg-slate-50 border border-slate-100 rounded-xl">
              <div>
                <h3 className="text-xs font-bold text-slate-800">Inbound Active Inquiries</h3>
                <p className="text-[10px] text-slate-400">Order templates generated from consumers inside the mobile preview</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportOrders}
                  className="flex items-center gap-1.5 text-[10px] font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 transition-all cursor-pointer shadow-3xs hover:text-slate-900"
                  id="export-orders-btn"
                  title="Export all store orders to a CSV spreadsheet"
                >
                  <Download className="w-3.5 h-3.5 text-slate-500" />
                  <span>Export Orders</span>
                </button>
                <span className="text-[9px] font-mono text-emerald-800 bg-emerald-50 px-2 py-1.5 rounded border border-emerald-100 font-bold shrink-0">
                  Direct Sync Active
                </span>
              </div>
            </div>

            {/* Filter controls panel */}
            <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl space-y-3.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/60 pb-2.5">
                <span className="text-[10px] uppercase font-mono tracking-widest font-extrabold text-slate-500 flex items-center gap-1.5">
                  <FolderKanban className="w-3.5 h-3.5 text-slate-500" />
                  Order Pipeline & Date Filters
                </span>
                {(orderStatusFilter !== 'all' || orderStartDate || orderEndDate || orderPresetRange !== 'all') && (
                  <button
                    onClick={() => {
                      setOrderStatusFilter('all');
                      setOrderStartDate('');
                      setOrderEndDate('');
                      setOrderPresetRange('all');
                    }}
                    className="text-[10px] text-rose-600 hover:text-rose-750 font-bold uppercase tracking-wider hover:underline flex items-center gap-1 cursor-pointer font-sans"
                  >
                    Reset Filters ✕
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                {/* Status selector */}
                <div className="md:col-span-6 space-y-1.5">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status Filter</label>
                  <div className="flex flex-wrap gap-1.5">
                    {(['all', 'pending', 'confirmed', 'dispatched', 'completed', 'cancelled'] as const).map((st) => (
                      <button
                        key={st}
                        onClick={() => setOrderStatusFilter(st)}
                        className={`text-[10px] font-bold py-1.5 px-3 rounded-lg border text-center transition-all capitalize cursor-pointer select-none ${
                          orderStatusFilter === st
                            ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                            : 'bg-white border-slate-200 text-slate-600 hover:text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        {st === 'all' ? '📁 All' : st === 'pending' ? '⏳ Pending' : st === 'completed' ? '✓ Completed' : st === 'cancelled' ? '✕ Cancelled' : st}
                      </button>
                    ))}
                  </div>
                </div>

                {/* From Date selector */}
                <div className="md:col-span-3 space-y-1.5">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Created After</label>
                  <input
                    type="date"
                    value={orderStartDate}
                    onChange={(e) => {
                      setOrderStartDate(e.target.value);
                      setOrderPresetRange('custom');
                    }}
                    className="w-full bg-white border border-slate-200 rounded-xl p-2 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                {/* To Date selector */}
                <div className="md:col-span-3 space-y-1.5">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Created Before</label>
                  <input
                    type="date"
                    value={orderEndDate}
                    onChange={(e) => {
                      setOrderEndDate(e.target.value);
                      setOrderPresetRange('custom');
                    }}
                    className="w-full bg-white border border-slate-200 rounded-xl p-2 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {/* Date Presets Selector */}
              <div className="space-y-1.5 pt-1 border-t border-slate-200/50">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Quick Date Presets</label>
                <div className="flex flex-wrap gap-1.5">
                  {(['all', 'today', 'week', 'month', 'last_month', '30days'] as const).map((preset) => {
                    const label = preset === 'all' ? '📁 All Time' :
                                  preset === 'today' ? '📅 Today' :
                                  preset === 'week' ? '📅 This Week' :
                                  preset === 'month' ? '📅 This Month' :
                                  preset === 'last_month' ? '📅 Last Month' :
                                  '📅 Last 30 Days';
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => handleOrderPresetChange(preset)}
                        className={`text-[10px] font-bold py-1.5 px-3 rounded-lg border text-center transition-all cursor-pointer select-none ${
                          orderPresetRange === preset
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                            : 'bg-white border-slate-200 text-slate-600 hover:text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Filtered Period Statistics Panel */}
              {(() => {
                const rangeFilteredOrders = orders.filter((o) => {
                  if (orderStartDate || orderEndDate) {
                    const orderDate = o.dateString || new Date().toISOString().split('T')[0];
                    if (orderStartDate && orderDate < orderStartDate) return false;
                    if (orderEndDate && orderDate > orderEndDate) return false;
                  }
                  return true;
                });

                const totalPeriodValue = rangeFilteredOrders.reduce((sum, o) => sum + o.totalPrice, 0);
                const completedPeriodValue = rangeFilteredOrders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.totalPrice, 0);
                const pendingPeriodValue = rangeFilteredOrders.filter(o => o.status !== 'completed' && o.status !== 'cancelled').reduce((sum, o) => sum + o.totalPrice, 0);

                return (
                  <div className="pt-3.5 border-t border-slate-200/50 space-y-2" id="filtered-period-analytics-panel">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-mono tracking-widest font-extrabold text-slate-500">
                        📈 {orderPresetRange === 'all' ? 'All Time' : 'Selected Period'} Performance Summary
                      </span>
                      <span className="text-[9px] text-slate-450 font-mono">
                        {orderStartDate || 'Earliest'} to {orderEndDate || 'Latest'}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                      <div className="bg-white border border-slate-200/60 rounded-xl p-3 shadow-3xs flex flex-col justify-between">
                        <span className="text-[9px] font-semibold text-slate-400 uppercase">Period Inquiries</span>
                        <span className="text-sm font-mono font-extrabold text-slate-800 block mt-1">
                          {rangeFilteredOrders.length} order{rangeFilteredOrders.length !== 1 ? 's' : ''}
                        </span>
                      </div>

                      <div className="bg-white border border-slate-200/60 rounded-xl p-3 shadow-3xs flex flex-col justify-between">
                        <span className="text-[9px] font-semibold text-slate-400 uppercase">Total Est. Value</span>
                        <span className="text-sm font-mono font-extrabold text-slate-800 block mt-1">
                          {shopConfig.currencySymbol}{totalPeriodValue.toLocaleString()}
                        </span>
                      </div>

                      <div className="bg-white border border-slate-200/60 rounded-xl p-3 shadow-3xs flex flex-col justify-between bg-emerald-50/5 border-emerald-100/50">
                        <span className="text-[9px] font-semibold text-emerald-700 uppercase">Completed Sales</span>
                        <span className="text-sm font-mono font-extrabold text-emerald-600 block mt-1">
                          {shopConfig.currencySymbol}{completedPeriodValue.toLocaleString()}
                        </span>
                      </div>

                      <div className="bg-white border border-slate-200/60 rounded-xl p-3 shadow-3xs flex flex-col justify-between bg-amber-50/5 border-amber-100/50">
                        <span className="text-[9px] font-semibold text-amber-700 uppercase font-sans">Awaiting / Pending</span>
                        <span className="text-sm font-mono font-extrabold text-amber-600 block mt-1">
                          {shopConfig.currencySymbol}{pendingPeriodValue.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {(() => {
              const filteredOrders = orders.filter((o) => {
                // Status Filter
                if (orderStatusFilter !== 'all') {
                  if (o.status !== orderStatusFilter) {
                    return false;
                  }
                }

                // Date Filter
                if (orderStartDate || orderEndDate) {
                  const orderDate = o.dateString || new Date().toISOString().split('T')[0];
                  if (orderStartDate && orderDate < orderStartDate) {
                    return false;
                  }
                  if (orderEndDate && orderDate > orderEndDate) {
                    return false;
                  }
                }

                return true;
              });

              if (orders.length === 0) {
                return (
                  <div className="text-center py-16 text-slate-400 border border-dashed border-slate-200 rounded-2xl">
                    <span className="block text-2xl mb-2">📥</span>
                    <p className="text-xs font-bold text-slate-600 font-sans">No storefront orders generated yet.</p>
                    <p className="text-[10px] text-slate-400 mt-1 max-w-[280px] mx-auto font-sans">
                      Pre-arrange products, then toggle to the live telephone emulator side on the right, add to cart and submit a test order!
                    </p>
                  </div>
                );
              }

              if (filteredOrders.length === 0) {
                return (
                  <div className="text-center py-16 text-slate-400 border border-dashed border-slate-200 rounded-2xl bg-white">
                    <span className="block text-2xl mb-2">🔍</span>
                    <p className="text-xs font-bold text-slate-600 font-sans">No matching inquiries found.</p>
                    <p className="text-[10px] text-slate-400 mt-1 max-w-[280px] mx-auto font-sans font-medium">
                      Try resetting your status filters or adjusting the specified date range period.
                    </p>
                  </div>
                );
              }

              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredOrders.map((o) => (
                    <div key={o.id} className="bg-white border border-slate-100 rounded-2xl p-4 shadow-xs relative flex flex-col justify-between">
                      <span className="absolute top-4 right-4 font-mono text-[9px] text-slate-450 font-semibold">
                        {o.timestamp} {o.dateString && `(${o.dateString})`}
                      </span>

                      <div>
                        <div className="flex items-center gap-1">
                          <span className="font-mono text-[10px] text-slate-400 font-bold">ID: {o.id.toUpperCase()}</span>
                          <span className={`text-[9px] px-2 py-0.5 rounded font-mono font-bold uppercase ${
                            o.status === 'pending' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                            o.status === 'confirmed' ? 'bg-indigo-600 text-white border border-indigo-700 shadow-xs' :
                            o.status === 'dispatched' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                            o.status === 'completed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                            'bg-rose-50 text-rose-700 border border-rose-200'
                          }`}>
                            {o.status === 'confirmed' ? 'READY TO PROCESS' : o.status.toUpperCase()}
                          </span>
                        </div>

                        <div className="mt-2.5">
                          <h4 className="font-extrabold text-xs text-slate-800">{o.customerName}</h4>
                          <p className="text-[10px] text-slate-500 font-mono mt-0.5">{o.customerPhone}</p>
                          <p className="text-[10px] text-slate-600 italic font-mono mt-1 max-w-full truncate bg-slate-50 px-2 py-1 rounded md:max-w-xs">
                            📍 {o.customerAddress}
                          </p>
                        </div>

                        {/* Items breakdown and math values */}
                        <div className="my-3 border-y border-dashed border-slate-120 py-2 space-y-1.5 text-[10px]">
                          {o.items.map((item, index) => (
                            <div key={index} className="flex justify-between text-slate-700">
                              <span>{item.title} (x{item.quantity})</span>
                              <span className="font-mono">{shopConfig.currencySymbol}{item.price.toLocaleString()}</span>
                            </div>
                          ))}
                          <div className="flex justify-between font-bold text-slate-900 pt-1 text-xs font-mono">
                            <span>TOTAL VALUE:</span>
                            <span>{shopConfig.currencySymbol}{o.totalPrice.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 mt-2">
                        <div className="flex flex-wrap gap-1">
                          <button
                            onClick={() => handleUpdateOrderStatus(o.id, 'confirmed')}
                            className={`flex-1 text-[9px] py-1 font-bold rounded-lg cursor-pointer transition-all ${
                              o.status === 'confirmed' ? 'bg-indigo-600 text-white border border-indigo-700' : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-100'
                            }`}
                          >
                            Ready to Process
                          </button>
                          <button
                            onClick={() => handleUpdateOrderStatus(o.id, 'dispatched')}
                            className={`flex-1 text-[9px] py-1 font-bold rounded-lg cursor-pointer transition-all ${
                              o.status === 'dispatched' ? 'bg-blue-600 text-white border border-blue-700' : 'bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-100'
                            }`}
                          >
                            Dispatch
                          </button>
                          <button
                            onClick={() => handleUpdateOrderStatus(o.id, 'completed')}
                            className={`flex-1 text-[9px] py-1 font-bold rounded-lg cursor-pointer transition-all ${
                              o.status === 'completed' ? 'bg-emerald-600 text-white border border-emerald-700' : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-100'
                            }`}
                          >
                            Complete
                          </button>
                          <button
                            onClick={() => handleUpdateOrderStatus(o.id, 'cancelled')}
                            className={`flex-1 text-[9px] py-1 font-bold rounded-lg cursor-pointer transition-all ${
                              o.status === 'cancelled' ? 'bg-rose-600 text-white border border-rose-700' : 'bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-100'
                            }`}
                          >
                            Cancel
                          </button>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <button
                            onClick={() => {
                              const receiptMsg = `🧾 *ORDER CONFIRMATION* 🧾\n\nHello *${o.customerName}*! Thank you for shopping with *${shopConfig.name}* ✨\n\n*Order ID:* #${o.id.toUpperCase()}\n*Status:* ${o.status.toUpperCase()}\n\n*Order Summary:*\n${o.items.map(item => `▫️ ${item.title} (x${item.quantity}) - ${shopConfig.currencySymbol}${item.price.toLocaleString()}`).join('\n')}\n\n*Total Amount:* ${shopConfig.currencySymbol}${o.totalPrice.toLocaleString()}\n*Payment Method:* ${o.paymentMethod.toUpperCase()}\n\n*Delivery Details:*\n📍 ${o.customerAddress}\n\nWe will update you once your order is dispatched. Let us know if you have any questions! 🙏`;
                              handleCopyClipboard(receiptMsg);
                            }}
                            className="w-full text-[10px] py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer font-sans"
                          >
                            <Copy className="w-3.5 h-3.5" />
                            Copy Customer Receipt
                          </button>
                          
                          <button
                            onClick={() => handleCopyClipboard(o.whatsappMessageContent)}
                            className="w-full text-[10px] py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer font-sans"
                          >
                            <Copy className="w-3.5 h-3.5" />
                            Copy Organized Order Text
                          </button>

                          {o.status === 'confirmed' && (
                            <a
                              href={`https://wa.me/${o.customerPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                                `Hello *${o.customerName}*! This is *${shopConfig.name}* 🌸\n\nWe have processed your order *#${o.id.toUpperCase()}* and it is now *Ready to Process*! 🚀\n\n*Order Summary:*\n${o.items.map(item => `- ${item.title} (x${item.quantity})`).join('\n')}\n\n*Total:* ${shopConfig.currencySymbol}${o.totalPrice.toLocaleString()}\n*Delivery Address:* ${o.customerAddress}\n\nPlease let us know if you are ready to receive your items! Thank you. ✨`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full text-[10px] py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer font-sans transition-all shadow-xs border border-emerald-700 hover:scale-[1.01] active:scale-[0.99]"
                            >
                              <MessageCircle className="w-3.5 h-3.5 text-white fill-current" />
                              Direct WhatsApp Chat
                            </a>
                          )}
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              );
            })()}
          </div>
        )}

        {/* TAB 4: REAL AI-POWERED WHATSAPP STATUS COPY TOOL AND LOGO MAKER */}
        {activeTab === 'ai_magic' && (
          <div className="space-y-6 animate-fadeIn" id="ai-magic-tab-view">
            
            {/* AI Studio Sub Tabs Selector */}
            <div className="flex bg-slate-100 p-1 rounded-xl max-w-xs transition-all">
              <button
                type="button"
                onClick={() => setSubAiTab('captions')}
                className={`flex-1 text-[10px] uppercase tracking-wider font-extrabold py-2 px-3 rounded-lg text-center cursor-pointer transition-all ${
                  subAiTab === 'captions'
                    ? 'bg-white text-slate-800 shadow-xs'
                    : 'text-slate-450 hover:text-slate-650'
                }`}
                id="ai-subtab-captions"
              >
                📝 Captions
              </button>
              <button
                type="button"
                onClick={() => setSubAiTab('logo')}
                className={`flex-1 text-[10px] uppercase tracking-wider font-extrabold py-2 px-3 rounded-lg text-center cursor-pointer transition-all ${
                  subAiTab === 'logo'
                    ? 'bg-white text-slate-800 shadow-xs'
                    : 'text-slate-450 hover:text-slate-650'
                }`}
                id="ai-subtab-logo"
              >
                🎨 Brand Logo
              </button>
            </div>

            {subAiTab === 'captions' ? (
              <div className="space-y-6 animate-fadeIn">
                {/* Header / Info box */}
                <div className="p-4 bg-emerald-50 border border-emerald-200/60 rounded-2xl flex items-start gap-3.5" id="captions-info-banner">
                  <Sparkles className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 animate-pulse" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">AI-Powered WhatsApp Status Copywriter</h4>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      Engage your customers and drive organic traffic! Select your catalog focal points, choose an emotional marketing tone, and generate 3 custom high-converting caption frames optimized with asterisks (*bolding*) and emojis.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left Column: Input Settings */}
                  <div className="lg:col-span-5 space-y-4 bg-white p-5 rounded-2xl border border-slate-150 shadow-xs" id="caption-params-form">
                    <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5 uppercase tracking-wider pb-2 border-b border-slate-100">
                      ⚙️ Caption Parameters
                    </h3>
                    
                    {/* Product / Store Focus selector */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Highlighted Catalog Focus
                      </label>
                      <select
                        value={selectedAIProduct}
                        onChange={(e) => setSelectedAIProduct(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-medium"
                      >
                        <option value="general">✨ General Store Promotion (All Products)</option>
                        {products.map(p => (
                          <option key={p.id} value={p.id}>📦 {p.title} ({shopConfig.currencySymbol}{p.price.toLocaleString()})</option>
                        ))}
                      </select>
                    </div>

                    {/* Tone / Vibe presets */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Marketing Vibe / Copy Tone
                      </label>
                      <div className="grid grid-cols-2 gap-2 text-[10px] font-bold">
                        {[
                          { id: 'urgent', label: '⚡ Urgent / FOMO', color: 'border-amber-200 hover:bg-amber-50 text-amber-800 bg-amber-50/20' },
                          { id: 'casual', label: '🌸 Casual / Friendly', color: 'border-sky-200 hover:bg-sky-50 text-sky-800 bg-sky-50/20' },
                          { id: 'funny', label: '🎭 Funny / Witty', color: 'border-purple-200 hover:bg-purple-50 text-purple-800 bg-purple-50/20' },
                          { id: 'bold', label: '💎 Bold / Premium', color: 'border-indigo-200 hover:bg-indigo-50 text-indigo-800 bg-indigo-50/20' },
                          { id: 'discount', label: '🏷️ Deals / Offers', color: 'border-emerald-200 hover:bg-emerald-50 text-emerald-800 bg-emerald-50/20' }
                        ].map((tone) => (
                          <button
                            key={tone.id}
                            type="button"
                            onClick={() => setSelectedAITone(tone.id as any)}
                            className={`p-2.5 border rounded-xl text-left cursor-pointer transition-all ${
                              selectedAITone === tone.id
                                ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                                : tone.color
                            }`}
                          >
                            {tone.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Generate Button */}
                    <button
                      type="button"
                      disabled={isGeneratingAI}
                      onClick={handleGenerateAISocials}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-xs font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-emerald-600/10 active:scale-98"
                    >
                      <Sparkles className={`w-4 h-4 text-white ${isGeneratingAI ? 'animate-spin' : 'animate-pulse'}`} />
                      {isGeneratingAI ? "Writing copy with Gemini..." : "Generate 3 Status Options"}
                    </button>
                  </div>

                  {/* Right Column: Generative Outputs & Mock WhatsApp Preview */}
                  <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* Option Selector List */}
                    <div className="bg-white border border-slate-150 p-4 rounded-2xl shadow-xs flex flex-col justify-between">
                      <div>
                        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider pb-2 border-b border-slate-100 mb-3 flex items-center gap-1">
                          📥 Copy Candidates
                        </h3>

                        {isGeneratingAI ? (
                          <div className="py-24 text-center space-y-3.5">
                            <RefreshCw className="w-8 h-8 animate-spin text-emerald-600 mx-auto" />
                            <p className="text-[11px] font-mono text-slate-500 animate-pulse">
                              Consulting Gemini model for catchy copy...
                            </p>
                          </div>
                        ) : generatedCaptions.length > 0 ? (
                          <div className="space-y-2">
                            {generatedCaptions.map((opt, idx) => (
                              <button
                                key={idx}
                                onClick={() => setActiveCaptionIndex(idx)}
                                className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer select-none ${
                                  activeCaptionIndex === idx
                                    ? 'bg-emerald-50/50 border-emerald-500 text-slate-800 shadow-xs'
                                    : 'bg-slate-50/40 border-slate-200 text-slate-650 hover:bg-slate-50'
                                }`}
                              >
                                <div className="flex items-center gap-1.5">
                                  <span className={`w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center ${
                                    activeCaptionIndex === idx ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-650'
                                  }`}>
                                    {idx + 1}
                                  </span>
                                  <span className="text-[10px] font-extrabold uppercase truncate tracking-wider font-sans">
                                    {opt.headline}
                                  </span>
                                </div>
                                <p className="text-[10px] text-slate-500 line-clamp-2 mt-1.5 font-mono">
                                  {opt.caption}
                                </p>
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="py-16 text-center text-slate-400">
                            <span className="block text-2xl mb-2">💡</span>
                            <p className="text-[11px] font-semibold text-slate-600 font-sans">No status captions generated yet.</p>
                            <p className="text-[10px] text-slate-400 mt-1 max-w-[200px] mx-auto leading-relaxed">
                              Click "Generate 3 Status Options" on the left to activate our copywriter engine!
                            </p>
                          </div>
                        )}
                      </div>

                      {generatedCaptions.length > 0 && !isGeneratingAI && (
                        <button
                          onClick={() => handleCopyClipboard(generatedCaptions[activeCaptionIndex]?.caption || "")}
                          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 text-xs rounded-xl cursor-pointer transition-all flex items-center justify-center gap-1.5 mt-4"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          Copy Option {activeCaptionIndex + 1} Content
                        </button>
                      )}
                    </div>

                    {/* Simulated WhatsApp Status preview */}
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-slate-100 flex flex-col justify-between min-h-[300px] relative overflow-hidden shadow-md">
                      {/* WhatsApp style header status */}
                      <div>
                        <div className="flex items-center gap-2 border-b border-slate-800 pb-2 mb-3.5">
                          {shopConfig.logoUrl ? (
                            <img 
                              src={shopConfig.logoUrl} 
                              alt="Logo" 
                              className="w-7 h-7 rounded-full object-cover border border-emerald-550 shadow-sm" 
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="w-7 h-7 rounded-full bg-emerald-600/35 border border-emerald-500 flex items-center justify-center text-xs font-bold text-white uppercase shadow-sm">
                              {shopConfig.name.slice(0, 2)}
                            </div>
                          )}
                          <div>
                            <div className="text-[10px] font-extrabold text-slate-100">{shopConfig.name} Status</div>
                            <div className="text-[8px] text-emerald-400 font-mono flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                              Now active • Promo Preview
                            </div>
                          </div>
                        </div>

                        {/* WhatsApp Status Body Screen representation */}
                        <div className="bg-teal-950/20 border border-teal-500/10 rounded-xl p-3 font-sans text-xs leading-relaxed max-h-[220px] overflow-y-auto whitespace-pre-wrap select-all text-slate-200 scrollbar-none relative">
                          {isGeneratingAI ? (
                            <div className="py-12 text-center text-slate-500 flex flex-col items-center gap-1.5 justify-center">
                              <span className="text-[11px] font-mono text-emerald-400 animate-pulse">Syncing copywriting...</span>
                            </div>
                          ) : generatedCaptions.length > 0 ? (
                            <span className="font-mono text-[10px] tracking-normal leading-relaxed text-slate-200">
                              {generatedCaptions[activeCaptionIndex]?.caption}
                            </span>
                          ) : (
                            <div className="py-12 text-center text-slate-600 flex flex-col items-center justify-center gap-2">
                              <span className="text-xl">📱</span>
                              <span className="text-[10px] italic font-sans">
                                Captions copied here can be pasted straight into your WhatsApp status editor alongside your wa.store link!
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-800 text-center">
                        <span className="text-[8px] uppercase tracking-widest font-mono text-slate-500">
                          WhatsApp Status Frame Emulator
                        </span>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6 animate-fadeIn" id="logo-designer-view">
                {/* Header / Info box */}
                <div className="p-4 bg-emerald-50 border border-emerald-200/60 rounded-2xl flex items-start gap-3.5" id="logo-info-banner">
                  <Sparkles className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 animate-pulse" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">AI Store Brand Logo Designer</h4>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      No graphic design skills? No problem! Our state-of-the-art Imagen 3 model will automatically craft a stunning, high-quality, professional square logo tailored perfectly to your storefront's industry niche and brand styling.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left Column: Input Settings */}
                  <div className="lg:col-span-5 space-y-4 bg-white p-5 rounded-2xl border border-slate-150 shadow-xs" id="logo-params-form">
                    <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5 uppercase tracking-wider pb-2 border-b border-slate-100">
                      🎨 Brand Parameters
                    </h3>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Storefront Brand Name
                      </label>
                      <input
                        type="text"
                        value={shopConfig.name}
                        disabled
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-500 font-medium cursor-not-allowed"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Industry / Niche Specialty
                      </label>
                      <input
                        type="text"
                        value={shopConfig.niche}
                        disabled
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-500 font-medium cursor-not-allowed"
                      />
                      <span className="text-[9px] text-slate-400 block italic leading-normal">
                        Note: Logo prompt integrates your active niche specialty of *{shopConfig.niche}*. Customize settings in standard shop config if desired!
                      </span>
                    </div>

                    {/* Logo Style / Creative Preset */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Logo Artistic Style Preset
                      </label>
                      <div className="grid grid-cols-1 gap-2 text-[10px] font-bold">
                        {[
                          { id: 'minimalist', label: '🌱 Minimalist & Clean', desc: 'Flat vector graphics, simple lines, clean white/pastel aesthetic' },
                          { id: 'luxury', label: '👑 Luxury & Gold', desc: 'Premium deep dark backgrounds with gold lettering and royal ornaments' },
                          { id: 'playful', label: '🎨 Playful & Vibrant', desc: 'Colorful high-contrast pop-art/sticker cartoon badge' },
                          { id: 'cyber', label: '⚡ Cyber / Neon Tech', desc: 'Futuristic glowing lines, dark carbon texture, electronic neon aesthetic' },
                          { id: 'handcrafted', label: '🧵 Vintage Handcrafted', desc: 'Rustic textured lettering, custom hand-drawn outline style' }
                        ].map((style) => (
                          <button
                            type="button"
                            key={style.id}
                            onClick={() => setLogoStyle(style.id as any)}
                            className={`w-full p-2.5 rounded-xl border text-left cursor-pointer transition-all flex flex-col gap-0.5 ${
                              logoStyle === style.id
                                ? 'bg-emerald-50/70 border-emerald-500 text-emerald-950 shadow-xs'
                                : 'bg-white border-slate-200 text-slate-650 hover:bg-slate-50'
                            }`}
                          >
                            <span className="font-extrabold text-[11px]">{style.label}</span>
                            <span className="text-[9px] font-normal text-slate-500">{style.desc}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleGenerateLogo}
                      disabled={isGeneratingLogo}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-600/15 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      id="generate-logo-btn"
                    >
                      <Sparkles className={`w-4 h-4 ${isGeneratingLogo ? 'animate-spin' : ''}`} />
                      {isGeneratingLogo ? 'Designing Masterpiece...' : 'Generate Store Logo'}
                    </button>

                    {logoError && (
                      <div className="p-3 bg-rose-50 border border-rose-250 text-rose-800 rounded-xl text-[10px] leading-relaxed font-medium">
                        ⚠️ {logoError}
                      </div>
                    )}
                  </div>

                  {/* Right Column: Preview frame */}
                  <div className="lg:col-span-7 flex flex-col gap-4">
                    <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-xs space-y-4">
                      <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5 uppercase tracking-wider pb-2 border-b border-slate-100">
                        🖥 Honor Design Studio Preview
                      </h3>

                      <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100/80 flex flex-col items-center justify-center min-h-[340px] text-center relative overflow-hidden shadow-xs">
                        {isGeneratingLogo ? (
                          <div className="flex flex-col items-center justify-center gap-3 py-12">
                            <div className="relative">
                              <div className="w-16 h-16 rounded-full border-4 border-slate-100 border-t-emerald-500 animate-spin" />
                              <Sparkles className="w-6 h-6 text-emerald-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                            </div>
                            <div className="space-y-1">
                              <h4 className="text-xs font-bold text-slate-800">Drafting Branding Logo...</h4>
                              <p className="text-[10px] text-slate-500 max-w-xs leading-relaxed">
                                Calling Imagen 3 to paint a beautiful logo representing *{shopConfig.name}* with a *{logoStyle}* theme. This will take about 10 seconds.
                              </p>
                            </div>
                          </div>
                        ) : generatedLogoUrl ? (
                          <div className="space-y-4 w-full flex flex-col items-center">
                            <div className="w-48 h-48 rounded-2xl overflow-hidden border-4 border-white shadow-xl bg-white relative group">
                              <img
                                src={generatedLogoUrl}
                                alt="AI Generated Logo Concept"
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            
                            <div className="space-y-1">
                              <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                                Spark Concept Ready
                              </span>
                              <h4 className="text-xs font-bold text-slate-800 mt-1">Logo Designed Successfully!</h4>
                              <p className="text-[10px] text-slate-500 max-w-sm leading-relaxed">
                                Ready to make this official? Applying this design will replace your storefront branding logo instantly and synchronize your profile headers!
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={handleApplyLogo}
                              className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-6 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer active:scale-95 animate-pulse"
                              id="apply-logo-btn"
                            >
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              Apply Logo to Storefront
                            </button>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center gap-2.5 py-16">
                            <div className="w-16 h-16 rounded-full bg-slate-100 border-2 border-slate-200 flex items-center justify-center text-slate-400">
                              <Sparkles className="w-7 h-7" />
                            </div>
                            <div className="space-y-1 max-w-xs">
                              <h4 className="text-xs font-bold text-slate-700">Logo Empty Space</h4>
                              <p className="text-[10px] text-slate-500 leading-relaxed">
                                Choose an artistic style from the left pane and generate a custom vector logo to give your shop an instantly elite corporate signature.
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: MONETIZATION SUBSCRIPTION PLAN */}
        {activeTab === 'billing' && (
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
                  <p className="text-[11px] text-slate-500 mt-1">Free standard mobile catalog mapping for micro businesses starting out.</p>
                  
                  <div className="my-4 text-2xl font-mono font-extrabold text-slate-950">
                    {shopConfig.currencySymbol}0 <span className="text-xs font-sans text-slate-400 font-normal">/ month forever</span>
                  </div>

                  <ul className="space-y-2 text-[11px] text-slate-600 border-t border-slate-50 pt-4">
                    <li className="flex items-center gap-2">✔ Mapping of up to 5 storefront products</li>
                    <li className="flex items-center gap-2">✔ Standard catalog design & templates</li>
                    <li className="flex items-center gap-2">✔ Direct outbound WhatsApp text</li>
                    <li className="text-slate-400">✖ Custom custom domain link name support</li>
                    <li className="text-slate-400">✖ AI automatic product descriptions</li>
                  </ul>
                </div>

                <div className="mt-6 bg-slate-100 p-2.5 text-center text-[10px] font-bold text-slate-500 rounded-xl">
                  {isSubscribed ? "Restricted / Downgraded" : "Active Free Account"}
                </div>
              </div>

              {/* Plan Card 2: Pro */}
              <div className={`bg-white border-2 p-6 rounded-2xl flex flex-col justify-between relative shadow-md transition-all ${
                isSubscribed ? 'border-emerald-500 shadow-emerald-500/5' : 'border-purple-200 shadow-purple-500/5 hover:-translate-y-0.5'
              }`}>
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
                  <p className="text-[11px] text-slate-500 mt-1">Unlock massive catalog sizes, automated marketing copy tools, and advanced metrics reports.</p>
                  
                  <div className="my-4 text-2xl font-mono font-extrabold text-slate-950 flex items-baseline gap-1">
                    {shopConfig.currencySymbol}7,500 
                    <span className="text-xs font-sans text-slate-450 font-normal">/ month</span>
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
                    onClick={() => setShowPaystackModal(true)}
                    className="mt-6 w-full text-center text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 font-bold text-xs py-2.5 rounded-xl cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-1.5 shadow-md shadow-purple-500/10"
                  >
                    🚀 Upgrade Now to Pro plan
                  </button>
                )}
              </div>

            </div>
          </div>
        )}

        {/* TAB 6: VIRAL LAUNCH & GROW CENTER */}
        {activeTab === 'viral_launch' && (
          <div className="space-y-8 animate-fadeIn" id="viral-launch-marketing-suite">
            {/* Top Intro Header */}
            <div className="p-6 bg-gradient-to-r from-emerald-900/10 via-teal-900/10 to-indigo-900/10 border border-emerald-500/15 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <span className="bg-emerald-100 text-emerald-850 font-extrabold text-[9px] font-mono py-1 px-2.5 rounded-full uppercase tracking-wider border border-emerald-250">
                  ⚡ Micro-SME Viral Engine
                </span>
                <h2 className="text-lg font-black text-slate-800 font-sans tracking-tight">
                  🚀 Wa.Store Viral Growth & Rocket Launcher
                </h2>
                <p className="text-xs text-slate-500 max-w-2xl">
                  Bypass expensive graphic designers. Generate beautiful physical tabletop cash-desk flyers, high-conversion launch copy templates, and stunning social media stories automatically linked to your WhatsApp store!
                </p>
              </div>
              <div className="flex items-center gap-2 font-mono text-[9px] text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100/50 shrink-0 select-none">
                <Sparkles className="w-4 h-4 text-emerald-600 animate-spin" />
                <span className="font-bold">Zero Friction Viral Loops</span>
              </div>
            </div>

            {/* Grid 1: WhatsApp Broadcast Copywriter, Tabletop Display Creator, Branded Link Shortener */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-8">
              
              {/* Box 1: Broadcast Copywriter */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5 uppercase tracking-wider">
                        <Megaphone className="w-4 h-4 text-emerald-600" />
                        Campaign Launch Copywriter
                      </h3>
                      <p className="text-[10px] text-slate-400 mt-0.5">High-conversion WhatsApp Status & DM templates</p>
                    </div>
                  </div>

                  {/* Template Selectors */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2">Campaign Theme</label>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          onClick={() => setViralCampaignType('launch')}
                          className={`px-3 py-2 rounded-xl text-center text-xs font-bold transition-all border cursor-pointer ${
                            viralCampaignType === 'launch'
                              ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                              : 'bg-white text-slate-600 border-slate-200 hover:text-slate-800 hover:bg-slate-100'
                          }`}
                        >
                          🎉 Grand Launch
                        </button>
                        <button
                          onClick={() => setViralCampaignType('freedeliv')}
                          className={`px-3 py-2 rounded-xl text-center text-xs font-bold transition-all border cursor-pointer ${
                            viralCampaignType === 'freedeliv'
                              ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                              : 'bg-white text-slate-600 border-slate-200 hover:text-slate-800 hover:bg-slate-100'
                          }`}
                        >
                          🚚 Free Delivery
                        </button>
                        <button
                          onClick={() => setViralCampaignType('coupon')}
                          className={`px-3 py-2 rounded-xl text-center text-xs font-bold transition-all border cursor-pointer ${
                            viralCampaignType === 'coupon'
                              ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                              : 'bg-white text-slate-600 border-slate-200 hover:text-slate-800 hover:bg-slate-100'
                          }`}
                        >
                          🎁 Coupon Special
                        </button>
                      </div>
                    </div>

                    {/* Campaign Parameters */}
                    <div className="grid grid-cols-2 gap-3 bg-white p-3.5 rounded-xl border border-slate-200/50">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-450 uppercase mb-1">Coupon Code</label>
                        <input
                          type="text"
                          value={viralDiscountCode}
                          onChange={(e) => setViralDiscountCode(e.target.value.toUpperCase().trim())}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-mono font-bold text-slate-800 focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-450 uppercase mb-1">Discount %</label>
                        <input
                          type="number"
                          value={viralDiscountPct}
                          onChange={(e) => setViralDiscountPct(e.target.value)}
                          min="1"
                          max="95"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-mono font-bold text-slate-800 focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>

                    {/* Dynamic Text Output */}
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-[10px] font-bold text-slate-450 uppercase">Formatted Announcement Copy</label>
                        <button
                          onClick={() => {
                            handleCopyClipboard(getCurrentCampaignText());
                            setCopiedCampaignText(true);
                            setTimeout(() => setCopiedCampaignText(false), 2000);
                          }}
                          className="text-[9.5px] text-emerald-600 font-extrabold hover:underline flex items-center gap-1 cursor-pointer uppercase"
                        >
                          <Copy className="w-3 h-3" />
                          <span>{copiedCampaignText ? 'Copied! ✓' : 'Copy Output'}</span>
                        </button>
                      </div>
                      <div className="relative">
                        <textarea
                          rows={11}
                          readOnly
                          value={getCurrentCampaignText()}
                          className="w-full bg-slate-900 text-slate-100 border border-slate-800 rounded-xl p-3.5 text-[11px] font-mono leading-relaxed resize-none focus:outline-none select-all"
                        />
                        <div className="absolute bottom-2.5 right-2 px-1.5 py-0.5 bg-slate-850 text-slate-400 text-[8.5px] font-bold uppercase rounded border border-slate-850">
                          Auto-formatted for WhatsApp Bold Stars
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-150/50 mt-4">
                  <button
                    onClick={handleLaunchWhatsAppCampaign}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 active:translate-y-[0.5px] text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-500/10 cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Broadcast Instantly to WhatsApp Contacts</span>
                  </button>
                  <p className="text-center text-[9px] text-slate-400 mt-2">
                    Tapping opens actual WhatsApp on your device pre-filled with this high-converting announcement copy.
                  </p>
                </div>
              </div>

              {/* Box 2: Tabletop QR Counter Flyer Stand */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5 uppercase tracking-wider">
                        <QrCode className="w-4 h-4 text-emerald-600" />
                        Counter checkout Poster & QR Designer
                      </h3>
                      <p className="text-[10px] text-slate-400 mt-0.5">Generate physical checkout signs to insert inside package boxes</p>
                    </div>
                  </div>

                  {/* Customizable Stand parameters */}
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3 bg-white p-3.5 rounded-xl border border-slate-200/50 text-xs">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-450 uppercase mb-1">Stand Frame Accent</label>
                        <div className="flex gap-1.5 mt-0.5">
                          {(['emerald', 'indigo', 'amber', 'rose'] as const).map((col) => (
                            <button
                              key={col}
                              onClick={() => setTabletopColor(col)}
                              className={`w-6 h-6 rounded-full border-2 cursor-pointer transition-all ${
                                tabletopColor === col ? 'border-slate-800 scale-110' : 'border-transparent opacity-80'
                              } ${
                                col === 'emerald' ? 'bg-emerald-500' :
                                col === 'indigo' ? 'bg-indigo-500' :
                                col === 'amber' ? 'bg-amber-500' : 'bg-rose-500'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-450 uppercase mb-1">Brand initials on QR</label>
                        <div className="flex items-center gap-2 mt-1">
                          <input
                            type="checkbox"
                            id="qrLogoCheck"
                            checked={tabletopQrInitials}
                            onChange={(e) => setTabletopQrInitials(e.target.checked)}
                            className="w-4 h-4 text-emerald-600 border-slate-300 rounded focus:ring-emerald-500 cursor-pointer"
                          />
                          <label htmlFor="qrLogoCheck" className="text-[10px] text-slate-600 font-bold uppercase select-none cursor-pointer">
                            Embed Badge ({shopConfig.name.substring(0, 2).toUpperCase()})
                          </label>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Table Slogan Title</label>
                      <input
                        type="text"
                        value={tabletopSlogan}
                        onChange={(e) => setTabletopSlogan(e.target.value)}
                        placeholder="e.g., Scan to Browse & Order instantly!"
                        className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-700 font-bold focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    {/* Table Stand Live Mock Preview */}
                    <div>
                      <span className="text-[10px] font-bold text-slate-450 uppercase block mb-1.5">Live Desktop Stand Preview</span>
                      <div className={`p-4 rounded-xl text-center relative border border-slate-250/30 overflow-hidden text-white flex flex-col justify-between h-[230px] transition-all duration-300 ${
                        tabletopColor === 'emerald' ? 'bg-emerald-950 border-emerald-500/20 shadow-emerald-500/5' :
                        tabletopColor === 'indigo' ? 'bg-indigo-950 border-indigo-500/20 shadow-indigo-500/5' :
                        tabletopColor === 'amber' ? 'bg-amber-950 border-amber-500/20 shadow-amber-500/5' :
                        'bg-rose-950 border-rose-500/20 shadow-rose-500/5'
                      }`}>
                        {/* Decorative dotted layout */}
                        <div className="absolute inset-2 border border-dashed border-white/10 rounded-lg pointer-events-none" />

                        <div className="relative z-10">
                          <span className={`text-[8.5px] tracking-wider uppercase font-extrabold px-1.5 py-0.5 rounded text-white ${
                            tabletopColor === 'emerald' ? 'bg-emerald-500' :
                            tabletopColor === 'indigo' ? 'bg-indigo-500' :
                            tabletopColor === 'amber' ? 'bg-amber-500' : 'bg-rose-500'
                          }`}>
                            We take orders on WhatsApp
                          </span>
                          <h4 className="text-sm font-black mt-1 leading-none tracking-tight">SCAN TO ORDER ONLINE</h4>
                          <p className="text-[8.5px] opacity-75 mt-0.5 truncate">{tabletopSlogan}</p>
                        </div>

                        {/* QR Code Center Vector simulation */}
                        <div className="w-[82px] h-[82px] bg-white rounded-lg p-1 mx-auto flex items-center justify-center relative shadow-md">
                          <img
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=https://${getActiveStoreLink()}`}
                            alt="Scan QR"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain"
                          />
                          {tabletopQrInitials && (
                            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white text-[8px] font-bold text-white w-5 h-5 flex items-center justify-center shadow-xs overflow-hidden ${
                              tabletopColor === 'emerald' ? 'bg-emerald-600' :
                              tabletopColor === 'indigo' ? 'bg-indigo-600' :
                              tabletopColor === 'amber' ? 'bg-amber-600' : 'bg-rose-600'
                            }`}>
                              {shopConfig.logoUrl ? (
                                <img src={shopConfig.logoUrl} alt="Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              ) : (
                                shopConfig.name.substring(0, 2).toUpperCase()
                              )}
                            </div>
                          )}
                        </div>

                        <div className="relative z-10 leading-none pb-1.5">
                          <p className="text-[12px] font-black tracking-wide truncate">🛍️ {shopConfig.name}</p>
                          <span className={`text-[9px] font-mono leading-none font-bold mt-1 inline-block ${
                            tabletopColor === 'emerald' ? 'text-emerald-400' :
                            tabletopColor === 'indigo' ? 'text-indigo-400' :
                            tabletopColor === 'amber' ? 'text-amber-400' : 'text-rose-400'
                          }`}>
                            {getActiveStoreLink()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-150/50 mt-4">
                  <button
                    onClick={handleDownloadTabletop}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-slate-900/10 cursor-pointer active:scale-95"
                  >
                    <Download className="w-4 h-4 text-emerald-500" />
                    <span>Download HQ Counter Stand (PNG)</span>
                  </button>
                  <p className="text-center text-[9px] text-slate-400 mt-2">
                    Generates 300-DPI high-definition resolution template ready to be printed in size A5 or A6 paper cards.
                  </p>
                </div>
              </div>

              {/* Box 3: Branded URL Shortener */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 flex flex-col justify-between md:col-span-2 xl:col-span-1">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5 uppercase tracking-wider">
                        <Link2 className="w-4 h-4 text-emerald-600" />
                        Branded URL Shortener
                      </h3>
                      <p className="text-[10px] text-slate-400 mt-0.5">Generate a clean, memorable link for social bios and WhatsApp status.</p>
                    </div>
                  </div>

                  <form onSubmit={handleGenerateShortUrl} className="space-y-4">
                    <div className="bg-white p-4 rounded-xl border border-slate-200/50 space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-450 uppercase mb-1.5">Domain Prefix</label>
                        <select 
                          value={shortDomain}
                          onChange={(e) => setShortDomain(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs font-bold text-slate-700 focus:outline-none focus:border-emerald-500 cursor-pointer"
                        >
                          <option value="wa.lnk">wa.lnk /</option>
                          <option value="buy.onl">buy.onl /</option>
                          <option value="shop.wa">shop.wa /</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-450 uppercase mb-1.5">Custom Slug / Brand Name</label>
                        <input
                          type="text"
                          value={shortSlug}
                          onChange={(e) => setShortSlug(e.target.value.trim())}
                          placeholder="e.g. mybrand"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs font-mono font-bold text-slate-800 focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>

                    <div className="bg-slate-900 rounded-xl p-4 border border-slate-800 text-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:8px_8px] opacity-20 pointer-events-none" />
                      <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider mb-2 relative z-10">Live Preview Output</p>
                      <div className="flex items-center justify-center gap-2 relative z-10">
                        <Globe className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-sm font-mono font-black text-white tracking-tight">
                          {shortUrl ? shortUrl : `${shortDomain}/${shortSlug || '...'}`}
                        </span>
                      </div>
                    </div>
                  </form>
                </div>

                <div className="pt-4 border-t border-slate-150/50 mt-4 space-y-2.5">
                  <button
                    onClick={handleGenerateShortUrl}
                    disabled={isGeneratingShortUrl}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-indigo-600/20 cursor-pointer"
                  >
                    {isGeneratingShortUrl ? (
                      <span className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 animate-spin" /> Optimizing Route...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Scissors className="w-4 h-4" /> Generate Short Link
                      </span>
                    )}
                  </button>
                  {shortUrl && (
                    <button
                      onClick={() => handleCopyClipboard(shortUrl)}
                      className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" /> Copy Active Short Link
                    </button>
                  )}
                </div>
              </div>

            </div>

            {/* Section 2: Full-Width Social Media Story Poster Creator Studio */}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5 uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                    Social Media Story Creator Studio
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Design a breathtaking 9:16 vertical poster for your Instagram Stories & WhatsApp updates</p>
                </div>
                <div className="bg-purple-100 text-purple-800 text-[8.5px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded border border-purple-200">
                  DESIGN AUTOMATOR
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                
                {/* Poster controls - 2 cols */}
                <div className="md:col-span-2 space-y-4">
                  <div className="bg-white p-4 rounded-xl border border-slate-150 space-y-3.5">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-450 uppercase mb-1.5">Style Presets</label>
                      <div className="flex flex-col gap-2">
                        <button
                          onClick={() => setPosterPreset('organic')}
                          className={`w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                            posterPreset === 'organic'
                              ? 'bg-emerald-50/50 border-emerald-500/35 text-emerald-850 font-bold'
                              : 'bg-white border-slate-200 text-slate-600 hover:text-slate-800'
                          }`}
                        >
                          🍃 Mint Slate (Clean & Organic)
                        </button>
                        <button
                          onClick={() => setPosterPreset('neon')}
                          className={`w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                            posterPreset === 'neon'
                              ? 'bg-purple-50-60 bg-pink-50/20 border-pink-500/35 text-pink-800 font-bold'
                              : 'bg-white border-slate-200 text-slate-600 hover:text-slate-800'
                          }`}
                        >
                          👾 Cyberpunk Velvet (Neon violet glow)
                        </button>
                        <button
                          onClick={() => setPosterPreset('gold')}
                          className={`w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                            posterPreset === 'gold'
                              ? 'bg-amber-50/40 border-amber-500/35 text-amber-850 font-bold'
                              : 'bg-white border-slate-200 text-slate-600 hover:text-slate-800'
                          }`}
                        >
                          👑 Imperial Charcoal (Luxury Luxury Warm)
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-450 uppercase mb-1">Headline Promotion Text</label>
                      <textarea
                        rows={3}
                        value={posterTitle}
                        onChange={(e) => setPosterTitle(e.target.value)}
                        placeholder="e.g., We are accepting orders directly on WhatsApp!"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-700 font-bold focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="bg-emerald-900/[0.01] border border-emerald-500/10 p-4 rounded-xl space-y-2.5">
                    <h4 className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wide">Why this drives virality:</h4>
                    <ul className="text-[10.5px] text-slate-600 space-y-1.5 list-disc pl-4 font-sans leading-relaxed">
                      <li><strong>Instant Authority</strong>: Professional templates show you are an established, tech-forward vendor.</li>
                      <li><strong>Clarity Beats Chaos</strong>: Showing an intuitive chat bubble mockup visually educates low-tech clients on how simple DMs are.</li>
                      <li><strong>Direct Referral Path</strong>: Includes shortlink which can be hyperlinked in Instagram Bio or Status captions.</li>
                    </ul>
                  </div>

                  <button
                    onClick={handleDownloadStoryPoster}
                    className="w-full text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 font-bold text-xs py-3 rounded-xl cursor-pointer transition-all active:scale-98 flex items-center justify-center gap-1.5 shadow-md shadow-purple-500/10"
                  >
                    <Download className="w-4 h-4 text-pink-400" />
                    <span>Download Instagram Story Poster (PNG)</span>
                  </button>
                </div>

                {/* Poster Live Visualizer Mock - 3 cols */}
                <div className="md:col-span-3 flex justify-center">
                  <div className={`w-full max-w-[340px] px-6 py-8 rounded-3xl border text-white relative shadow-2xl overflow-hidden flex flex-col justify-between h-[520px] transition-all duration-300 ${
                    posterPreset === 'organic' ? 'bg-gradient-to-b from-[#0F172A] via-[#1E293B] to-[#020617] border-emerald-500/20' :
                    posterPreset === 'neon' ? 'bg-gradient-to-b from-[#090514] via-[#180B35] to-[#050209] border-fuchsia-500/20' :
                    'bg-gradient-to-b from-[#1C1917] via-[#292524] to-[#0C0A09] border-amber-500/20'
                  }`}>
                    {/* Floating blurry neon circles */}
                    <div className={`absolute top-1/4 -left-10 w-32 h-32 rounded-full blur-[40px] opacity-25 ${
                      posterPreset === 'organic' ? 'bg-[#10B981]' :
                      posterPreset === 'neon' ? 'bg-[#D946EF]' : 'bg-[#F59E0B]'
                    }`} />
                    <div className={`absolute bottom-1/4 -right-10 w-32 h-32 rounded-full blur-[40px] opacity-20 ${
                      posterPreset === 'organic' ? 'bg-[#10B981]' :
                      posterPreset === 'neon' ? 'bg-[#D946EF]' : 'bg-[#F59E0B]'
                    }`} />

                    {/* Clean double borders */}
                    <div className="absolute inset-2 border border-white/[0.06] rounded-2xl pointer-events-none" />
                    <div className="absolute inset-3 border border-dashed border-white/[0.04] rounded-2xl pointer-events-none" />

                    {/* Story Header */}
                    <div className="text-center relative z-10 space-y-1 mt-1">
                      <span className={`text-[8px] font-mono font-extrabold tracking-widest px-2.5 py-0.5 rounded uppercase ${
                        posterPreset === 'organic' ? 'bg-emerald-500/20 text-emerald-400' :
                        posterPreset === 'neon' ? 'bg-fuchsia-100 text-fuchsia-800' : 'bg-amber-150 text-amber-950 font-bold'
                      }`}>
                        SHOPPING ON WHATSAPP
                      </span>
                      <h4 className="text-[13.5px] font-black tracking-tight leading-tight uppercase line-clamp-2 px-1 text-slate-100">
                        {posterTitle}
                      </h4>
                    </div>

                    {/* Smartphone container */}
                    <div className="border border-white/10 bg-slate-900 rounded-2xl p-1.5 w-[85%] mx-auto relative z-10 flex flex-col justify-between h-[255px] shadow-lg">
                      {/* Screen area mock */}
                      <div className="bg-[#E5DDD5] rounded-xl flex-1 flex flex-col justify-between p-2 text-slate-800 overflow-hidden relative">
                        {/* WhatsApp top bar */}
                        <div className="bg-[#075E54] text-white p-1 rounded-t-lg text-[8px] font-bold flex justify-between items-center">
                          <span>🛍️ {shopConfig.name}</span>
                          <span className="text-[7px] opacity-85">Catalog Mapped</span>
                        </div>

                        {/* Text bubble loops */}
                        <div className="space-y-1 py-1 flex-1 flex flex-col justify-end">
                          <div className="bg-white p-1 px-1.5 rounded-lg text-[6.5px] max-w-[85%] self-start shadow-xs">
                            <span className="font-semibold block font-sans">Customer</span>
                            "How do I browse your items?"
                          </div>
                          <div className="bg-[#E2F9CD] p-1 px-1.5 rounded-lg text-[6.5px] max-w-[85%] self-end shadow-xs text-right">
                            <span className="font-semibold block font-sans">Store Owner</span>
                            "Our catalog link is online! View and check out instantly: "
                          </div>
                        </div>

                        {/* WhatsApp mock Link thumbnail card */}
                        <div className="bg-white p-1 rounded-md border border-slate-200 relative text-left">
                          <p className="text-[7px] text-emerald-600 font-bold truncate">{getActiveStoreLink()}</p>
                          <p className="text-[7.5px] font-black text-slate-800 leading-none truncate mt-0.5">{shopConfig.name}</p>
                          <p className="text-[5.5px] text-slate-400 leading-tight line-clamp-1">Fast checkout catalog. Direct WhatsApp delivery orders!</p>
                        </div>
                      </div>
                    </div>

                    {/* Story bottom call to action */}
                    <div className="text-center relative z-10 space-y-1 leading-none pb-1 font-sans">
                      <p className={`text-[12px] font-black font-mono tracking-tight ${
                        posterPreset === 'organic' ? 'text-emerald-400' :
                        posterPreset === 'neon' ? 'text-fuchsia-400' : 'text-amber-400'
                      }`}>
                        {getActiveStoreLink()}
                      </p>
                      <p className="text-[8.5px] font-extrabold tracking-wide uppercase text-slate-200">
                        TAP LINK IN BIO TO SHOP INSTANTLY!
                      </p>
                    </div>

                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* Persistent WhatsApp Disclaimer Footer */}
        <div className="border-t border-slate-100 mt-12 pt-5 pb-2 text-center text-[9px] text-slate-400 font-sans max-w-2xl mx-auto space-y-1 select-none">
          <p className="font-semibold text-slate-500 uppercase tracking-wider text-[8px]">Legal Disclaimer</p>
          <p className="leading-relaxed">
            Wa.Store Builder is an independent tooling platform developed for catalog optimization. This application is in any way affiliated with, authorized, sponsored, endorsed, or officially connected with WhatsApp LLC, Meta Platforms, Inc., or any of their affiliates or subsidiaries. WhatsApp and WhatsApp Business are trademarks of WhatsApp LLC.
          </p>
        </div>

      </div>

      {/* MOCK PAYSTACK INTEGRATION MODAL MODAL */}
      {showPaystackModal && (
        <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center z-50 p-6 animate-fadeIn">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl border border-slate-100 flex flex-col justify-between">
            {/* Paystack Header style */}
            <div className="bg-teal-900 text-white p-5 flex justify-between items-center relative overflow-hidden">
              <div className="absolute top-2 right-2 bg-white/10 text-[9px] font-mono px-2 py-0.5 rounded uppercase font-semibold">TESTING</div>
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider block text-teal-300">PAYSTACK GATEWAY</span>
                <h3 className="text-sm font-extrabold text-slate-150">Complete Pro Upgrade Checkout</h3>
              </div>
              <button 
                onClick={() => setShowPaystackModal(false)}
                className="text-white/60 hover:text-white p-1 hover:bg-white/10 rounded-full"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handlePaystackSimulation} className="p-5 space-y-4">
              <div className="bg-teal-50 border border-teal-100 p-3 rounded-lg flex justify-between items-center text-xs">
                <span className="text-teal-900 font-bold">Total Amount Due</span>
                <span className="font-mono text-teal-900 font-extrabold">{shopConfig.currencySymbol}7,500.00</span>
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
                <span>🔒 Pay {shopConfig.currencySymbol}7,500.00</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* SIMULATED WHATSAPP SHARING FLOW MODAL */}
      {showShareModal && (
        <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center z-50 p-4 sm:p-6 animate-fadeIn" id="whatsapp-share-simulation-modal">
          <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col justify-between max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="bg-emerald-600 text-white p-5 flex justify-between items-center relative overflow-hidden shrink-0">
              <div className="absolute top-2 right-2 bg-white/10 text-[9px] font-mono px-2 py-0.5 rounded uppercase font-semibold">FLOW TESTER</div>
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider block text-emerald-200">SANDBOX SIMULATION</span>
                <h3 className="text-sm font-extrabold text-white flex items-center gap-1.5">
                  <Share2 className="w-4 h-4" />
                  Test Storefront Sharing Flow
                </h3>
              </div>
              <button 
                onClick={() => { setShowShareModal(false); handleResetSimulation(); }}
                className="text-white/80 hover:text-white p-1 hover:bg-white/10 rounded-full cursor-pointer font-sans transition-all text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {/* Modal Body Container */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
              
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/50 space-y-3">
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Use this screen to test and optimize how your <span className="font-bold text-slate-800">Wa.Store URL</span> looks when shared across WhatsApp chats, business groups, or visual status updates.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase font-sans tracking-wide mb-1">Target Contact Name / Destination</label>
                    <input 
                      type="text" 
                      value={shareContactName}
                      onChange={(e) => setShareContactName(e.target.value)}
                      placeholder="e.g. Joy's Status, Ghana Vendors Group"
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase font-sans tracking-wide mb-1 flex justify-between">
                      <span>Message Template Preview</span>
                      <button 
                        onClick={() => handleCopyClipboard(shareCustomMsg)}
                        className="text-[9px] text-emerald-600 font-bold hover:underline cursor-pointer flex items-center gap-0.5 uppercase"
                      >
                        <Copy className="w-2.5 h-2.5" />
                        Copy text
                      </button>
                    </label>
                    <textarea 
                      rows={3}
                      value={shareCustomMsg}
                      onChange={(e) => setShareCustomMsg(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-[11px] font-sans text-slate-700 focus:outline-none focus:border-emerald-500 resize-none font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Grid: Live Chat Bubble vs simulation results */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                
                {/* Visualizer Chat Bubble */}
                <div className="border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
                  <div className="bg-emerald-800 text-white px-4 py-2 flex items-center justify-between text-[11px] font-semibold">
                    <span className="flex items-center gap-1.5 font-sans">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Live WhatsApp Simulator
                    </span>
                    <span className="text-[10px] font-mono text-emerald-250 opacity-90">{shareContactName}</span>
                  </div>
                  
                  {/* WhatsApp background wallpaper */}
                  <div className="bg-[#ede6de] p-4 flex-1 flex flex-col justify-end space-y-4 min-h-[220px] relative">
                    <div className="absolute inset-0 bg-repeat opacity-[0.06]" style={{ backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/1/19/WhatsApp_logo-color-vertical.svg')", backgroundSize: '120px' }} />
                    
                    {/* Received Indicator header */}
                    <div className="bg-white/80 self-center text-slate-600 px-3 py-1 rounded-md text-[9px] font-bold uppercase tracking-wider relative z-10 shadow-xs">
                      Today
                    </div>

                    {/* Chat Bubble Container */}
                    <div className="bg-[#DCF8C6] border-b border-r border-[#C7EDB2] max-w-[92%] self-end rounded-t-xl rounded-l-xl p-2.5 text-xs text-slate-800 relative z-10 shadow-md space-y-2">
                      <p className="whitespace-pre-wrap font-sans text-[11px] leading-relaxed select-text">
                        {shareCustomMsg}
                      </p>
                      
                      {/* Interactive Rich Meta Link Card */}
                      <a 
                        href={`#`}
                        onClick={(e) => { e.preventDefault(); alert("Beautiful! Customers tapping here inside WhatsApp are instantly routed to your standalone mobile order storefront without installing any app!"); }}
                        className="block bg-slate-50/90 rounded-lg border border-slate-250/55 p-2 overflow-hidden hover:bg-slate-100/90 transition-all text-left"
                      >
                        <div className="text-[11px] font-bold text-slate-800 font-sans truncate">
                          🛍️ {shopConfig.name} on Wa.Store
                        </div>
                        <p className="text-[9px] text-slate-500 font-medium line-clamp-2 mt-0.5 leading-snug">
                          No more endless back-and-forth chat pricing. View products, select delivery options, and complete single-tap order checkout in seconds!
                        </p>
                        <span className="text-[9px] text-emerald-600 font-mono font-bold mt-1 block">
                          {getActiveStoreLink()}
                        </span>
                      </a>

                      {/* Time Tick Info */}
                      <div className="flex items-center justify-end gap-1 text-[9px] text-emerald-700/80 font-mono select-none mt-1 leading-none">
                        <span>12:44 PM</span>
                        <CheckCircle2 className="w-3 h-3 text-sky-600 fill-sky-600 shrink-0" />
                      </div>
                    </div>

                  </div>
                </div>

                {/* Simulation control panel */}
                <div className="bg-slate-50 border border-slate-150 rounded-2xl p-5 flex flex-col justify-between space-y-4">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 font-sans">Handshake Test Diagnostics</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">Test real API routing and verify offline store endpoints.</p>

                    {simulatedStatus === 'idle' && (
                      <div className="mt-4 bg-white border border-slate-200 p-4 rounded-xl text-center space-y-3 py-6">
                        <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                          <Share2 className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-700">Ready to simulate click-to-chat metadata</p>
                          <p className="text-[10px] text-slate-400 mt-1">Simulate sending dynamic payload through WhatsApp servers</p>
                        </div>
                      </div>
                    )}

                    {simulatedStatus === 'linking' && (
                      <div className="mt-4 bg-[#FFFBF0] border border-[#FFEFC2] p-4 rounded-xl text-center space-y-3 py-6 animate-pulse">
                        <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto text-xs font-bold font-mono">
                          1
                        </div>
                        <div>
                          <p className="text-xs font-bold text-amber-800">Resolving Sandbox URL Handshake...</p>
                          <p className="text-[10px] text-amber-600/90 mt-1">Simulating wa.store domain resolution for metadata crawling</p>
                        </div>
                        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-amber-500 h-1.5 rounded-full animate-loadingBar" style={{ width: '40%' }}></div>
                        </div>
                      </div>
                    )}

                    {simulatedStatus === 'sending' && (
                      <div className="mt-4 bg-[#EEF2FF] border border-[#CBD5E1] p-4 rounded-xl text-center space-y-3 py-6">
                        <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto text-xs font-bold font-mono">
                          2
                        </div>
                        <div>
                          <p className="text-xs font-bold text-blue-800">Transmitting storefront payload...</p>
                          <p className="text-[10px] text-blue-600/90 mt-1">Encoding click-to-chat string with dynamic product list metrics</p>
                        </div>
                        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                        </div>
                      </div>
                    )}

                    {simulatedStatus === 'completed' && (
                      <div className="mt-4 bg-emerald-50 border border-emerald-100 p-4 rounded-xl text-center space-y-3 py-6 animate-fadeIn">
                        <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                          <Check className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-emerald-800">Handshake Complete!</p>
                          <p className="text-[10px] text-emerald-600 mt-1">WhatsApp crawler loaded rich links. Tested wa.store response code: 200 OK.</p>
                        </div>
                        <button 
                          onClick={handleResetSimulation}
                          className="mx-auto text-[9px] font-mono text-emerald-800 font-bold bg-white border border-emerald-250 px-2 py-1 rounded hover:bg-emerald-50 cursor-pointer"
                        >
                          Reset Test
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 shrink-0">
                    <button
                      onClick={handleRunSimulatedSend}
                      disabled={isSimulatingSend}
                      className={`w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                        isSimulatingSend 
                          ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                          : 'bg-slate-800 hover:bg-slate-900 text-white'
                      }`}
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isSimulatingSend ? 'animate-spin' : ''}`} />
                      <span>{isSimulatingSend ? "Transmitting..." : "Simulate Send Test"}</span>
                    </button>

                    <button
                      onClick={handleLaunchRealWhatsApp}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer active:translate-y-[1px] transition-all"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Launch Real WhatsApp Chat</span>
                    </button>
                  </div>

                </div>

              </div>

            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 border-t border-slate-100 p-4 shrink-0 flex justify-end gap-2 text-[10px] text-slate-400 font-sans italic">
              * Simulated click-to-chat links automatically bypass real costs. Sharing is 100% cloud secure.
            </div>

          </div>
        </div>
      )}

      {/* 🧭 PREMIUM GUIDED WALKTHROUGH OVERLAY TOUR */}
      {showTour && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white border-2 border-slate-900 rounded-3xl max-w-md w-full shadow-2xl relative overflow-hidden flex flex-col justify-between p-6">
            
            {/* Top decorative design line */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-500 via-indigo-500 to-purple-500" />
            
            {/* Step status and header section */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] uppercase font-mono tracking-wider font-extrabold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-150">
                  ⚡ Guide Tour | Step {tourStep + 1} of {TOUR_STEPS.length}
                </span>
                <span className="text-[10px] uppercase font-mono tracking-widest font-black text-emerald-500 block">
                  {TOUR_STEPS[tourStep].badge}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm md:text-base font-black text-slate-900 tracking-tight leading-snug">
                  {TOUR_STEPS[tourStep].title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-sans">
                  {TOUR_STEPS[tourStep].description}
                </p>
              </div>

              {/* Explanatory Live Visual Aid Box */}
              <div className="bg-slate-50 border border-slate-150 p-3 rounded-xl space-y-1.5">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  Live Navigation Insight
                </p>
                <p className="text-[10.5px] text-slate-600 leading-snug font-sans">
                  Behind this guide, the dashboard has automatically transitioned to the <span className="font-bold underline text-slate-800 font-sans">"{TOUR_STEPS[tourStep].badge}"</span> system tab so you can visualize the workspace in action.
                </p>
              </div>
            </div>

            {/* Stepper control footer bars */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              
              <button
                onClick={() => {
                  setShowTour(false);
                  alert("💡 You can restart this Guided Onboarding Tour at any time by clicking the '💡 Tour' button in the header.");
                }}
                className="text-slate-400 hover:text-slate-650 font-bold text-[11px] uppercase tracking-wider cursor-pointer"
              >
                Skip Tour
              </button>

              <div className="flex items-center gap-2">
                {tourStep > 0 && (
                  <button
                    onClick={handlePrevTourStep}
                    className="flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-3 py-1.5 rounded-xl text-[11px] uppercase tracking-wider cursor-pointer transition-all border border-slate-200/50"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                )}

                <button
                  onClick={handleNextTourStep}
                  className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-1.5 rounded-xl text-[11px] uppercase tracking-wider cursor-pointer transition-all shadow-xs"
                >
                  <span>{tourStep === TOUR_STEPS.length - 1 ? "Finish" : "Next"}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
