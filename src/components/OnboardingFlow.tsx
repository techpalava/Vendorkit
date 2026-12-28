import React, { useState } from 'react';
import { ShopConfig, Product } from '../types';
import { 
  Building2, Phone, Coins, Sparkles, ShoppingBag, 
  ArrowRight, ArrowLeft, CheckCircle2, ShoppingCart
} from 'lucide-react';

interface OnboardingFlowProps {
  onComplete: (config: ShopConfig, firstProduct: Product) => void;
}

const NICHES = [
  { id: 'fashion', label: '👗 Fashion & Clothings', defaultItem: 'Vintage Autumn Silk Dress', defaultPrice: 15000, logoDesc: 'Elegant luxury fashion wear', img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80' },
  { id: 'wigs', label: '💇‍♀️ Hair & Wig Vendors', defaultItem: '24" Bone Straight Custom Wig', defaultPrice: 85000, logoDesc: 'Premium virgin hair bundles', img: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80' },
  { id: 'perfumes', label: '✨ Perfumes & Fragrances', defaultItem: 'Oud Wood Eau De Parfum', defaultPrice: 32000, logoDesc: 'Luxury concentrated designers scents', img: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80' },
  { id: 'skincare', label: '🧴 Beauty & Skincare Brands', defaultItem: 'Organics Hydrating Glow Serum', defaultPrice: 12500, logoDesc: 'Natural melanin-friendly skincare formulas', img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80' },
  { id: 'food', label: '🥘 Food & Local Eateries', defaultItem: 'Smokey Jollof Rice Premium Pack', defaultPrice: 4500, logoDesc: 'Authentic local delicacies served hot', img: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=600&q=80' },
  { id: 'thrift', label: '🎒 Thrift & Pre-loved Sellers', defaultItem: 'Retro Oversized Denim Jacket', defaultPrice: 9500, logoDesc: 'Handpicked aesthetic retro thrift collections', img: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80' },
  { id: 'accessories', label: '🔌 Phone & Tech Accessories', defaultItem: 'Magnetic Wireless Powerbank 10k', defaultPrice: 18000, logoDesc: 'Premium durable phone accessories', img: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=600&q=80' }
];

const CURRENCIES = [
  { code: 'NGN', symbol: '₦', label: 'Nigerian Naira (₦)' },
  { code: 'GHS', symbol: '₵', label: 'Ghanaian Cedi (₵)' },
  { code: 'KES', symbol: 'KSh', label: 'Kenyan Shilling (KSh)' },
  { code: 'ZAR', symbol: 'R', label: 'South African Rand (R)' },
  { code: 'USD', symbol: '$', label: 'US Dollar ($)' }
];

const THEME_ACCENTS = [
  { name: 'WhatsApp Forest', value: '#075E54', bgClass: 'bg-[#075E54]' },
  { name: 'Sunset Terracotta', value: '#D97706', bgClass: 'bg-[#D97706]' },
  { name: 'Melanin Bronze', value: '#854D0E', bgClass: 'bg-[#854D0E]' },
  { name: 'Luxury Orchid', value: '#6D28D9', bgClass: 'bg-[#6D28D9]' },
  { name: 'Cosmic Charcoal', value: '#1F2937', bgClass: 'bg-[#1F2937]' }
];

export default function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState<number>(1);
  const [vendorName, setVendorName] = useState<string>('');
  const [selectedNiche, setSelectedNiche] = useState<string>('fashion');
  const [storeName, setStoreName] = useState<string>('');
  const [storeSlug, setStoreSlug] = useState<string>('');
  const [whatsappPhone, setWhatsappPhone] = useState<string>('');
  const [selectedCurrency, setSelectedCurrency] = useState<typeof CURRENCIES[0]>(CURRENCIES[0]);
  const [selectedTheme, setSelectedTheme] = useState<string>('#075E54');
  
  // First product states (populated from niche default or customized)
  const [productTitle, setProductTitle] = useState<string>('');
  const [productPrice, setProductPrice] = useState<number>(15000);
  const [productImageUrl, setProductImageUrl] = useState<string>('');
  const [productDescription, setProductDescription] = useState<string>('');

  const handleNicheSelect = (id: string) => {
    setSelectedNiche(id);
    const nicheObj = NICHES.find(n => n.id === id);
    if (nicheObj) {
      setProductTitle(nicheObj.defaultItem);
      setProductPrice(nicheObj.defaultPrice);
      setProductImageUrl(nicheObj.img);
      setProductDescription(`Amazing high-quality listing from our ${nicheObj.label} catalogue. Direct order via WhatsApp status or bio link.`);
    }
  };

  // Auto-initialize first product details on step transition
  const handleNextFromStep1 = () => {
    if (!vendorName.trim()) return;
    const nicheObj = NICHES.find(n => n.id === selectedNiche);
    if (nicheObj) {
      setProductTitle(nicheObj.defaultItem);
      setProductPrice(nicheObj.defaultPrice);
      setProductImageUrl(nicheObj.img);
      setProductDescription(`Amazing premium quality items. Pure satisfaction guaranteed.`);
    }
    setStep(2);
  };

  const handleNextFromStep2 = () => {
    if (!storeName.trim()) return;
    // Auto-generate a clean slug if empty
    const generatedSlug = storeName.toLowerCase().trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_]+/g, '-');
    setStoreSlug(generatedSlug);
    setStep(3);
  };

  const handleNextFromStep3 = () => {
    if (!whatsappPhone.trim()) return;
    setStep(4);
  };

  const handleFinalize = () => {
    const sanitizedSlug = (storeSlug || storeName)
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_]+/g, '-');

    const freshShopConfig: ShopConfig = {
      name: storeName,
      slug: sanitizedSlug,
      niche: selectedNiche,
      phone: whatsappPhone,
      currency: selectedCurrency.code,
      currencySymbol: selectedCurrency.symbol,
      slogan: `Quality ${selectedNiche.toUpperCase()} items delivered right to your doorstep.`,
      themeColor: selectedTheme,
      paystackLink: '' // Added by provider later
    };

    const firstItem: Product = {
      id: 'prod-first-onboard',
      title: productTitle || 'Original Catalog Best Seller',
      price: Number(productPrice) || 5000,
      category: 'Best Sellers',
      imageUrl: productImageUrl || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
      description: productDescription || 'Best authentic item in stock.',
      inStock: true,
      stockRemaining: 10
    };

    onComplete(freshShopConfig, firstItem);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden max-w-lg mx-auto" id="onboarding-flow-container">
      {/* Dynamic Step Header Indicator */}
      <div className="bg-slate-50 border-b border-slate-100 p-4 sm:p-6 flex justify-between items-center gap-3">
        <div>
          <span className="text-[10px] font-mono text-emerald-600 font-bold tracking-widest uppercase">
            SME Onboarding Wizard
          </span>
          <h2 className="text-base font-bold text-slate-900 mt-1">
            {step === 1 && "Step 1: Welcome! Introduce Your Business"}
            {step === 2 && "Step 2: Brand Layout & Custom Link"}
            {step === 3 && "Step 3: Point Your Orders"}
            {step === 4 && "Step 4: Launch Your First Product"}
          </h2>
        </div>
        <div className="flex gap-1 font-mono text-xs text-slate-400">
          <span className={step >= 1 ? "text-emerald-500 font-bold" : ""}>1</span>
          <span>•</span>
          <span className={step >= 2 ? "text-emerald-500 font-bold" : ""}>2</span>
          <span>•</span>
          <span className={step >= 3 ? "text-emerald-500 font-bold" : ""}>3</span>
          <span>•</span>
          <span className={step >= 4 ? "text-emerald-500 font-bold" : ""}>4</span>
        </div>
      </div>

      {/* Body content */}
      <div className="p-4 sm:p-6 md:p-8">
        
        {/* STEP 1: NICHE AND NAME */}
        {step === 1 && (
          <div className="space-y-5 animate-fadeIn">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                What is your Name or Brand Name?
              </label>
              <input 
                type="text" 
                value={vendorName}
                onChange={(e) => {
                  setVendorName(e.target.value);
                  if(!storeName) setStoreName(e.target.value + " Store");
                }}
                placeholder="e.g. Dee, Sisi Shola, Luxury Wigs Hub"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-sans"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                What do you sell primarily? (Your Niche)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[220px] overflow-y-auto pr-1">
                {NICHES.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => handleNicheSelect(n.id)}
                    className={`text-left p-2.5 rounded-xl border text-xs transition-all ${
                      selectedNiche === n.id 
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800 font-semibold shadow-xs' 
                        : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    {n.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleNextFromStep1}
              disabled={!vendorName.trim()}
              className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-200 text-white font-semibold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all mt-4"
            >
              Continue Onboarding
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* STEP 2: STORE SLUG & THEMING */}
        {step === 2 && (
          <div className="space-y-5 animate-fadeIn">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Your Online Shop Title
              </label>
              <input 
                type="text" 
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                placeholder="e.g. Luxury Hair Accra"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-800 focus:outline-none focus:border-emerald-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Your Custom Storefront Link
              </label>
              <div className="flex bg-slate-100 border border-slate-200 rounded-xl overflow-hidden p-0.5">
                <span className="bg-slate-200/60 p-3 pr-2 font-mono text-xs text-slate-500 flex items-center shrink-0">
                  wa.store/
                </span>
                <input 
                  type="text" 
                  value={storeSlug}
                  onChange={(e) => setStoreSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'))}
                  placeholder="brand-url-slug"
                  className="w-full min-w-0 bg-white p-3 text-xs font-semibold text-slate-800 font-mono outline-hidden border-none"
                />
              </div>
              <p className="text-[10px] text-slate-400 mt-1">
                Customers will visit this unique link to assemble orders from your WhatsApp catalog.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Brand Colors Palette
              </label>
              <div className="flex flex-wrap gap-3">
                {THEME_ACCENTS.map((t) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => setSelectedTheme(t.value)}
                    title={t.name}
                    className={`w-10 h-10 rounded-full border-4 cursor-pointer relative transition-all ${t.bgClass} ${
                      selectedTheme === t.value ? 'border-amber-400 scale-110 shadow-md' : 'border-white hover:scale-105'
                    }`}
                  >
                    {selectedTheme === t.value && (
                      <span className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-white" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3 mt-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back
              </button>
              <button
                type="button"
                onClick={handleNextFromStep2}
                disabled={!storeName.trim()}
                className="flex-2 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-200 text-white font-semibold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all"
              >
                Proceed
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: WHATSAPP NUMBER & CURRENCY */}
        {step === 3 && (
          <div className="space-y-5 animate-fadeIn">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-emerald-500" />
                WhatsApp Business Phone Number
              </label>
              <input 
                type="text" 
                value={whatsappPhone}
                onChange={(e) => setWhatsappPhone(e.target.value.replace(/[^\d+]/g, ''))}
                placeholder="e.g. +2348087654321 / +23354..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-800 focus:outline-none focus:border-emerald-500 font-mono"
              />
              <p className="text-[10px] text-slate-400 mt-1">
                Enter your full country code prefix (e.g. +234 for Nigeria, +233 for Ghana, +254 for Kenya).
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                <Coins className="w-4 h-4 text-emerald-500" />
                Default Selling Currency
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {CURRENCIES.map((curr) => (
                  <button
                    key={curr.code}
                    type="button"
                    onClick={() => setSelectedCurrency(curr)}
                    className={`text-left p-2.5 rounded-xl border text-xs transition-all flex justify-between items-center ${
                      selectedCurrency.code === curr.code
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800 font-semibold'
                        : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    <span>{curr.label}</span>
                    <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-700">{curr.symbol}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3 mt-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back
              </button>
              <button
                type="button"
                onClick={handleNextFromStep3}
                disabled={!whatsappPhone.trim()}
                className="flex-2 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-200 text-white font-semibold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all"
              >
                Assemble Catalog
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: FIRST PRODUCT CATALOGING */}
        {step === 4 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl flex items-start gap-2.5">
              <span className="bg-emerald-500 text-white rounded-full p-1 text-[10px] w-5 h-5 flex items-center justify-center font-bold">★</span>
              <p className="text-[11px] text-emerald-800">
                To complete onboarding, we have pre-filled your first best-seller item matching your selected niche (<strong>{selectedNiche}</strong>). Customize it below!
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border border-slate-100 p-4 rounded-xl bg-slate-50">
              <div className="sm:col-span-1">
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide block mb-1">Product Photo</span>
                <div className="w-full aspect-square rounded-lg overflow-hidden bg-slate-200 border border-slate-200 relative group">
                  <img 
                    src={productImageUrl} 
                    alt="First Product" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="sm:col-span-2 space-y-3">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 uppercase">Item Title</label>
                  <input 
                    type="text" 
                    value={productTitle}
                    onChange={(e) => setProductTitle(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded p-1.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 uppercase">Price ({selectedCurrency.code})</label>
                    <input 
                      type="number" 
                      value={productPrice}
                      onChange={(e) => setProductPrice(parseInt(e.target.value) || 0)}
                      className="w-full bg-white border border-slate-200 rounded p-1.5 text-xs text-slate-800 font-mono focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 uppercase">Currency Unit</label>
                    <div className="bg-slate-100 border border-slate-200 rounded p-1.5 text-xs text-slate-600 font-mono">
                      {selectedCurrency.symbol} Unit Price
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-4">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back
              </button>
              <button
                type="button"
                onClick={handleFinalize}
                className="flex-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/10 transition-all"
              >
                <CheckCircle2 className="w-4 h-4" />
                Launch & Setup Storefront!
              </button>
            </div>
          </div>
        )}

        {/* WhatsApp Affiliation Disclaimer Footer */}
        <div className="border-t border-slate-100 mt-6 pt-4 text-center text-[9px] text-slate-400 leading-relaxed font-sans select-none">
          <strong>Independent SaaS Disclaimer:</strong> Vendorkit is an independent tool builder. We are not affiliated with, authorized, sponsored, endorsed, or in any way officially connected with WhatsApp LLC or Meta Platforms, Inc.
        </div>

      </div>
    </div>
  );
}
