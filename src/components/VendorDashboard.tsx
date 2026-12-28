import React, { useEffect, useState } from 'react';
import { BillingCycle, Order, PlanTierId, Product, ShopConfig } from '../types';
import { ExternalLink, HelpCircle, Share2 } from 'lucide-react';
import { getPlanById } from '../data/pricingPlans';
import AIMagicTab from './dashboard/AIMagicTab';
import BillingTab from './dashboard/BillingTab';
import CatalogTab from './dashboard/CatalogTab';
import { TOUR_STEPS } from './dashboard/dashboardConstants';
import { ConfirmRequest, DashboardTab, ToastType } from './dashboard/dashboardTypes';
import OnboardingTourModal from './dashboard/OnboardingTourModal';
import OrdersTab from './dashboard/OrdersTab';
import OverviewTab from './dashboard/OverviewTab';
import PaystackModal from './dashboard/PaystackModal';
import ShareStoreModal from './dashboard/ShareStoreModal';
import ViralLaunchTab from './dashboard/ViralLaunchTab';

interface VendorDashboardProps {
  shopConfig: ShopConfig;
  setShopConfig: React.Dispatch<React.SetStateAction<ShopConfig>>;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  appTheme?: 'dark' | 'light';
}

export default function VendorDashboard({
  shopConfig,
  setShopConfig,
  products,
  setProducts,
  orders,
  setOrders,
  appTheme = 'light'
}: VendorDashboardProps) {
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');

  // Billing & Upgrade state
  const [activePlan, setActivePlan] = useState<PlanTierId>(shopConfig.planTier || 'free');
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [pendingUpgradePlan, setPendingUpgradePlan] = useState<PlanTierId | null>(null);
  const [showPaystackModal, setShowPaystackModal] = useState(false);

  const currentPlanConfig = getPlanById(activePlan);

  // Non-blocking toast & confirmation dialog state
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<ConfirmRequest | null>(null);

  const showToast = (message: string, type: ToastType = 'success') => {
    setToast({ message, type });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  // Branded shortened URL state (shared across Header, ShareModal, AIMagicTab, ViralLaunchTab)
  const [shortUrl, setShortUrl] = useState<string>('');
  const [shortDomain, setShortDomain] = useState<string>('wa.lnk');
  const [shortSlug, setShortSlug] = useState<string>(
    shopConfig.slug || shopConfig.name.toLowerCase().replace(/\s+/g, '')
  );
  const [isGeneratingShortUrl, setIsGeneratingShortUrl] = useState<boolean>(false);

  const activeStoreLink =
    shortUrl || `wa.store/${shopConfig.slug || shopConfig.name.toLowerCase().replace(/\s+/g, '-')}`;

  const handleGenerateShortUrl = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!shortSlug.trim()) {
      showToast('Please enter a custom slug!', 'error');
      return;
    }
    setIsGeneratingShortUrl(true);

    setTimeout(() => {
      const sanitizedSlug = shortSlug.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '-');
      const generatedLink = `${shortDomain}/${sanitizedSlug}`;
      setShortUrl(generatedLink);
      setIsGeneratingShortUrl(false);
      showToast(`Success! Branded short link is live: ${generatedLink}`, 'success');
    }, 1200);
  };

  // Share modal & onboarding tour state
  const [showShareModal, setShowShareModal] = useState(false);
  const [showTour, setShowTour] = useState(false);
  const [tourStep, setTourStep] = useState(0);

  const startTour = () => {
    setTourStep(0);
    setShowTour(true);
    setActiveTab('overview');
  };

  const handleNextTourStep = () => {
    if (tourStep < TOUR_STEPS.length - 1) {
      const nextStep = tourStep + 1;
      setTourStep(nextStep);
      setActiveTab(TOUR_STEPS[nextStep].tab);
    } else {
      setShowTour(false);
    }
  };

  const handlePrevTourStep = () => {
    if (tourStep > 0) {
      const prevStep = tourStep - 1;
      setTourStep(prevStep);
      setActiveTab(TOUR_STEPS[prevStep].tab);
    }
  };

  const handleSkipTour = () => {
    setShowTour(false);
    showToast("You can restart the Guided Onboarding Tour anytime via the 'Tour' button in the header.", 'info');
  };

  const handleCopyClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast('Formatted copy secured to clipboard! Share on WhatsApp status.', 'success');
  };

  const handlePaystackSimulation = (e: React.FormEvent) => {
    e.preventDefault();
    const targetId = pendingUpgradePlan || 'pro';
    const targetConfig = getPlanById(targetId);
    setShowPaystackModal(false);
    setActivePlan(targetId);
    setShopConfig(prev => ({ ...prev, planTier: targetId }));
    setPendingUpgradePlan(null);
    showToast(`Payment successful! You are now on the ${targetConfig.name} plan.`, 'success');
  };

  return (
    <div
      className={`bg-white border border-slate-100 rounded-2xl shadow-lg flex flex-col h-full overflow-hidden relative ${
        appTheme === 'dark' ? 'dashboard-dark' : ''
      }`}
      id="vendor-admin-dashboard"
    >
      {/* Toast Notification Banner */}
      {toast && (
        <div
          className={`fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:bottom-5 z-[60] sm:max-w-sm px-4 py-3 rounded-xl shadow-xl border text-xs font-semibold flex items-center gap-2.5 animate-fadeIn ${
            toast.type === 'error'
              ? 'bg-rose-950 text-rose-100 border-rose-800'
              : toast.type === 'info'
                ? 'bg-slate-900 text-slate-100 border-slate-700'
                : 'bg-emerald-950 text-emerald-100 border-emerald-800'
          }`}
        >
          <span className="flex-1">{toast.message}</span>
          <button
            onClick={() => setToast(null)}
            className="text-current opacity-70 hover:opacity-100 cursor-pointer font-bold px-1"
            aria-label="Dismiss notification"
          >
            ✕
          </button>
        </div>
      )}

      {/* Confirmation Dialog Modal */}
      {confirmDialog && (
        <div className="fixed inset-0 bg-black/65 backdrop-blur-xs z-[60] flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 max-w-sm w-full shadow-2xl space-y-4">
            <h3 className="text-sm font-bold text-slate-900">Confirm Action</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{confirmDialog.message}</p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setConfirmDialog(null)}
                className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  confirmDialog.onConfirm();
                  setConfirmDialog(null);
                }}
                className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white cursor-pointer"
              >
                {confirmDialog.confirmLabel || 'Confirm'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dashboard Top Navigation */}
      <div className="bg-slate-50 border-b border-slate-100 p-3.5 sm:p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-3.5 sm:gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-wider font-extrabold text-emerald-600">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            Merchant Control Room
          </div>
          <h2 className="text-base font-extrabold text-slate-800 font-sans tracking-tight mt-1 flex items-center gap-2">
            🛍️ {shopConfig.name} Portal
            <span
              className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full font-bold ${
                activePlan === 'premium'
                  ? 'bg-purple-100 text-purple-800'
                  : activePlan === 'pro'
                    ? 'bg-emerald-100 text-emerald-800'
                    : activePlan === 'basic'
                      ? 'bg-sky-100 text-sky-800'
                      : 'bg-slate-100 text-slate-700'
              }`}
            >
              {currentPlanConfig.shortLabel}
            </span>
          </h2>
          <div className="text-[11px] text-slate-500 mt-1 flex flex-wrap items-center gap-2">
            <span>Store Link:</span>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setShowShareModal(true);
              }}
              className="text-emerald-600 hover:text-emerald-700 underline font-mono font-bold flex items-center gap-1 bg-emerald-50/50 px-1.5 py-0.5 rounded border border-emerald-100"
              title="Click to simulate sharing this storefront"
            >
              {activeStoreLink}
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
            <button
              onClick={() => setShowShareModal(true)}
              className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 active:translate-y-[1px] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-xl transition-all cursor-pointer shadow-xs shadow-emerald-600/10"
              id="header-share-store-btn"
            >
              <Share2 className="w-3 h-3" />
              <span>Share Store</span>
            </button>
            <button
              onClick={startTour}
              className="inline-flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 active:translate-y-[1px] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-xl transition-all cursor-pointer shadow-xs shadow-indigo-600/10 animate-bounce"
              id="header-onboarding-tour-btn"
              title="Start guided onboarding walkthrough"
            >
              <HelpCircle className="w-3 h-3 text-indigo-200" />
              <span>💡 Tour</span>
            </button>
          </div>
        </div>

        {/* Action Menu */}
        <div className="flex gap-1.5 bg-slate-200/55 p-1 rounded-xl self-stretch sm:self-auto scrollbar-none max-w-full overflow-x-auto shrink-0">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all whitespace-nowrap shrink-0 ${
              activeTab === 'overview' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('inventory')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all whitespace-nowrap shrink-0 ${
              activeTab === 'inventory' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Catalog
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all relative whitespace-nowrap shrink-0 ${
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
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all whitespace-nowrap shrink-0 ${
              activeTab === 'ai_magic' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            💫 AI Copy
          </button>
          <button
            onClick={() => setActiveTab('viral_launch')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all whitespace-nowrap shrink-0 ${
              activeTab === 'viral_launch' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            🚀 Viral Launch
          </button>
          <button
            onClick={() => setActiveTab('billing')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all whitespace-nowrap shrink-0 ${
              activeTab === 'billing' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            💎 Pricing
          </button>
        </div>
      </div>

      {/* Main Body container */}
      <div className="flex-1 overflow-y-auto p-3.5 sm:p-5">
        {activeTab === 'overview' && (
          <OverviewTab
            shopConfig={shopConfig}
            products={products}
            orders={orders}
            activePlan={activePlan}
          />
        )}

        {activeTab === 'inventory' && (
          <CatalogTab
            shopConfig={shopConfig}
            products={products}
            setProducts={setProducts}
            activePlan={activePlan}
            onOpenUpgrade={() => setActiveTab('billing')}
            showToast={showToast}
            showConfirm={setConfirmDialog}
          />
        )}

        {activeTab === 'orders' && (
          <OrdersTab
            shopConfig={shopConfig}
            orders={orders}
            setOrders={setOrders}
            onCopyClipboard={handleCopyClipboard}
          />
        )}

        {activeTab === 'ai_magic' && (
          <AIMagicTab
            shopConfig={shopConfig}
            setShopConfig={setShopConfig}
            products={products}
            activeStoreLink={activeStoreLink}
            onCopyClipboard={handleCopyClipboard}
          />
        )}

        {activeTab === 'billing' && (
          <BillingTab
            shopConfig={shopConfig}
            activePlan={activePlan}
            billingCycle={billingCycle}
            setBillingCycle={setBillingCycle}
            onSelectUpgrade={(planId) => {
              setPendingUpgradePlan(planId);
              setShowPaystackModal(true);
            }}
            showToast={showToast}
          />
        )}

        {activeTab === 'viral_launch' && (
          <ViralLaunchTab
            shopConfig={shopConfig}
            activeStoreLink={activeStoreLink}
            shortUrl={shortUrl}
            shortDomain={shortDomain}
            setShortDomain={setShortDomain}
            shortSlug={shortSlug}
            setShortSlug={setShortSlug}
            isGeneratingShortUrl={isGeneratingShortUrl}
            onGenerateShortUrl={handleGenerateShortUrl}
            showToast={showToast}
            onCopyClipboard={handleCopyClipboard}
          />
        )}

        {/* Persistent WhatsApp Disclaimer Footer */}
        <div className="border-t border-slate-100 mt-12 pt-5 pb-2 text-center text-[9px] text-slate-400 font-sans max-w-2xl mx-auto space-y-1 select-none">
          <p className="font-semibold text-slate-500 uppercase tracking-wider text-[8px]">Legal Disclaimer</p>
          <p className="leading-relaxed">
            Wa.Store Builder is an independent tooling platform developed for catalog optimization. This application is not in any way affiliated with, authorized, sponsored, endorsed, or officially connected with WhatsApp LLC, Meta Platforms, Inc., or any of their affiliates or subsidiaries. WhatsApp and WhatsApp Business are trademarks of WhatsApp LLC.
          </p>
        </div>
      </div>

      {/* Modals */}
      <PaystackModal
        isOpen={showPaystackModal}
        shopConfig={shopConfig}
        targetPlan={pendingUpgradePlan ? getPlanById(pendingUpgradePlan) : null}
        billingCycle={billingCycle}
        onClose={() => {
          setShowPaystackModal(false);
          setPendingUpgradePlan(null);
        }}
        onSuccess={handlePaystackSimulation}
      />

      <ShareStoreModal
        isOpen={showShareModal}
        shopConfig={shopConfig}
        activeStoreLink={activeStoreLink}
        onClose={() => setShowShareModal(false)}
        showToast={showToast}
        onCopyClipboard={handleCopyClipboard}
      />

      <OnboardingTourModal
        isOpen={showTour}
        tourStep={tourStep}
        onSkip={handleSkipTour}
        onPrev={handlePrevTourStep}
        onNext={handleNextTourStep}
      />
    </div>
  );
}
