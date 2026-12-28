import React, { useState } from 'react';
import { Product, ShopConfig } from '../../types';
import { Check, Copy, RefreshCw, Sparkles } from 'lucide-react';

interface AIMagicTabProps {
  shopConfig: ShopConfig;
  setShopConfig: React.Dispatch<React.SetStateAction<ShopConfig>>;
  products: Product[];
  activeStoreLink: string;
  onCopyClipboard: (text: string) => void;
}

export default function AIMagicTab({
  shopConfig,
  setShopConfig,
  products,
  activeStoreLink,
  onCopyClipboard
}: AIMagicTabProps) {
  const [subAiTab, setSubAiTab] = useState<'captions' | 'logo'>('captions');

  // Caption generator states
  const [selectedAIProduct, setSelectedAIProduct] = useState<string>('general');
  const [selectedAITone, setSelectedAITone] = useState<'urgent' | 'casual' | 'funny' | 'bold' | 'discount'>('urgent');
  const [generatedCaptions, setGeneratedCaptions] = useState<Array<{ caption: string; headline: string }>>([]);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [activeCaptionIndex, setActiveCaptionIndex] = useState<number>(0);

  // Logo generator states
  const [logoStyle, setLogoStyle] = useState<'minimalist' | 'luxury' | 'playful' | 'cyber' | 'handcrafted'>('minimalist');
  const [isGeneratingLogo, setIsGeneratingLogo] = useState(false);
  const [generatedLogoUrl, setGeneratedLogoUrl] = useState<string | null>(null);
  const [logoError, setLogoError] = useState<string | null>(null);

  const handleGenerateAISocials = async () => {
    setIsGeneratingAI(true);
    setGeneratedCaptions([]);

    const selectedProducts =
      selectedAIProduct === 'general' ? products : products.filter(p => p.id === selectedAIProduct);

    try {
      const response = await fetch('/api/generate-captions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          shopName: shopConfig.name,
          slogan: shopConfig.slogan,
          niche: shopConfig.niche,
          phone: shopConfig.phone,
          products: selectedProducts,
          vibe: selectedAITone,
          currencySymbol: shopConfig.currencySymbol
        })
      });

      if (!response.ok) {
        throw new Error('Failed server-side AI generation');
      }

      const data = await response.json();
      if (data.captions && data.captions.length > 0) {
        const processed = data.captions.map((item: any) => ({
          headline: item.headline,
          caption: item.caption.replace(/\[Store Link\]|\[Link\]/gi, activeStoreLink)
        }));
        setGeneratedCaptions(processed);
        setActiveCaptionIndex(0);
      } else {
        throw new Error('Empty captions array received');
      }
    } catch (err) {
      console.warn('Falling back to local high-conversion status copywriting engine...', err);
      const prodName = selectedProducts[0] ? selectedProducts[0].title : 'our latest catalog collection';
      const prodPrice = selectedProducts[0]
        ? `${shopConfig.currencySymbol}${selectedProducts[0].price.toLocaleString()}`
        : '';

      const localFallbacks = [
        {
          headline: '💥 Exclusive Direct Catalog Drop',
          caption: `🔥 *HOT STOCK ALERT: ${prodName.toUpperCase()}* 🔥\n\nNo more "how much?" in my DMs! Click below to see all pictures, prices, and check out instantly on WhatsApp! 🛒\n\n🌐 *SHOP NOW:* ${activeStoreLink}\n\n📦 Fast dispatch nationwide!`
        },
        {
          headline: '✨ Pure Luxury Ordering Experience',
          caption: `✨ Treat yourself to *${prodName}* from ${shopConfig.name}! \n\nSkip the long chats. View our fully-loaded storefront, add to cart, and checkout in exactly 2 seconds. Single-tap magic! \n\n🔗 *ORDER HERE:* ${activeStoreLink}${prodPrice ? `\n\n💸 Price: ${prodPrice}` : ''}`
        },
        {
          headline: '📢 DM-Free Self Checkout',
          caption: `📢 Stop waiting hours for DM replies! 😤\n\nWe've set up a dynamic digital catalog with real-time checkout directly to our WhatsApp.\n\nBrowse *${prodName}* and order now:\n👉 ${activeStoreLink}`
        }
      ];
      setGeneratedCaptions(localFallbacks);
      setActiveCaptionIndex(0);
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleGenerateLogo = async () => {
    setIsGeneratingLogo(true);
    setLogoError(null);
    try {
      const response = await fetch('/api/generate-logo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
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

  return (
    <div className="space-y-6 animate-fadeIn" id="ai-magic-tab-view">
      {/* AI Studio Sub Tabs Selector */}
      <div className="flex bg-slate-100 p-1 rounded-xl max-w-xs transition-all">
        <button
          type="button"
          onClick={() => setSubAiTab('captions')}
          className={`flex-1 text-[10px] uppercase tracking-wider font-extrabold py-2 px-3 rounded-lg text-center cursor-pointer transition-all ${
            subAiTab === 'captions' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-400 hover:text-slate-600'
          }`}
          id="ai-subtab-captions"
        >
          📝 Captions
        </button>
        <button
          type="button"
          onClick={() => setSubAiTab('logo')}
          className={`flex-1 text-[10px] uppercase tracking-wider font-extrabold py-2 px-3 rounded-lg text-center cursor-pointer transition-all ${
            subAiTab === 'logo' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-400 hover:text-slate-600'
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
            <div className="lg:col-span-5 space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs" id="caption-params-form">
              <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5 uppercase tracking-wider pb-2 border-b border-slate-100">
                ⚙️ Caption Parameters
              </h3>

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
                    <option key={p.id} value={p.id}>
                      📦 {p.title} ({shopConfig.currencySymbol}
                      {p.price.toLocaleString()})
                    </option>
                  ))}
                </select>
              </div>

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
                        selectedAITone === tone.id ? 'bg-slate-900 border-slate-900 text-white shadow-xs' : tone.color
                      }`}
                    >
                      {tone.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                disabled={isGeneratingAI}
                onClick={handleGenerateAISocials}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-xs font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-emerald-600/10 active:scale-98"
              >
                <Sparkles className={`w-4 h-4 text-white ${isGeneratingAI ? 'animate-spin' : 'animate-pulse'}`} />
                {isGeneratingAI ? 'Writing copy with Gemini...' : 'Generate 3 Status Options'}
              </button>
            </div>

            {/* Right Column: Generative Outputs & Mock WhatsApp Preview */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs flex flex-col justify-between">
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
                              : 'bg-slate-50/40 border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center ${
                                activeCaptionIndex === idx ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'
                              }`}
                            >
                              {idx + 1}
                            </span>
                            <span className="text-[10px] font-extrabold uppercase truncate tracking-wider font-sans">
                              {opt.headline}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-500 line-clamp-2 mt-1.5 font-mono">{opt.caption}</p>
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
                    onClick={() => onCopyClipboard(generatedCaptions[activeCaptionIndex]?.caption || '')}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 text-xs rounded-xl cursor-pointer transition-all flex items-center justify-center gap-1.5 mt-4"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copy Option {activeCaptionIndex + 1} Content
                  </button>
                )}
              </div>

              {/* Simulated WhatsApp Status preview */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-slate-100 flex flex-col justify-between min-h-[300px] relative overflow-hidden shadow-md">
                <div>
                  <div className="flex items-center gap-2 border-b border-slate-800 pb-2 mb-3.5">
                    {shopConfig.logoUrl ? (
                      <img
                        src={shopConfig.logoUrl}
                        alt="Logo"
                        className="w-7 h-7 rounded-full object-cover border border-emerald-500 shadow-sm"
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
            <div className="lg:col-span-5 space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs" id="logo-params-form">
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
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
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
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-[10px] leading-relaxed font-medium">
                  ⚠️ {logoError}
                </div>
              )}
            </div>

            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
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
  );
}
