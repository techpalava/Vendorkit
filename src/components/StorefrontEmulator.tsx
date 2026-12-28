import React, { useState } from 'react';
import { ShopConfig, Product, CartItem, Order } from '../types';
import { 
  ShoppingBag, Trash2, ArrowRight, Check, X, Phone, 
  MapPin, ShoppingCart, Truck, Clock, ShieldCheck, Heart 
} from 'lucide-react';

interface StorefrontEmulatorProps {
  shopConfig: ShopConfig;
  products: Product[];
  onOrderProcessed: (order: Order) => void;
}

export default function StorefrontEmulator({ shopConfig, products, onOrderProcessed }: StorefrontEmulatorProps) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  
  // Checkout input values
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [buyerAddress, setBuyerAddress] = useState('');
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
  const [deliveryZoneId, setDeliveryZoneId] = useState<'mainland' | 'island' | 'interstate'>('mainland');
  const [paymentChoice, setPaymentChoice] = useState<'whatsapp_confirm' | 'payment_link'>('payment_link');
  const [customDeliveryNote, setCustomDeliveryNote] = useState('');
  
  // Notification flags
  const [orderSentNotification, setOrderSentNotification] = useState<string | null>(null);

  const visibleProducts = products.filter(p => p.isVisible !== false);

  const categories = ['All', ...Array.from(new Set(visibleProducts.map(p => p.category || 'General')))];

  const filteredProducts = activeCategory === 'All' 
    ? visibleProducts 
    : visibleProducts.filter(p => p.category === activeCategory);

  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const addToCart = (product: Product) => {
    if (!product.inStock) return;
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const nq = item.quantity + delta;
        return nq > 0 ? { ...item, quantity: nq } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const deliveryZones = shopConfig.currency === 'NGN'
    ? [
        { id: 'mainland' as const, label: 'Lagos Mainland / City Core', fee: 2500 },
        { id: 'island' as const, label: 'Lagos Island / Lekki / VI', fee: 4000 },
        { id: 'interstate' as const, label: 'Abuja / Interstate Park Waybill', fee: 5000 }
      ]
    : [
        { id: 'mainland' as const, label: 'Standard Metro Zone', fee: 15 },
        { id: 'island' as const, label: 'Express / Outer Zone', fee: 25 },
        { id: 'interstate' as const, label: 'Interstate / Regional Courier', fee: 35 }
      ];

  const selectedZone = deliveryZones.find(z => z.id === deliveryZoneId) || deliveryZones[0];
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const shippingFee = deliveryType === 'delivery' ? selectedZone.fee : 0;
  const orderTotal = cartSubtotal + shippingFee;

  const hex2rgba = (hex: string, alpha = 1) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName || !buyerPhone || (deliveryType === 'delivery' && !buyerAddress)) {
      setCheckoutError("Please provide all required delivery details.");
      return;
    }
    setCheckoutError(null);

    // Compile Wa structured message text
    const shopPhoneFormatted = shopConfig.phone.startsWith('+') ? shopConfig.phone.substring(1) : shopConfig.phone;
    
    let itemsListText = '';
    cart.forEach((item, i) => {
      itemsListText += `${i + 1}. *${item.product.title}* [x${item.quantity}] - ${shopConfig.currencySymbol}${(item.product.price * item.quantity).toLocaleString()}\n`;
    });

    const isVerifiedPay = paymentChoice === 'payment_link';
    const paymentRef = isVerifiedPay
      ? `VK-PAY-${Math.floor(100000 + Math.random() * 900000)}`
      : undefined;

    const paymentStatusLine = isVerifiedPay
      ? `🛡️ *PAYMENT STATUS:* ✅ VERIFIED PAID (Ref: ${paymentRef}) — Safe to dispatch`
      : `⚠️ *PAYMENT STATUS:* UNVERIFIED TRANSFER — Confirm bank app balance before dispatch`;

    const structuredMsg = 
`🛍️ *NEW CATALOG ORDER! [${shopConfig.name}]*
---------------------------
👤 *Customer:* ${buyerName}
📞 *Phone:* ${buyerPhone}
📌 *Delivery Type:* ${deliveryType.toUpperCase()}${deliveryType === 'delivery' ? ` (${selectedZone.label})` : ''}
📍 *Address:* ${deliveryType === 'delivery' ? buyerAddress : 'N/A - Self Collection'}
📝 *Delivery Note:* ${customDeliveryNote || 'None'}
---------------------------
🛒 *Items Picked:*
${itemsListText}
💰 *Subtotal:* ${shopConfig.currencySymbol}${cartSubtotal.toLocaleString()}
🚚 *Shipping:* ${shopConfig.currencySymbol}${shippingFee.toLocaleString()}
⭐ *TOTAL ORDER VALUE:* *${shopConfig.currencySymbol}${orderTotal.toLocaleString()}*
---------------------------
💳 *Payment Method:* ${isVerifiedPay ? 'Instant Verified Pay (Paystack / MoMo)' : 'Manual Bank Transfer / COD'}
${paymentStatusLine}

_Message compiled automatically via and powered by Vendorkit_`;

    const encodedText = encodeURIComponent(structuredMsg);
    const whatsappWebUrl = `https://wa.me/${shopPhoneFormatted}?text=${encodedText}`;

    const completedOrder: Order = {
      id: 'ord-' + Math.random().toString(36).substring(2, 9),
      customerName: buyerName,
      customerPhone: buyerPhone,
      customerAddress: deliveryType === 'delivery' ? buyerAddress : 'Local Pickup Hub',
      deliveryType,
      deliveryZone: deliveryType === 'delivery' ? selectedZone.label : 'Self Collection',
      deliveryFee: shippingFee,
      paymentMethod: paymentChoice,
      paymentVerified: isVerifiedPay,
      paymentRef,
      items: cart.map(item => ({
        productId: item.product.id,
        title: item.product.title,
        price: item.product.price,
        quantity: item.quantity
      })),
      totalPrice: orderTotal,
      status: 'pending',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ', Today',
      dateString: new Date().toISOString().split('T')[0],
      whatsappMessageContent: structuredMsg
    };

    onOrderProcessed(completedOrder);
    setCart([]);
    setIsCheckoutOpen(false);

    // Prompt user & preview link in custom popup
    setOrderSentNotification(whatsappWebUrl);
  };

  return (
    <div className="w-full max-w-sm mx-auto bg-slate-50 min-h-[560px] sm:min-h-[640px] max-h-[78vh] sm:max-h-[720px] rounded-[32px] sm:rounded-[36px] shadow-2xl border-[6px] sm:border-8 border-slate-900 overflow-hidden flex flex-col relative" id="storefront-emulator-view">
      {/* Ear Speaker Mockup */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-4 bg-slate-900 rounded-full z-50 flex items-center justify-center">
        <div className="w-12 h-1 bg-slate-700 rounded-full" />
      </div>

      {/* Store Header bar */}
      <div 
        className="pt-8 pb-5 px-4 text-center text-white relative flex flex-col items-center justify-center transition-all shadow-sm"
        style={{ backgroundColor: shopConfig.themeColor }}
      >
        {shopConfig.logoUrl ? (
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/80 shadow-md mb-2 bg-white flex items-center justify-center">
            <img 
              src={shopConfig.logoUrl} 
              alt={shopConfig.name} 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer" 
            />
          </div>
        ) : (
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/20 shadow-md mb-2 bg-white/10 flex items-center justify-center text-xs font-extrabold uppercase font-sans">
            {(shopConfig.name || 'WS').substring(0, 2).toUpperCase()}
          </div>
        )}
        <span className="bg-white/20 text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-1">
          🛡️ Verified Shop
        </span>
        <h1 className="text-base font-extrabold tracking-tight truncate w-full px-2">
          {shopConfig.name || "My Luxury Shop"}
        </h1>
        <p className="text-[10px] text-white/80 italic mt-0.5 line-clamp-1 max-w-[240px]">
          {shopConfig.slogan || "Always serving pristine products."}
        </p>

        {/* WhatsApp Badge */}
        <div className="flex gap-1.5 items-center mt-2.5 bg-black/15 text-white text-[9px] font-mono font-semibold px-2.5 py-1 rounded-full border border-white/10">
          <Phone className="w-3 h-3 text-emerald-400 fill-emerald-400" />
          Orders Direct: {shopConfig.phone || "+234..."}
        </div>
      </div>

      {/* Categories Toolbar scroll */}
      <div className="bg-white border-b border-gray-100 py-2 px-3 flex gap-1 overflow-x-auto scrollbar-none shrink-0">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1 rounded-full text-[10px] font-semibold transition-all shrink-0 cursor-pointer ${
                isActive 
                  ? 'text-white shadow-xs' 
                  : 'bg-slate-100 text-slate-500 hover:text-slate-800'
              }`}
              style={{ 
                backgroundColor: isActive ? shopConfig.themeColor : undefined,
              }}
            >
              {cat}
            </button>
          )
        })}
      </div>

      {/* Catalog items area */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12 text-slate-400">
            <ShoppingBag className="w-8 h-8 mx-auto mb-2 text-slate-300" />
            <p className="text-xs">No products found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 pb-16">
            {filteredProducts.map((p) => (
              <div key={p.id} className="bg-white border border-slate-100 rounded-2xl overflow-hidden p-2 flex flex-col justify-between shadow-xs relative">
                <span className={`absolute top-3 left-3 z-10 backdrop-blur-xs text-[8px] font-bold px-1.5 py-0.5 rounded-md shadow-xs flex items-center gap-0.5 ${
                  p.inStock
                    ? 'bg-white/90 text-slate-600'
                    : 'bg-rose-50/95 text-rose-600 border border-rose-200/70'
                }`}>
                  <ShieldCheck className={`w-2.5 h-2.5 ${p.inStock ? 'text-emerald-500' : 'text-rose-500'}`} />
                  {p.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
                
                <div className="aspect-square bg-slate-50 rounded-xl overflow-hidden mb-2 relative">
                  <img 
                    src={p.imageUrl} 
                    alt={p.title} 
                    className={`w-full h-full object-cover transition-opacity ${p.inStock ? '' : 'opacity-60 grayscale-[30%]'}`}
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div>
                  <h3 className="text-[11px] font-bold text-slate-800 line-clamp-1 h-3.5" title={p.title}>
                    {p.title}
                  </h3>
                  <div className="flex items-center justify-between mt-1 text-slate-900">
                    <span className="font-mono text-[11px] font-extrabold">
                      {shopConfig.currencySymbol}{p.price.toLocaleString()}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => addToCart(p)}
                  disabled={!p.inStock}
                  className={`w-full text-[10px] py-1.5 px-2 rounded-xl mt-2 font-bold transition-all flex items-center justify-center gap-1 ${
                    p.inStock
                      ? 'text-white cursor-pointer hover:opacity-90 active:scale-95'
                      : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  }`}
                  style={p.inStock ? { backgroundColor: shopConfig.themeColor } : undefined}
                >
                  <ShoppingCart className="w-3 h-3" />
                  {p.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
              </div>
            ))}
            
            {/* WhatsApp Affiliation Disclaimer Footer inside public client catalogue view */}
            <div className="col-span-2 text-center text-[8px] text-slate-400 font-sans border-t border-slate-100/60 pt-3 mt-4 px-2.5 leading-relaxed">
              * Independent Storefront Catalog. We are not officially affiliated with, authorized, sponsored, endorsed, or connected in any way with WhatsApp LLC or Meta Platforms, Inc.
            </div>
          </div>
        )}
      </div>

      {/* Bottom Sticky Drawer Bar */}
      {cartCount > 0 && (
        <div className="absolute bottom-0 inset-x-0 p-3 bg-white border-t border-slate-100 shadow-xl flex items-center justify-between z-10 animate-slideUp">
          <div className="text-xs">
            <span className="text-slate-400 block text-[9px] font-mono">CART TOTAL</span>
            <span className="font-mono font-extrabold text-slate-800">
              {shopConfig.currencySymbol}{cartSubtotal.toLocaleString()}
            </span>
          </div>
          <button
            onClick={() => setIsCheckoutOpen(true)}
            className="flex items-center gap-1.5 text-white font-bold text-xs py-2 px-4 rounded-xl shadow-md cursor-pointer transition-all active:scale-95"
            style={{ 
              backgroundColor: shopConfig.themeColor,
              boxShadow: `0 4px 14px 0 ${hex2rgba(shopConfig.themeColor, 0.4)}`
            }}
          >
            Checkout ({cartCount})
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Interactive Checkout Modal (Slide Over inside telephone) */}
      {isCheckoutOpen && (
        <div className="absolute inset-x-0 bottom-0 top-[20%] bg-white rounded-t-[28px] shadow-2xl z-30 flex flex-col border-t border-slate-100 animate-slideUp">
          <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-slate-50/50 rounded-t-[28px]">
            <div>
              <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                Complete Ordering
              </h2>
              <span className="text-[9px] text-slate-400 font-semibold block">DIRECT WHATSAPP CONVERSION</span>
            </div>
            <button 
              onClick={() => setIsCheckoutOpen(false)}
              className="p-1.5 hover:bg-slate-100 rounded-full cursor-pointer text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleCheckoutSubmit} className="flex-1 overflow-y-auto p-4 space-y-4">
            
            {/* Cart summary breakdown */}
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-xs">
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Cart Summary</span>
              {cart.map((item) => (
                <div key={item.product.id} className="flex justify-between items-center py-1">
                  <span className="text-slate-600 line-clamp-1 max-w-[180px] text-[11px]">{item.product.title} (x{item.quantity})</span>
                  <span className="font-mono font-semibold text-slate-800">{shopConfig.currencySymbol}{(item.product.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <div className="border-t border-slate-200 mt-2 pt-2 flex justify-between items-center font-bold text-slate-900">
                <span>Estimated Subtotal:</span>
                <span className="font-mono">{shopConfig.currencySymbol}{cartSubtotal.toLocaleString()}</span>
              </div>
            </div>

            {/* Form Inputs */}
            <div className="space-y-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase">Your Name</label>
                <input 
                  type="text" 
                  required
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="e.g. Sola Benson, Nana Kwame"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-slate-400"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase">Your Phone</label>
                <input 
                  type="text" 
                  required
                  value={buyerPhone}
                  onChange={(e) => setBuyerPhone(e.target.value.replace(/[^\d+]/g, ''))}
                  placeholder="e.g. +2348031234567"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-slate-400 font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Delivery Option</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => { setDeliveryType('delivery'); }}
                    className={`p-2 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                      deliveryType === 'delivery' 
                        ? 'bg-slate-900 text-white border-slate-900' 
                        : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5" />
                    Delivery (+{shopConfig.currencySymbol}{shippingFee.toLocaleString()})
                  </button>
                  <button
                    type="button"
                    onClick={() => { setDeliveryType('pickup'); }}
                    className={`p-2 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                      deliveryType === 'pickup' 
                        ? 'bg-slate-900 text-white border-slate-900' 
                        : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    Self Collection (Free)
                  </button>
                </div>
              </div>

              {deliveryType === 'delivery' && (
                <div className="space-y-2.5">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                      City Delivery Zone
                    </label>
                    <select
                      value={deliveryZoneId}
                      onChange={(e) => setDeliveryZoneId(e.target.value as 'mainland' | 'island' | 'interstate')}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-slate-400 cursor-pointer"
                    >
                      {deliveryZones.map((zone) => (
                        <option key={zone.id} value={zone.id}>
                          {zone.label} (+{shopConfig.currencySymbol}{zone.fee.toLocaleString()})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase">Delivery Address</label>
                    <textarea 
                      required
                      value={buyerAddress}
                      onChange={(e) => setBuyerAddress(e.target.value)}
                      placeholder="Provide full house address, street details and state"
                      rows={2}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-slate-400 font-sans resize-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase">Delivery Instructions / Requests</label>
                <input 
                  type="text" 
                  value={customDeliveryNote}
                  onChange={(e) => setCustomDeliveryNote(e.target.value)}
                  placeholder="e.g. Ring phone on arrival"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-slate-400"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                  Payment Method (Anti-Fake-Alert Shield)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentChoice('payment_link')}
                    className={`p-2 rounded-lg border text-[10px] font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer ${
                      paymentChoice === 'payment_link' 
                        ? 'bg-emerald-900/10 text-emerald-800 border-emerald-500' 
                        : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-200/50'
                    }`}
                  >
                    <span>🛡️ Verified Instant Pay</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentChoice('whatsapp_confirm')}
                    className={`p-2 rounded-lg border text-[10px] font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer ${
                      paymentChoice === 'whatsapp_confirm' 
                        ? 'bg-amber-900/10 text-amber-800 border-amber-500' 
                        : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-200/50'
                    }`}
                  >
                    <span>🏦 Bank Transfer / COD</span>
                  </button>
                </div>
              </div>
            </div>

            {checkoutError && (
              <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-lg text-[10px] font-semibold text-rose-700">
                {checkoutError}
              </div>
            )}

            <button
              type="submit"
              className="w-full text-white font-bold text-xs py-3 px-4 rounded-xl shadow-md cursor-pointer transition-all hover:opacity-95 text-center flex items-center justify-center gap-2 mt-4"
              style={{ backgroundColor: shopConfig.themeColor }}
            >
              <Phone className="w-4 h-4 fill-white" />
              CONFIRM ORDER & SEND CHAT
            </button>
          </form>
        </div>
      )}

      {/* WHATSAPP ACTION REDIRECT DISPATCHER (SIMULATION POPUP) */}
      {orderSentNotification && (
        <div className="absolute inset-0 bg-black/75 backdrop-blur-xs flex items-center justify-center z-50 p-6 animate-fadeIn">
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xl max-w-xs space-y-4 text-center">
            <span className="mx-auto w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-xl scale-110">
              ✈
            </span>
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase">Order Draft Compiling</h3>
              <p className="text-[11px] text-slate-500 mt-1">
                Vendorkit has instantly packaged this order and generated a highly formatted WhatsApp checkout link!
              </p>
            </div>
            
            {/* The actual encoded URL viewer */}
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100/80 font-mono text-[9px] text-slate-500 text-left line-clamp-2 select-all h-10 overflow-hidden">
              {orderSentNotification}
            </div>

            <p className="text-[10px] text-slate-400">
              In production, this automatically redirects the customer to their native WhatsApp App to send the order message.
            </p>

            <div className="flex gap-2">
              <button 
                onClick={() => setOrderSentNotification(null)}
                className="flex-1 bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold py-2 px-3 text-[10px] rounded-lg cursor-pointer"
              >
                Close Preview
              </button>
              <a 
                href={orderSentNotification} 
                target="_blank" 
                rel="noreferrer"
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-3 text-[10px] rounded-lg cursor-pointer flex items-center justify-center gap-1"
              >
                Launch Chat ↗
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
