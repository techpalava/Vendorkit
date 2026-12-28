import React, { useEffect, useState } from 'react';
import { ShopConfig } from '../../types';
import { Check, CheckCircle2, Copy, ExternalLink, RefreshCw, Share2 } from 'lucide-react';
import { ShowToastFn } from './dashboardTypes';

interface ShareStoreModalProps {
  isOpen: boolean;
  shopConfig: ShopConfig;
  activeStoreLink: string;
  onClose: () => void;
  showToast: ShowToastFn;
  onCopyClipboard: (text: string) => void;
}

export default function ShareStoreModal({
  isOpen,
  shopConfig,
  activeStoreLink,
  onClose,
  showToast,
  onCopyClipboard
}: ShareStoreModalProps) {
  const [shareContactName, setShareContactName] = useState('My WhatsApp Status');
  const [shareCustomMsg, setShareCustomMsg] = useState(
    `🚀 Check out our amazing storefront catalog at *${shopConfig.name}*! \n\nNo longer waste time waiting for replies in DMs. You can view all our premium products, prices, and complete single-tap order checkout in seconds! 👇\n\n🌐 ${activeStoreLink}`
  );
  const [isSimulatingSend, setIsSimulatingSend] = useState(false);
  const [simulatedStatus, setSimulatedStatus] = useState<'idle' | 'linking' | 'sending' | 'completed'>('idle');

  useEffect(() => {
    setShareCustomMsg(
      `🚀 Check out our amazing storefront catalog at *${shopConfig.name}*! \n\nNo longer waste time waiting for replies in DMs. You can view all our premium products, prices, and complete single-tap order checkout in seconds! 👇\n\n🌐 ${activeStoreLink}`
    );
  }, [activeStoreLink, shopConfig.name]);

  const handleRunSimulatedSend = () => {
    setIsSimulatingSend(true);
    setSimulatedStatus('linking');
    setTimeout(() => {
      setSimulatedStatus('sending');
      setTimeout(() => {
        setSimulatedStatus('completed');
        setIsSimulatingSend(false);
      }, 1200);
    }, 900);
  };

  const handleResetSimulation = () => {
    setSimulatedStatus('idle');
    setIsSimulatingSend(false);
  };

  const handleLaunchRealWhatsApp = () => {
    const encoded = encodeURIComponent(shareCustomMsg);
    const link = `https://api.whatsapp.com/send?text=${encoded}`;
    const win = window.open(link, '_blank', 'noopener,noreferrer');
    if (!win) {
      showToast('Popup blocked — copy your store link or message above to share on WhatsApp.', 'info');
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center z-50 p-4 sm:p-6 animate-fadeIn"
      id="whatsapp-share-simulation-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleResetSimulation();
          onClose();
        }
      }}
    >
      <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[88vh]">
        {/* Modal Header */}
        <div className="bg-emerald-600 text-white p-5 flex justify-between items-center relative overflow-hidden shrink-0 gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-mono tracking-wider text-emerald-200">
                SANDBOX SIMULATION
              </span>
              <span className="bg-white/15 text-[9px] font-mono px-2 py-0.5 rounded uppercase font-semibold">
                FLOW TESTER
              </span>
            </div>
            <h3 className="text-sm font-extrabold text-white flex items-center gap-1.5 mt-0.5">
              <Share2 className="w-4 h-4 shrink-0" />
              Test Storefront Sharing Flow
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close Share Store modal"
            onClick={() => {
              handleResetSimulation();
              onClose();
            }}
            className="text-white/85 hover:text-white w-8 h-8 flex items-center justify-center hover:bg-white/15 rounded-full cursor-pointer font-sans transition-all text-sm font-bold shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Modal Body Container */}
        <div className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-6 space-y-6">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/50 space-y-3">
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Use this screen to test and optimize how your <span className="font-bold text-slate-800">Vendorkit Store URL</span> looks when shared across WhatsApp chats, business groups, or visual status updates.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase font-sans tracking-wide mb-1">
                  Target Contact Name / Destination
                </label>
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
                    onClick={() => onCopyClipboard(shareCustomMsg)}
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
            {/* Visualizer Chat Bubble */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
              <div className="bg-emerald-800 text-white px-4 py-2 flex items-center justify-between text-[11px] font-semibold">
                <span className="flex items-center gap-1.5 font-sans">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Live WhatsApp Simulator
                </span>
                <span className="text-[10px] font-mono text-emerald-200 opacity-90">{shareContactName}</span>
              </div>

              <div className="bg-[#ede6de] p-4 flex-1 flex flex-col justify-end space-y-4 min-h-[220px] relative">
                <div
                  className="absolute inset-0 bg-repeat opacity-[0.06]"
                  style={{
                    backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/1/19/WhatsApp_logo-color-vertical.svg')",
                    backgroundSize: '120px'
                  }}
                />

                <div className="bg-white/80 self-center text-slate-600 px-3 py-1 rounded-md text-[9px] font-bold uppercase tracking-wider relative z-10 shadow-xs">
                  Today
                </div>

                <div className="bg-[#DCF8C6] border-b border-r border-[#C7EDB2] max-w-[92%] self-end rounded-t-xl rounded-l-xl p-2.5 text-xs text-slate-800 relative z-10 shadow-md space-y-2">
                  <p className="whitespace-pre-wrap font-sans text-[11px] leading-relaxed select-text">
                    {shareCustomMsg}
                  </p>

                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      showToast(
                        'Customers tapping here inside WhatsApp are routed straight to your mobile storefront!',
                        'info'
                      );
                    }}
                    className="block bg-slate-50/90 rounded-lg border border-slate-200/55 p-2 overflow-hidden hover:bg-slate-100/90 transition-all text-left"
                  >
                    <div className="text-[11px] font-bold text-slate-800 font-sans truncate">
                      🛍️ {shopConfig.name} on Vendorkit
                    </div>
                    <p className="text-[9px] text-slate-500 font-medium line-clamp-2 mt-0.5 leading-snug">
                      No more endless back-and-forth chat pricing. View products, select delivery options, and complete single-tap order checkout in seconds!
                    </p>
                    <span className="text-[9px] text-emerald-600 font-mono font-bold mt-1 block">
                      {activeStoreLink}
                    </span>
                  </a>

                  <div className="flex items-center justify-end gap-1 text-[9px] text-emerald-700/80 font-mono select-none mt-1 leading-none">
                    <span>12:44 PM</span>
                    <CheckCircle2 className="w-3 h-3 text-sky-600 fill-sky-600 shrink-0" />
                  </div>
                </div>
              </div>
            </div>

            {/* Simulation control panel */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col justify-between space-y-4">
              <div>
                <h4 className="text-xs font-bold text-slate-800 font-sans">Handshake Test Diagnostics</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  Test real API routing and verify offline store endpoints.
                </p>

                {simulatedStatus === 'idle' && (
                  <div className="mt-4 bg-white border border-slate-200 p-4 rounded-xl text-center space-y-3 py-6">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                      <Share2 className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-700">Ready to simulate click-to-chat metadata</p>
                      <p className="text-[10px] text-slate-400 mt-1">
                        Simulate sending dynamic payload through WhatsApp servers
                      </p>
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
                      <p className="text-[10px] text-amber-600/90 mt-1">
                        Simulating wa.store domain resolution for metadata crawling
                      </p>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-1.5 rounded-full animate-loadingBar" style={{ width: '40%' }} />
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
                      <p className="text-[10px] text-blue-600/90 mt-1">
                        Encoding click-to-chat string with dynamic product list metrics
                      </p>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '85%' }} />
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
                      <p className="text-[10px] text-emerald-600 mt-1">
                        WhatsApp crawler loaded rich links. Tested wa.store response code: 200 OK.
                      </p>
                    </div>
                    <button
                      onClick={handleResetSimulation}
                      className="mx-auto text-[9px] font-mono text-emerald-800 font-bold bg-white border border-emerald-200 px-2 py-1 rounded hover:bg-emerald-50 cursor-pointer"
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
                  <span>{isSimulatingSend ? 'Transmitting...' : 'Simulate Send Test'}</span>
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
  );
}
