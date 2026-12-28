import React, { useState } from 'react';
import { ShopConfig } from '../../types';
import { Copy, Download, Globe, Link2, Megaphone, QrCode, Scissors, Share2, Sparkles } from 'lucide-react';
import { downloadStoryPoster, downloadTabletopStand } from './canvasGenerators';
import { ShowToastFn } from './dashboardTypes';

interface ViralLaunchTabProps {
  shopConfig: ShopConfig;
  activeStoreLink: string;
  shortUrl: string;
  shortDomain: string;
  setShortDomain: React.Dispatch<React.SetStateAction<string>>;
  shortSlug: string;
  setShortSlug: React.Dispatch<React.SetStateAction<string>>;
  isGeneratingShortUrl: boolean;
  onGenerateShortUrl: (e?: React.FormEvent) => void;
  showToast: ShowToastFn;
  onCopyClipboard: (text: string) => void;
}

export default function ViralLaunchTab({
  shopConfig,
  activeStoreLink,
  shortUrl,
  shortDomain,
  setShortDomain,
  shortSlug,
  setShortSlug,
  isGeneratingShortUrl,
  onGenerateShortUrl,
  showToast,
  onCopyClipboard
}: ViralLaunchTabProps) {
  const [viralCampaignType, setViralCampaignType] = useState<'launch' | 'freedeliv' | 'coupon'>('launch');
  const [viralDiscountCode, setViralDiscountCode] = useState('WASTART');
  const [viralDiscountPct, setViralDiscountPct] = useState('10');
  const [copiedCampaignText, setCopiedCampaignText] = useState(false);

  const [tabletopColor, setTabletopColor] = useState<'emerald' | 'indigo' | 'amber' | 'rose'>('emerald');
  const [tabletopSlogan, setTabletopSlogan] = useState('Scan to View our WhatsApp Catalog');
  const [tabletopQrInitials, setTabletopQrInitials] = useState(true);

  const [posterPreset, setPosterPreset] = useState<'gold' | 'neon' | 'organic'>('organic');
  const [posterTitle, setPosterTitle] = useState('We are accepting orders directly on WhatsApp!');

  const getCurrentCampaignText = () => {
    if (viralCampaignType === 'launch') {
      return `🎉 GRAND LAUNCH ANNOUNCEMENT! 🎉\n\nWe are extremely thrilled to announce that *${shopConfig.name}* is now officially taking orders directly on WhatsApp! \n\nNo more infinite back-and-forth price messages. Browse our complete catalog, view accurate prices, check delivery status, and order in just 2 taps! 👇\n\n🛍️ Click our link to start: ${activeStoreLink}\n\nUse Code *${viralDiscountCode}* for *${viralDiscountPct}% OFF* your first purchase! 🚀`;
    } else if (viralCampaignType === 'freedeliv') {
      return `🚚 FREE WhatsApp Delivery Weekend! 🚚\n\nShopping with *${shopConfig.name}* just got even better! Order your favorite items straight through our new WhatsApp storefront and get 100% FREE DELIVERY on orders over ₦5,000 this weekend!\n\nNo phone call negotiations needed! Browse catalogs, choose your location, and tap checkout to ping us on WhatsApp! 👇\n\n🌐 View our Live Catalog: ${activeStoreLink}\n\nApply code *${viralDiscountCode}* to redeem free delivery! ✨`;
    } else {
      return `🎁 Customer Appreciation Special! 🎁\n\nTo thank our incredible community, we are gifting a *${viralDiscountPct}% DISCOUNT* on all orders completed via our WhatsApp Storefront today!\n\nJust tap the link, add your desired products to the order cart, enter your delivery address, and tap Checkout! It's super fast, secure, and hassle-free. ✨\n\n🛍️ Tap here to claim: ${activeStoreLink}\n\nDiscount Code: *${viralDiscountCode}* (Applies on checkout!)`;
    }
  };

  const handleLaunchWhatsAppCampaign = () => {
    const text = getCurrentCampaignText();
    const encoded = encodeURIComponent(text);
    const link = `https://api.whatsapp.com/send?text=${encoded}`;
    const win = window.open(link, '_blank', 'noopener,noreferrer');
    if (!win) {
      showToast('Popup blocked — use Copy Output to share on WhatsApp.', 'info');
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn" id="viral-launch-marketing-suite">
      {/* Top Intro Header */}
      <div className="p-6 bg-gradient-to-r from-emerald-900/10 via-teal-900/10 to-indigo-900/10 border border-emerald-500/15 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <span className="bg-emerald-100 text-emerald-800 font-extrabold text-[9px] font-mono py-1 px-2.5 rounded-full uppercase tracking-wider border border-emerald-200">
            ⚡ Micro-SME Viral Engine
          </span>
          <h2 className="text-lg font-black text-slate-800 font-sans tracking-tight">
            🚀 Vendorkit Viral Growth & Rocket Launcher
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

              <div className="grid grid-cols-2 gap-3 bg-white p-3.5 rounded-xl border border-slate-200/50">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Coupon Code</label>
                  <input
                    type="text"
                    value={viralDiscountCode}
                    onChange={(e) => setViralDiscountCode(e.target.value.toUpperCase().trim())}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-mono font-bold text-slate-800 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Discount %</label>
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

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Formatted Announcement Copy</label>
                  <button
                    onClick={() => {
                      onCopyClipboard(getCurrentCampaignText());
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
                  <div className="absolute bottom-2.5 right-2 px-1.5 py-0.5 bg-slate-800 text-slate-400 text-[8.5px] font-bold uppercase rounded border border-slate-800">
                    Auto-formatted for WhatsApp Bold Stars
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200/50 mt-4">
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
                <p className="text-[10px] text-slate-400 mt-0.5">
                  Generate physical checkout signs to insert inside package boxes
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 bg-white p-3.5 rounded-xl border border-slate-200/50 text-xs">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Stand Frame Accent</label>
                  <div className="flex gap-1.5 mt-0.5">
                    {(['emerald', 'indigo', 'amber', 'rose'] as const).map((col) => (
                      <button
                        key={col}
                        onClick={() => setTabletopColor(col)}
                        className={`w-6 h-6 rounded-full border-2 cursor-pointer transition-all ${
                          tabletopColor === col ? 'border-slate-800 scale-110' : 'border-transparent opacity-80'
                        } ${
                          col === 'emerald'
                            ? 'bg-emerald-500'
                            : col === 'indigo'
                              ? 'bg-indigo-500'
                              : col === 'amber'
                                ? 'bg-amber-500'
                                : 'bg-rose-500'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Brand initials on QR</label>
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="checkbox"
                      id="qrLogoCheck"
                      checked={tabletopQrInitials}
                      onChange={(e) => setTabletopQrInitials(e.target.checked)}
                      className="w-4 h-4 text-emerald-600 border-slate-300 rounded focus:ring-emerald-500 cursor-pointer"
                    />
                    <label
                      htmlFor="qrLogoCheck"
                      className="text-[10px] text-slate-600 font-bold uppercase select-none cursor-pointer"
                    >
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

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1.5">
                  Live Desktop Stand Preview
                </span>
                <div
                  className={`p-4 rounded-xl text-center relative border border-slate-200/30 overflow-hidden text-white flex flex-col justify-between h-[230px] transition-all duration-300 ${
                    tabletopColor === 'emerald'
                      ? 'bg-emerald-950 border-emerald-500/20 shadow-emerald-500/5'
                      : tabletopColor === 'indigo'
                        ? 'bg-indigo-950 border-indigo-500/20 shadow-indigo-500/5'
                        : tabletopColor === 'amber'
                          ? 'bg-amber-900 border-amber-500/20 shadow-amber-500/5'
                          : 'bg-rose-950 border-rose-500/20 shadow-rose-500/5'
                  }`}
                >
                  <div className="absolute inset-2 border border-dashed border-white/10 rounded-lg pointer-events-none" />

                  <div className="relative z-10">
                    <span
                      className={`text-[8.5px] tracking-wider uppercase font-extrabold px-1.5 py-0.5 rounded text-white ${
                        tabletopColor === 'emerald'
                          ? 'bg-emerald-500'
                          : tabletopColor === 'indigo'
                            ? 'bg-indigo-500'
                            : tabletopColor === 'amber'
                              ? 'bg-amber-500'
                              : 'bg-rose-500'
                      }`}
                    >
                      We take orders on WhatsApp
                    </span>
                    <h4 className="text-sm font-black mt-1 leading-none tracking-tight">SCAN TO ORDER ONLINE</h4>
                    <p className="text-[8.5px] opacity-75 mt-0.5 truncate">{tabletopSlogan}</p>
                  </div>

                  <div className="w-[82px] h-[82px] bg-white rounded-lg p-1 mx-auto flex items-center justify-center relative shadow-md">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=https://${activeStoreLink}`}
                      alt="Scan QR"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                    {tabletopQrInitials && (
                      <div
                        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white text-[8px] font-bold text-white w-5 h-5 flex items-center justify-center shadow-xs overflow-hidden ${
                          tabletopColor === 'emerald'
                            ? 'bg-emerald-600'
                            : tabletopColor === 'indigo'
                              ? 'bg-indigo-600'
                              : tabletopColor === 'amber'
                                ? 'bg-amber-600'
                                : 'bg-rose-600'
                        }`}
                      >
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
                    <span
                      className={`text-[9px] font-mono leading-none font-bold mt-1 inline-block ${
                        tabletopColor === 'emerald'
                          ? 'text-emerald-400'
                          : tabletopColor === 'indigo'
                            ? 'text-indigo-400'
                            : tabletopColor === 'amber'
                              ? 'text-amber-400'
                              : 'text-rose-400'
                      }`}
                    >
                      {activeStoreLink}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200/50 mt-4">
            <button
              onClick={() =>
                downloadTabletopStand({
                  shopConfig,
                  activeStoreLink,
                  tabletopColor,
                  tabletopSlogan,
                  tabletopQrInitials,
                  showToast
                })
              }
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
                <p className="text-[10px] text-slate-400 mt-0.5">
                  Generate a clean, memorable link for social bios and WhatsApp status.
                </p>
              </div>
            </div>

            <form onSubmit={onGenerateShortUrl} className="space-y-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200/50 space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Domain Prefix</label>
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
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">
                    Custom Slug / Brand Name
                  </label>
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
                <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider mb-2 relative z-10">
                  Live Preview Output
                </p>
                <div className="flex items-center justify-center gap-2 relative z-10">
                  <Globe className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-sm font-mono font-black text-white tracking-tight">
                    {shortUrl ? shortUrl : `${shortDomain}/${shortSlug || '...'}`}
                  </span>
                </div>
              </div>
            </form>
          </div>

          <div className="pt-4 border-t border-slate-200/50 mt-4 space-y-2.5">
            <button
              onClick={onGenerateShortUrl}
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
                onClick={() => onCopyClipboard(shortUrl)}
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
            <p className="text-[10px] text-slate-400 mt-0.5">
              Design a breathtaking 9:16 vertical poster for your Instagram Stories & WhatsApp updates
            </p>
          </div>
          <div className="bg-purple-100 text-purple-800 text-[8.5px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded border border-purple-200">
            DESIGN AUTOMATOR
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Poster controls - 2 cols */}
          <div className="md:col-span-2 space-y-4">
            <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-3.5">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Style Presets</label>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => setPosterPreset('organic')}
                    className={`w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                      posterPreset === 'organic'
                        ? 'bg-emerald-50/50 border-emerald-500/35 text-emerald-800 font-bold'
                        : 'bg-white border-slate-200 text-slate-600 hover:text-slate-800'
                    }`}
                  >
                    🍃 Mint Slate (Clean & Organic)
                  </button>
                  <button
                    onClick={() => setPosterPreset('neon')}
                    className={`w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                      posterPreset === 'neon'
                        ? 'bg-purple-50/60 border-pink-500/35 text-pink-800 font-bold'
                        : 'bg-white border-slate-200 text-slate-600 hover:text-slate-800'
                    }`}
                  >
                    👾 Cyberpunk Velvet (Neon violet glow)
                  </button>
                  <button
                    onClick={() => setPosterPreset('gold')}
                    className={`w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                      posterPreset === 'gold'
                        ? 'bg-amber-50/40 border-amber-500/35 text-amber-800 font-bold'
                        : 'bg-white border-slate-200 text-slate-600 hover:text-slate-800'
                    }`}
                  >
                    👑 Imperial Charcoal (Luxury Warm)
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                  Headline Promotion Text
                </label>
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
              <h4 className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wide">
                Why this drives virality:
              </h4>
              <ul className="text-[10.5px] text-slate-600 space-y-1.5 list-disc pl-4 font-sans leading-relaxed">
                <li>
                  <strong>Instant Authority</strong>: Professional templates show you are an established, tech-forward vendor.
                </li>
                <li>
                  <strong>Clarity Beats Chaos</strong>: Showing an intuitive chat bubble mockup visually educates low-tech clients on how simple DMs are.
                </li>
                <li>
                  <strong>Direct Referral Path</strong>: Includes shortlink which can be hyperlinked in Instagram Bio or Status captions.
                </li>
              </ul>
            </div>

            <button
              onClick={() =>
                downloadStoryPoster({
                  shopConfig,
                  activeStoreLink,
                  posterPreset,
                  posterTitle,
                  showToast
                })
              }
              className="w-full text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 font-bold text-xs py-3 rounded-xl cursor-pointer transition-all active:scale-98 flex items-center justify-center gap-1.5 shadow-md shadow-purple-500/10"
            >
              <Download className="w-4 h-4 text-pink-400" />
              <span>Download Instagram Story Poster (PNG)</span>
            </button>
          </div>

          {/* Poster Live Visualizer Mock - 3 cols */}
          <div className="md:col-span-3 flex justify-center">
            <div
              className={`w-full max-w-[340px] px-6 py-8 rounded-3xl border text-white relative shadow-2xl overflow-hidden flex flex-col justify-between h-[520px] transition-all duration-300 ${
                posterPreset === 'organic'
                  ? 'bg-gradient-to-b from-[#0F172A] via-[#1E293B] to-[#020617] border-emerald-500/20'
                  : posterPreset === 'neon'
                    ? 'bg-gradient-to-b from-[#090514] via-[#180B35] to-[#050209] border-fuchsia-500/20'
                    : 'bg-gradient-to-b from-[#1C1917] via-[#292524] to-[#0C0A09] border-amber-500/20'
              }`}
            >
              <div
                className={`absolute top-1/4 -left-10 w-32 h-32 rounded-full blur-[40px] opacity-25 ${
                  posterPreset === 'organic'
                    ? 'bg-[#10B981]'
                    : posterPreset === 'neon'
                      ? 'bg-[#D946EF]'
                      : 'bg-[#F59E0B]'
                }`}
              />
              <div
                className={`absolute bottom-1/4 -right-10 w-32 h-32 rounded-full blur-[40px] opacity-20 ${
                  posterPreset === 'organic'
                    ? 'bg-[#10B981]'
                    : posterPreset === 'neon'
                      ? 'bg-[#D946EF]'
                      : 'bg-[#F59E0B]'
                }`}
              />

              <div className="absolute inset-2 border border-white/[0.06] rounded-2xl pointer-events-none" />
              <div className="absolute inset-3 border border-dashed border-white/[0.04] rounded-2xl pointer-events-none" />

              <div className="text-center relative z-10 space-y-1 mt-1">
                <span
                  className={`text-[8px] font-mono font-extrabold tracking-widest px-2.5 py-0.5 rounded uppercase ${
                    posterPreset === 'organic'
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : posterPreset === 'neon'
                        ? 'bg-fuchsia-100 text-fuchsia-800'
                        : 'bg-amber-100 text-amber-900 font-bold'
                  }`}
                >
                  SHOPPING ON WHATSAPP
                </span>
                <h4 className="text-[13.5px] font-black tracking-tight leading-tight uppercase line-clamp-2 px-1 text-slate-100">
                  {posterTitle}
                </h4>
              </div>

              <div className="border border-white/10 bg-slate-900 rounded-2xl p-1.5 w-[85%] mx-auto relative z-10 flex flex-col justify-between h-[255px] shadow-lg">
                <div className="bg-[#E5DDD5] rounded-xl flex-1 flex flex-col justify-between p-2 text-slate-800 overflow-hidden relative">
                  <div className="bg-[#075E54] text-white p-1 rounded-t-lg text-[8px] font-bold flex justify-between items-center">
                    <span>🛍️ {shopConfig.name}</span>
                    <span className="text-[7px] opacity-85">Catalog Mapped</span>
                  </div>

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

                  <div className="bg-white p-1 rounded-md border border-slate-200 relative text-left">
                    <p className="text-[7px] text-emerald-600 font-bold truncate">{activeStoreLink}</p>
                    <p className="text-[7.5px] font-black text-slate-800 leading-none truncate mt-0.5">{shopConfig.name}</p>
                    <p className="text-[5.5px] text-slate-400 leading-tight line-clamp-1">
                      Fast checkout catalog. Direct WhatsApp delivery orders!
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-center relative z-10 space-y-1 leading-none pb-1 font-sans">
                <p
                  className={`text-[12px] font-black font-mono tracking-tight ${
                    posterPreset === 'organic'
                      ? 'text-emerald-400'
                      : posterPreset === 'neon'
                        ? 'text-fuchsia-400'
                        : 'text-amber-400'
                  }`}
                >
                  {activeStoreLink}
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
  );
}
