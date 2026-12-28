import React, { useState } from 'react';
import OnboardingFlow from './components/OnboardingFlow';
import StorefrontEmulator from './components/StorefrontEmulator';
import VendorDashboard from './components/VendorDashboard';
import SaaSStrategyPortal from './components/SaaSStrategyPortal';
import Helmet from './components/Helmet';
import { BillingCycle, ShopConfig, Product, Order } from './types';
import { formatProductLimit, getPlanPrice, PRICING_PLANS } from './data/pricingPlans';
import { 
  ShoppingBag, Phone, Coins, Sparkles, MoveRight, CheckCircle2, 
  ChevronRight, Laptop, MessageSquare, Store, BookOpen, AlertCircle, ArrowRight,
  Check, X, Globe
} from 'lucide-react';

const TEAM_TESTIMONIALS = [
  { quote: "Answering 'how much' or 'size available' used to take half of my day. Now I just copy my wa.store link onto my WhatsApp status. Buyers compile their carts, send me the ordered list, and pay instantly!", author: "Kemi Adeleke", role: "Thrift & Vintage clothing Seller, Lagos", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80" },
  { quote: "Our wig orders jumped 30%. The customers love selecting items directly from an elegant mobile-native storefront layout, rather than scrolling through tedious chat logs.", author: "Naa Borley", role: "Premium Wigs Boutique, Accra", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&h=100&q=80" }
];

export default function App() {
  const [screen, setScreen] = useState<'landing' | 'onboarding' | 'workspace'>('landing');
  
  // App state
  const [shopConfig, setShopConfig] = useState<ShopConfig>({
    name: "Melanin Glow",
    niche: "skincare",
    phone: "+2348083921124",
    currency: "NGN",
    currencySymbol: "₦",
    slogan: "Melanin-friendly premium organic skincare blends.",
    themeColor: "#075E54"
  });

  const [products, setProducts] = useState<Product[]>([
    {
      id: 'prod-1',
      title: 'Organics Hydrating Glow Serum',
      price: 12500,
      category: 'Best Sellers',
      imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80',
      description: 'Provides absolute melanin skin hydration using pure vitamin C extracts.',
      inStock: true,
      stockRemaining: 1
    },
    {
      id: 'prod-2',
      title: 'Deep Pore Charcoal Clay Cleanser',
      price: 8500,
      category: 'New Launch',
      imageUrl: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=600&q=80',
      description: 'Deep organic clay extraction to unblock skin fatigue.',
      inStock: true,
      stockRemaining: 8
    },
    {
      id: 'prod-3',
      title: 'Broad Spectrum Melan-SPF 50+',
      price: 15000,
      category: 'Best Sellers',
      imageUrl: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80',
      description: 'Zero white-cast daily protection. Optimized for melanin skin tones.',
      inStock: true,
      stockRemaining: 3
    }
  ]);

  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ord-8x2d1',
      customerName: 'Aisha Bello',
      customerPhone: '+2348123894411',
      customerAddress: 'Plot 18, Admiralty Way, Lekki Phase 1, Lagos',
      deliveryType: 'delivery',
      paymentMethod: 'whatsapp_confirm',
      items: [
        { productId: 'prod-1', title: 'Organics Hydrating Glow Serum', price: 12500, quantity: 2 },
        { productId: 'prod-3', title: 'Broad Spectrum Melan-SPF 50+', price: 15000, quantity: 1 }
      ],
      totalPrice: 42500, // including 2500 default shipping
      status: 'pending',
      timestamp: '11:42 AM, Today',
      dateString: new Date().toISOString().split('T')[0],
      whatsappMessageContent: ''
    }
  ]);

  // Handle completed onboarding
  const handleOnboardingComplete = (newConfig: ShopConfig, firstProduct: Product) => {
    setShopConfig(newConfig);
    // Replace products lists with onboarded niche presets
    setProducts([
      firstProduct,
      {
        id: 'prod-sample-2',
        title: 'Original Premium Niche Supplement',
        price: Math.round(firstProduct.price * 1.4),
        category: 'New Launch',
        imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
        description: 'Elite quality handpicked item from our specialized catalog collection.',
        inStock: true,
        stockRemaining: 15
      }
    ]);
    
    // Create first simulated tutorial order
    setOrders([
      {
        id: 'ord-tutorial',
        customerName: 'Abiodun Silva (Simulated customer)',
        customerPhone: '+2348000111222',
        customerAddress: 'Lagos Island, Lagos State',
        deliveryType: 'delivery',
        paymentMethod: 'whatsapp_confirm',
        items: [
          { productId: 'prod-first-onboard', title: firstProduct.title, price: firstProduct.price, quantity: 1 }
        ],
        totalPrice: firstProduct.price + (newConfig.currency === 'NGN' ? 2500 : 15),
        status: 'pending',
        timestamp: 'Just now',
        dateString: new Date().toISOString().split('T')[0],
        whatsappMessageContent: 'Simulated Order'
      }
    ]);

    setScreen('workspace');
  };

  const handleOrderProcessed = (newOrder: Order) => {
    setOrders(prev => [newOrder, ...prev]);
  };

  // Switch between workspace presentation blocks (dashboard vs strategic deck)
  const [workspacePanel, setWorkspacePanel] = useState<'admin' | 'pitch'>('admin');
  const [mobileWorkspaceView, setMobileWorkspaceView] = useState<'admin' | 'pitch' | 'preview'>('admin');
  const [landingBillingCycle, setLandingBillingCycle] = useState<BillingCycle>('monthly');
  const [appTheme, setAppTheme] = useState<'dark' | 'light'>('dark');
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  // Dynamic SEO metadata based on user context
  let pageTitle = "Vendorkit | WhatsApp Storefront & Catalog SaaS Creator";
  let pageDescription = "Instantly build beautiful, mobile-friendly catalog web storefronts synced directly to your WhatsApp. Fast checkout, zero order logs chaos, and optimized search discoverability.";
  let pageKeywords = "whatsapp e-commerce, vendorkit, storefront, digital catalog, mobile retail, whatsapp seller, lagos commerce, accra boutiques";

  if (screen === 'onboarding') {
    pageTitle = "Onboarding | Set Up Your Vendorkit Brand";
    pageDescription = "Create your digital WhatsApp menu selection configurations, delivery pricing, currency formats, and start receiving clean checkout lists inside 2 seconds.";
  } else if (screen === 'workspace') {
    pageTitle = `${shopConfig.name} | Live Vendorkit Catalog`;
    pageDescription = `${shopConfig.slogan || "Premium products available for immediate direct ordering via WhatsApp."} Delivery and self-checkout optimized for ${shopConfig.phone}.`;
    pageKeywords = `${shopConfig.name}, whatsapp store, ${shopConfig.niche}, custom catalog, fast checkout, ${shopConfig.currency}`;
  }

  return (
    <div className={`min-h-screen font-sans antialiased overflow-x-hidden ${appTheme === 'dark' ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'}`} id="applet-core-layout">
      <Helmet title={pageTitle} description={pageDescription} keywords={pageKeywords} />
      
      {/* 1. SAAS MARKETING LANDING PAGE */}
      {screen === 'landing' && (
        <div className="relative animate-fadeIn">
          {/* Subtle grid backdrop */}
          <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />
          
          {/* Landing Header */}
          <header className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 flex justify-between items-center border-b border-slate-800 relative z-10 gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <span className="p-1.5 sm:p-2 bg-emerald-600 rounded-xl text-white font-extrabold flex items-center justify-center font-mono text-xs sm:text-sm shadow-md shrink-0">
                VK
              </span>
              <span className="font-extrabold font-sans text-white text-sm sm:text-base tracking-tight truncate">
                Vendor<span className="text-emerald-400 font-normal">kit</span>
              </span>
            </div>
            <div className="hidden md:flex items-center gap-6 text-xs text-slate-300 font-semibold">
              <a href="#how-it-works" className="hover:text-white transition-all">How It Works</a>
              <a href="#testimonials" className="hover:text-white transition-all">Testimonials</a>
              <a href="#pricing" className="hover:text-white transition-all">Subscription</a>
            </div>
            <button
              onClick={() => setScreen('onboarding')}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] sm:text-xs py-2 px-3 sm:px-4 rounded-xl flex items-center gap-1 cursor-pointer transition-all shadow-md shadow-emerald-500/10 shrink-0 whitespace-nowrap"
            >
              Get Started Free
              <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </header>

          {/* Mobile quick section links */}
          <nav className="flex md:hidden items-center justify-center gap-4 px-4 py-2.5 border-b border-slate-800/70 bg-slate-950/60 text-[11px] text-slate-300 font-semibold relative z-10 overflow-x-auto scrollbar-none">
            <a href="#how-it-works" className="hover:text-white whitespace-nowrap">How It Works</a>
            <span className="text-slate-700">•</span>
            <a href="#testimonials" className="hover:text-white whitespace-nowrap">Testimonials</a>
            <span className="text-slate-700">•</span>
            <a href="#pricing" className="hover:text-white whitespace-nowrap">Subscription</a>
          </nav>

          {/* Hero Banner Grid section */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-14 sm:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10" id="hero-banner">
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 text-[9.5px] sm:text-[10px] font-mono font-bold px-3 py-1.5 rounded-full border border-emerald-500/20 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>The Shopify & Linktree Simplicity for WhatsApp Business</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-sans text-white tracking-tight leading-[1.1] max-w-2xl">
                Convert Your WhatsApp Status to a <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Fast Online Storefront</span>
              </h1>
              <p className="text-sm md:text-base text-slate-300 max-w-xl leading-relaxed">
                Empower your African small business or online boutique. Customers browse products, add to cart, and checkout directly into organized WhatsApp messages. No developer needed. Takes under 3 minutes.
              </p>

              {/* Action and social elements */}
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 pt-2">
                <button
                  onClick={() => setScreen('onboarding')}
                  className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-3.5 px-6 sm:px-8 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/10 cursor-pointer text-sm"
                >
                  Create Your Store In 2 Mins
                  <MoveRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setShopConfig({
                      name: "Gidi Thrifting Hub",
                      slug: "gidi-thrifting-hub",
                      niche: "thrift",
                      phone: "+2348083921124",
                      currency: "NGN",
                      currencySymbol: "₦",
                      slogan: "Handpicked premium vintage aesthetics.",
                      themeColor: "#D97706"
                    });
                    setScreen('workspace');
                  }}
                  className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 font-semibold border border-slate-700 text-slate-200 py-3.5 px-6 rounded-xl text-xs transition-all cursor-pointer text-center"
                >
                  🚀 See Live Sandbox Demo
                </button>
              </div>

              {/* Dynamic stats elements */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-6 sm:pt-8 border-t border-slate-800 max-w-md">
                <div>
                  <span className="text-base sm:text-xl font-mono font-extrabold text-white block">1.2s</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5 font-semibold leading-snug">Storefront load speed</span>
                </div>
                <div>
                  <span className="text-base sm:text-xl font-mono font-extrabold text-white block">18%+</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5 font-semibold leading-snug">Avg DM checkout lift</span>
                </div>
                <div>
                  <span className="text-base sm:text-xl font-mono font-extrabold text-white block">3,200+</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5 font-semibold leading-snug">African SME vendors</span>
                </div>
              </div>
            </div>

            {/* Side interactive visual dashboard widget */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-x-0 -top-12 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 shadow-2xl relative">
                {/* Header mock */}
                <div className="flex justify-between items-center pb-3 border-b border-slate-800 mb-4 text-xs font-mono">
                  <span className="text-slate-400 text-[10px]">🔴 CONSUMER ORDERING SIMULATOR</span>
                  <span className="text-emerald-400 font-bold">LIVE PREVIEW</span>
                </div>
                {/* Simple demo storefront view */}
                <div className="space-y-3.5">
                  <div className="flex gap-3 bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <div className="w-12 h-12 rounded bg-slate-800 overflow-hidden shrink-0">
                      <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=100&h=100&q=80" alt="Cleansing Serum" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start font-sans">
                        <h4 className="font-bold text-xs truncate">Organic Glow Cleanser</h4>
                        <span className="font-mono text-xs font-bold text-white">₦12,500</span>
                      </div>
                      <span className="text-[10px] text-emerald-400 font-mono mt-0.5 block flex items-center gap-1">✔ Size 100ml • In Stock</span>
                    </div>
                  </div>

                  <div className="bg-emerald-950/20 border border-emerald-500/20 p-4 rounded-xl space-y-2 font-mono text-[9.5px] leading-relaxed">
                    <div className="text-emerald-400 font-bold border-b border-emerald-950 pb-1.5 flex justify-between">
                      <span>📤 COMPILED WHATSAPP ORDER</span>
                      <span>Ready-to-Send</span>
                    </div>
                    <p className="text-slate-300">
                      🛍️ *NEW CART ORDER [Melanin Glow]*<br />
                      👤 *Customer:* Abiodun Williams<br />
                      🛒 *Items:* 1. Hydrating Glow Serum (x2) - ₦25,000<br />
                      💰 *Total value:* ₦27,500 (with shipping)
                    </p>
                  </div>

                  <button 
                    onClick={() => setScreen('onboarding')}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs py-2.5 rounded-lg flex items-center justify-center gap-1 cursor-pointer transition-all"
                  >
                    🚀 Try the Setup Wizard
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* 2. THE PROBLEMS SECTION */}
          <section className="bg-slate-950 py-14 sm:py-20 px-4 sm:px-6 border-t border-slate-800" id="how-it-works">
            <div className="max-w-7xl mx-auto space-y-12">
              <div className="text-center space-y-3 max-w-xl mx-auto">
                <span className="text-xs uppercase font-mono tracking-widest text-emerald-400 font-bold">The Core SME Pain Point</span>
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white font-sans">
                  "How Much?", "Is it Available?", "Send Location"
                </h2>
                <p className="text-xs text-slate-400">
                  Stop answering repetitive questions. Let a beautifully aligned responsive dynamic website link assemble orders and check out right on your chat window.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div className="p-6 bg-slate-900 rounded-2xl border border-red-500/10">
                  <span className="text-red-400 uppercase font-mono text-[10px] font-bold tracking-widest block mb-1">❌ THE MANUAL ROUTE</span>
                  <h4 className="text-sm font-bold text-white mb-2">Tedious Manual Chats</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Sellers manually browse photo libraries, copy/paste price sheets, manually sum subtotals, and request addresses. High cart abandonment rates due to slow response delays.
                  </p>
                </div>

                <div className="p-6 bg-slate-900 rounded-2xl border border-emerald-500/10">
                  <span className="text-emerald-400 uppercase font-mono text-[10px] font-bold tracking-widest block mb-1">✔ THE VENDORKIT WAY</span>
                  <h4 className="text-sm font-bold text-white mb-2">Automated Ordering Conversions</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Sellers post their <code>wa.store/shop-name</code> link in status. Customers self-checkout, specify delivery metadata, packaging is compiled, and a single organized text message lands in your chat.
                  </p>
                </div>
              </div>

              {/* Why Vendorkit Beats Free Alternatives */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto pt-4">
                <div className="p-5 bg-slate-900/80 rounded-2xl border border-slate-800 space-y-2">
                  <span className="inline-flex items-center text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                    🛡️ ANTI-FAKE-ALERT SHIELD
                  </span>
                  <h4 className="text-sm font-bold text-white">Kill Fake Transfer Screenshots</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Instant verified checkout badges (<code className="text-emerald-300">✅ VERIFIED PAID</code>) vs. flagged unverified transfers so you never dispatch to scammers.
                  </p>
                </div>

                <div className="p-5 bg-slate-900/80 rounded-2xl border border-slate-800 space-y-2">
                  <span className="inline-flex items-center text-[10px] font-mono font-bold text-sky-400 bg-sky-500/10 px-2.5 py-0.5 rounded-full border border-sky-500/20">
                    📸 15-SEC SNAP-TO-CATALOG
                  </span>
                  <h4 className="text-sm font-bold text-white">Photos to Storefront in 1 Tap</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Skip manual typing—drop phone gallery photos and let AI auto-fill product titles, categories, and descriptions in seconds.
                  </p>
                </div>

                <div className="p-5 bg-slate-900/80 rounded-2xl border border-slate-800 space-y-2">
                  <span className="inline-flex items-center text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                    🛵 ZONE DELIVERY & RIDER PACKET
                  </span>
                  <h4 className="text-sm font-bold text-white">1-Tap Dispatch Rider Handoff</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Auto-calculate Mainland, Island, or Interstate delivery fees at checkout and copy a ready-to-send rider packet on confirmed orders.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 3. TESTIMONIALS SECTION */}
          <section className="py-14 sm:py-20 px-4 sm:px-6 border-t border-slate-800" id="testimonials">
            <div className="max-w-7xl mx-auto space-y-12">
              <div className="text-center max-w-lg mx-auto space-y-2">
                <span className="text-xs uppercase font-mono tracking-widest text-emerald-400 font-bold">Successful Sellers</span>
                <h2 className="text-2xl font-extrabold text-white">Loved by African Boutique Owners</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {TEAM_TESTIMONIALS.map((t, idx) => (
                  <div key={idx} className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4 flex flex-col justify-between">
                    <p className="text-xs text-slate-300 italic leading-relaxed">"{t.quote}"</p>
                    <div className="flex items-center gap-3">
                      <img src={t.avatar} alt={t.author} className="w-8 h-8 rounded-full object-cover shrink-0" referrerPolicy="no-referrer" />
                      <div>
                        <h4 className="text-xs font-bold text-white">{t.author}</h4>
                        <span className="text-[10px] text-slate-500 font-mono block">{t.role}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 3.5. SUBSCRIPTION PLANS SECTION */}
          <section className="bg-slate-950 py-14 sm:py-20 px-4 sm:px-6 border-t border-slate-800" id="pricing">
            <div className="max-w-7xl mx-auto space-y-10">
              <div className="text-center max-w-lg mx-auto space-y-2.5">
                <span className="text-xs uppercase font-mono tracking-widest text-emerald-400 font-bold">MONETIZATION PLANS</span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white font-sans tracking-tight">
                  Transparent, Simple 4-Tier Pricing
                </h2>
                <p className="text-xs text-slate-400">
                  Start free, upgrade as your catalog grows, and keep 100% of your sales revenue with zero commission.
                </p>

                <div className="pt-2 flex justify-center">
                  <div className="inline-flex bg-slate-900 p-1 rounded-xl border border-slate-800">
                    <button
                      type="button"
                      onClick={() => setLandingBillingCycle('monthly')}
                      className={`px-3.5 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-all ${
                        landingBillingCycle === 'monthly'
                          ? 'bg-slate-800 text-white shadow-xs'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Monthly
                    </button>
                    <button
                      type="button"
                      onClick={() => setLandingBillingCycle('quarterly')}
                      className={`px-3.5 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-all flex items-center gap-1.5 ${
                        landingBillingCycle === 'quarterly'
                          ? 'bg-slate-800 text-emerald-400 shadow-xs'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <span>Quarterly</span>
                      <span className="bg-emerald-500/20 text-emerald-300 text-[9px] px-1.5 py-0.5 rounded-full font-mono">
                        Save ~15%
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {PRICING_PLANS.map((plan) => {
                  const price = getPlanPrice(plan, landingBillingCycle, 'NGN');
                  const isHighlighted = plan.id === 'pro';
                  const isPremium = plan.id === 'premium';

                  return (
                    <div
                      key={plan.id}
                      className={`bg-slate-900 p-6 rounded-2xl flex flex-col justify-between relative transition-all duration-200 ${
                        isHighlighted
                          ? 'border-2 border-emerald-500 shadow-lg shadow-emerald-500/10 hover:-translate-y-0.5'
                          : isPremium
                            ? 'border border-purple-500/50 shadow-lg shadow-purple-500/5 hover:-translate-y-0.5'
                            : 'border border-slate-800 shadow-xs hover:border-slate-700'
                      }`}
                    >
                      {plan.badge && (
                        <span
                          className={`absolute -top-3 right-4 font-extrabold text-[9px] font-mono py-1 px-3 rounded-full uppercase tracking-wider ${
                            isPremium ? 'bg-purple-500 text-white' : 'bg-emerald-500 text-slate-950'
                          }`}
                        >
                          {plan.badge}
                        </span>
                      )}

                      <div>
                        <span
                          className={`text-[10px] font-mono font-bold block mb-1 uppercase ${
                            isPremium
                              ? 'text-purple-400'
                              : isHighlighted
                                ? 'text-emerald-400'
                                : plan.id === 'basic'
                                  ? 'text-sky-400'
                                  : 'text-slate-500'
                          }`}
                        >
                          {plan.shortLabel}
                        </span>
                        <h3 className="text-base font-extrabold text-white">{plan.name}</h3>
                        <p className="text-xs text-slate-400 mt-1 min-h-[36px] leading-relaxed">{plan.tagline}</p>

                        <div className="my-5 flex items-baseline gap-1">
                          <span className="text-2xl font-mono font-extrabold text-white">
                            ₦{price.toLocaleString()}
                          </span>
                          <span className="text-xs font-sans text-slate-500 font-normal">
                            {price === 0
                              ? '/ forever'
                              : landingBillingCycle === 'quarterly'
                                ? '/ quarter'
                                : '/ month'}
                          </span>
                        </div>

                        <div className="mb-4 inline-flex items-center text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 border border-slate-700">
                          {formatProductLimit(plan.maxProducts)}
                        </div>

                        <ul className="space-y-2.5 text-xs border-t border-slate-800/80 pt-4">
                          {plan.features.map((feat, idx) => (
                            <li
                              key={idx}
                              className={`flex items-start gap-2 ${
                                feat.included ? 'text-slate-300' : 'text-slate-500 line-through'
                              }`}
                            >
                              {feat.included ? (
                                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              ) : (
                                <X className="w-3.5 h-3.5 text-slate-600 shrink-0 mt-0.5" />
                              )}
                              <span>{feat.label}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        onClick={() => {
                          setShopConfig((prev) => ({ ...prev, planTier: plan.id }));
                          setScreen('onboarding');
                        }}
                        className={`mt-6 w-full text-center font-bold text-xs py-3 rounded-xl cursor-pointer transition-all active:translate-y-[0.5px] ${
                          isHighlighted
                            ? 'text-white bg-emerald-600 hover:bg-emerald-500 shadow-md shadow-emerald-500/10'
                            : isPremium
                              ? 'text-white bg-purple-600 hover:bg-purple-500 shadow-md shadow-purple-500/10'
                              : plan.id === 'basic'
                                ? 'text-white bg-sky-600 hover:bg-sky-500'
                                : 'text-slate-200 bg-slate-800 hover:bg-slate-700'
                        }`}
                      >
                        {plan.ctaLabel}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Custom Website Upsell Callout */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
                    HIGH-GROWTH UPSELL
                  </span>
                  <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                    <Globe className="w-4 h-4 text-emerald-400 shrink-0" />
                    Need a Standalone Custom Website?
                  </h3>
                  <p className="text-xs text-slate-400 max-w-2xl">
                    Outgrowing your storefront link? Launch a full custom domain e-commerce website built for your brand with WhatsApp order sync baked in.
                  </p>
                </div>
                <button
                  onClick={() => setScreen('onboarding')}
                  className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-xs px-5 py-3 rounded-xl cursor-pointer transition-all shrink-0 whitespace-nowrap"
                >
                  Start Store & Request Website →
                </button>
              </div>
            </div>
          </section>

          {/* 4. FOOTER / BRIDGES BLOCK */}
          <footer className="bg-slate-950 py-12 px-6 border-t border-slate-800 text-center text-xs text-slate-500">
            <div className="max-w-7xl mx-auto space-y-4">
              <div className="flex justify-center items-center gap-1.5 font-bold text-slate-300">
                <span className="bg-emerald-600 font-mono text-white p-1 rounded">VK</span>
                <span>Vendorkit SaaS Platform</span>
              </div>
              <p className="max-w-md mx-auto text-[11px] leading-relaxed">
                Empowering small African merchants by bridging the technical limits of traditional e-commerce into WhatsApp workflow logic.
              </p>
              <p className="text-[10px] text-slate-600 font-mono">© 2026 Vendorkit. Product Concept & Strategy.</p>
              
              <div className="max-w-2xl mx-auto text-[9px] text-slate-600 leading-relaxed border-t border-slate-900 pt-4 mt-6">
                <strong>Legal Disclaimer:</strong> Vendorkit is an independent tooling platform. We are not officially affiliated with, associated, authorized, endorsed by, or in any way connected with WhatsApp LLC, Meta Platforms, Inc., or any of their subsidiaries or affiliates. WhatsApp, WhatsApp Business, and Meta are registered trademarks of their respective owners.
              </div>
            </div>
          </footer>
        </div>
      )}

      {/* 2. ONBOARDING WIZARD SCREEN */}
      {screen === 'onboarding' && (
        <div className="max-w-md mx-auto pt-8 sm:pt-16 px-4 pb-16 sm:pb-20 relative z-10 animate-fadeIn">
          <div className="mb-4">
            <button
              onClick={() => setScreen('landing')}
              className="text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              ← Back to Home
            </button>
          </div>
          <div className="text-center mb-6 sm:mb-8">
            <span className="bg-emerald-600 text-white font-mono p-1 rounded text-xs font-bold">VK</span>
            <h2 className="text-lg font-extrabold text-white mt-2">Initialize Your WhatsApp Store</h2>
            <p className="text-xs text-slate-400 mt-1">Provide basic information about your selling brand to activate catalog.</p>
          </div>
          
          <OnboardingFlow onComplete={handleOnboardingComplete} />
        </div>
      )}

      {/* 3. ACTIVE MERCHANT WORKSPACE / SYSTEM HUB */}
      {screen === 'workspace' && (
        <div className="min-h-screen lg:h-screen flex flex-col lg:overflow-hidden animate-fadeIn" id="workspace-core">
          {/* Workspace Floating Header bar */}
          <div className={`sticky top-0 lg:static p-3 sm:p-4 border-b flex flex-col gap-3 px-4 sm:px-6 shrink-0 z-30 ${appTheme === 'dark' ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
            <div className="flex justify-between items-center gap-2">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <span className="bg-emerald-600 text-white font-mono font-bold p-1 px-1.5 rounded text-xs shrink-0">VK</span>
                <div className="min-w-0">
                  <h1 className={`text-xs font-extrabold uppercase tracking-wider truncate ${appTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                    Vendorkit Workbench
                  </h1>
                  <span className="hidden sm:block text-[10px] leading-none font-mono mt-0.5 text-slate-500 truncate">
                    Live connection & preview simulator
                  </span>
                </div>
              </div>

              {/* Desktop workbench toggle selector */}
              <div className={`hidden lg:flex p-1 rounded-xl border text-xs ${appTheme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
                <button
                  onClick={() => {
                    setWorkspacePanel('admin');
                    setMobileWorkspaceView('admin');
                  }}
                  className={`py-1.5 px-3 rounded-lg font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                    workspacePanel === 'admin' 
                      ? (appTheme === 'dark' ? 'bg-slate-800 text-white' : 'bg-white text-slate-900 shadow-sm')
                      : (appTheme === 'dark' ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-700')
                  }`}
                >
                  <Store className="w-3.5 h-3.5" />
                  Seller Dashboard
                </button>
                <button
                  onClick={() => {
                    setWorkspacePanel('pitch');
                    setMobileWorkspaceView('pitch');
                  }}
                  className={`py-1.5 px-3 rounded-lg font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                    workspacePanel === 'pitch' 
                      ? (appTheme === 'dark' ? 'bg-slate-800 text-white' : 'bg-white text-slate-900 shadow-sm')
                      : (appTheme === 'dark' ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-700')
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                  SaaS Strategy Playbook (15-Points)
                </button>
              </div>

              <div className="flex gap-1.5 sm:gap-2 items-center shrink-0">
                <button
                  onClick={() => setAppTheme(prev => prev === 'dark' ? 'light' : 'dark')}
                  className={`text-[10px] font-mono border py-1.5 px-2.5 sm:px-3 rounded-xl cursor-pointer flex items-center gap-1 whitespace-nowrap ${
                    appTheme === 'dark' 
                      ? 'hover:bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                      : 'hover:bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 bg-white'
                  }`}
                  title="Toggle Dashboard Theme"
                >
                  {appTheme === 'dark' ? '☀️ Light' : '🌙 Dark'}
                </button>
                <button
                  onClick={() => setShowExitConfirm(true)}
                  className={`text-[10px] font-mono border py-1.5 px-2.5 sm:px-3 rounded-xl cursor-pointer whitespace-nowrap ${
                    appTheme === 'dark' 
                      ? 'hover:bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                      : 'hover:bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 bg-white'
                  }`}
                >
                  <span className="hidden sm:inline">Exit Workbench </span>✕
                </button>
              </div>
            </div>

            {/* Mobile & Tablet 3-way view switcher */}
            <div
              className={`grid grid-cols-3 lg:hidden p-1 rounded-xl border text-[11px] gap-1 ${
                appTheme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
              }`}
              id="mobile-workspace-switcher"
            >
              <button
                type="button"
                onClick={() => {
                  setWorkspacePanel('admin');
                  setMobileWorkspaceView('admin');
                }}
                className={`py-1.5 px-2 rounded-lg font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer ${
                  mobileWorkspaceView === 'admin'
                    ? (appTheme === 'dark' ? 'bg-slate-800 text-white' : 'bg-white text-slate-900 shadow-sm')
                    : (appTheme === 'dark' ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-700')
                }`}
              >
                <Store className="w-3.5 h-3.5 shrink-0" />
                <span>Dashboard</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setWorkspacePanel('pitch');
                  setMobileWorkspaceView('pitch');
                }}
                className={`py-1.5 px-2 rounded-lg font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer ${
                  mobileWorkspaceView === 'pitch'
                    ? (appTheme === 'dark' ? 'bg-slate-800 text-white' : 'bg-white text-slate-900 shadow-sm')
                    : (appTheme === 'dark' ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-700')
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Playbook</span>
              </button>
              <button
                type="button"
                onClick={() => setMobileWorkspaceView('preview')}
                className={`py-1.5 px-2 rounded-lg font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer ${
                  mobileWorkspaceView === 'preview'
                    ? (appTheme === 'dark' ? 'bg-emerald-600 text-white' : 'bg-emerald-600 text-white shadow-sm')
                    : (appTheme === 'dark' ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-700')
                }`}
              >
                <Laptop className="w-3.5 h-3.5 shrink-0" />
                <span>Storefront</span>
              </button>
            </div>
          </div>

          {/* Main workspace splits panel */}
          <div className="flex-1 lg:overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Column: Toggles between active dashboards and Strategy pitch presentations */}
            <div
              className={`${
                mobileWorkspaceView === 'preview' ? 'hidden lg:flex' : 'flex'
              } lg:col-span-8 lg:overflow-hidden lg:h-full flex-col lg:border-r ${
                appTheme === 'dark' ? 'border-slate-800 bg-slate-950/20' : 'border-slate-200 bg-slate-50'
              }`}
            >
              
              {workspacePanel === 'admin' ? (
                <div className="flex-grow lg:overflow-hidden flex flex-col lg:h-full p-3 sm:p-4 md:p-6 lg:p-8">
                  <VendorDashboard 
                    shopConfig={shopConfig}
                    setShopConfig={setShopConfig}
                    products={products}
                    setProducts={setProducts}
                    orders={orders}
                    setOrders={setOrders}
                    appTheme={appTheme}
                  />
                </div>
              ) : (
                <div className="flex-grow lg:overflow-hidden flex flex-col lg:h-full p-3 sm:p-4 md:p-6 lg:p-8">
                  <SaaSStrategyPortal />
                </div>
              )}

            </div>

            {/* Right Column: Mobile emulator containing the customer-facing storefront previewer */}
            <div
              className={`${
                mobileWorkspaceView === 'preview' ? 'flex' : 'hidden lg:flex'
              } lg:col-span-4 flex-col items-center justify-start lg:justify-center p-4 sm:p-6 relative select-none ${
                appTheme === 'dark' ? 'bg-slate-950/90 border-slate-800' : 'bg-slate-100/90 border-slate-200'
              }`}
            >
              <div className={`w-full max-w-sm lg:max-w-none lg:absolute lg:top-4 lg:inset-x-4 flex justify-between items-center px-1 lg:px-4 mb-3 lg:mb-0 font-mono text-[10px] ${appTheme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>
                <span className="flex items-center gap-1">
                  <Laptop className="w-3.5 h-3.5 text-emerald-500" />
                  Live Mobile Hot-Reload Preview
                </span>
                <span className="bg-emerald-500/10 text-emerald-400 font-extrabold px-1.5 rounded">ONLINE</span>
              </div>
              
              <div className="w-full max-w-sm lg:mt-4">
                <StorefrontEmulator 
                  shopConfig={shopConfig}
                  products={products}
                  onOrderProcessed={handleOrderProcessed}
                />
              </div>

              <div className="mt-4 max-w-xs text-center">
                <p className="text-[10px] text-slate-500 leading-relaxed italic">
                  <strong className="font-semibold not-italic text-slate-400">Tip:</strong> Try ordering an item in this telephone simulator! Or edit brand colors, names, and images in the dashboard to watch instant synchronizations.
                </p>
              </div>
            </div>

          </div>

          {showExitConfirm && (
            <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fadeIn">
              <div className={`max-w-sm w-full rounded-2xl border p-5 shadow-2xl space-y-4 ${
                appTheme === 'dark' ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
              }`}>
                <h3 className="text-sm font-bold">Exit back to marketing deck?</h3>
                <p className={`text-xs leading-relaxed ${appTheme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                  Your current workspace draft will reset if you leave the workbench.
                </p>
                <div className="flex justify-end gap-2 pt-1">
                  <button
                    onClick={() => setShowExitConfirm(false)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                      appTheme === 'dark' ? 'bg-slate-800 hover:bg-slate-700 text-slate-200' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    Stay in Workbench
                  </button>
                  <button
                    onClick={() => {
                      setShowExitConfirm(false);
                      setScreen('landing');
                    }}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white cursor-pointer"
                  >
                    Exit Workbench
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
