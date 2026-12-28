import React, { useState } from 'react';
import { Order, ShopConfig } from '../../types';
import { Copy, Download, FolderKanban, MessageCircle } from 'lucide-react';
import { exportOrdersCSV } from './csvExporters';

interface OrdersTabProps {
  shopConfig: ShopConfig;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  onCopyClipboard: (text: string) => void;
}

export default function OrdersTab({
  shopConfig,
  orders,
  setOrders,
  onCopyClipboard
}: OrdersTabProps) {
  const [orderStatusFilter, setOrderStatusFilter] = useState<
    'all' | 'pending' | 'confirmed' | 'dispatched' | 'completed' | 'cancelled'
  >('all');
  const [orderStartDate, setOrderStartDate] = useState<string>('');
  const [orderEndDate, setOrderEndDate] = useState<string>('');
  const [orderPresetRange, setOrderPresetRange] = useState<
    'all' | 'today' | 'week' | 'month' | 'last_month' | '30days' | 'custom'
  >('all');

  const handleUpdateOrderStatus = (
    orderId: string,
    status: 'pending' | 'confirmed' | 'dispatched' | 'completed' | 'cancelled'
  ) => {
    setOrders(prev => prev.map(o => (o.id === orderId ? { ...o, status } : o)));
  };

  const handleTogglePaymentVerified = (orderId: string) => {
    setOrders(prev =>
      prev.map(o => {
        if (o.id !== orderId) return o;
        const nextVerified = !o.paymentVerified;
        return {
          ...o,
          paymentVerified: nextVerified,
          paymentRef: nextVerified ? o.paymentRef || `VK-MAN-${Math.floor(100000 + Math.random() * 900000)}` : o.paymentRef
        };
      })
    );
  };

  const handleOrderPresetChange = (
    preset: 'all' | 'today' | 'week' | 'month' | 'last_month' | '30days' | 'custom',
    customStart?: string,
    customEnd?: string
  ) => {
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
      const d = new Date();
      const day = d.getDay();
      const diff = d.getDate() - day + (day === 0 ? -6 : 1);
      const monday = new Date(d.setDate(diff));
      setOrderStartDate(monday.toISOString().split('T')[0]);
      setOrderEndDate(todayStr);
    } else if (preset === 'month') {
      const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
      setOrderStartDate(firstDay.toISOString().split('T')[0]);
      setOrderEndDate(todayStr);
    } else if (preset === 'last_month') {
      const firstDayLastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
      const lastDayLastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      setOrderStartDate(firstDayLastMonth.toISOString().split('T')[0]);
      setOrderEndDate(lastDayLastMonth.toISOString().split('T')[0]);
    } else if (preset === '30days') {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      setOrderStartDate(thirtyDaysAgo.toISOString().split('T')[0]);
      setOrderEndDate(todayStr);
    } else if (preset === 'custom') {
      if (customStart !== undefined) setOrderStartDate(customStart);
      if (customEnd !== undefined) setOrderEndDate(customEnd);
    }
  };

  const handleExportOrders = () => {
    exportOrdersCSV(shopConfig, orders);
  };

  return (
    <div className="space-y-4 animate-fadeIn">
      <div className="flex justify-between items-center p-3 bg-slate-50 border border-slate-100 rounded-xl">
        <div>
          <h3 className="text-xs font-bold text-slate-800">Inbound Active Inquiries</h3>
          <p className="text-[10px] text-slate-400">
            Order templates generated from consumers inside the mobile preview
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportOrders}
            className="flex items-center gap-1.5 text-[10px] font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 transition-all cursor-pointer shadow-2xs hover:text-slate-900"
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
      <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3.5">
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
              className="text-[10px] text-rose-600 hover:text-rose-700 font-bold uppercase tracking-wider hover:underline flex items-center gap-1 cursor-pointer font-sans"
            >
              Reset Filters ✕
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Status selector */}
          <div className="md:col-span-6 space-y-1.5">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Status Filter
            </label>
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
                  {st === 'all'
                    ? '📁 All'
                    : st === 'pending'
                      ? '⏳ Pending'
                      : st === 'completed'
                        ? '✓ Completed'
                        : st === 'cancelled'
                          ? '✕ Cancelled'
                          : st}
                </button>
              ))}
            </div>
          </div>

          {/* From Date selector */}
          <div className="md:col-span-3 space-y-1.5">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Created After
            </label>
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
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Created Before
            </label>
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
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Quick Date Presets
          </label>
          <div className="flex flex-wrap gap-1.5">
            {(['all', 'today', 'week', 'month', 'last_month', '30days'] as const).map((preset) => {
              const label =
                preset === 'all'
                  ? '📁 All Time'
                  : preset === 'today'
                    ? '📅 Today'
                    : preset === 'week'
                      ? '📅 This Week'
                      : preset === 'month'
                        ? '📅 This Month'
                        : preset === 'last_month'
                          ? '📅 Last Month'
                          : '📅 Last 30 Days';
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
          const completedPeriodValue = rangeFilteredOrders
            .filter(o => o.status === 'completed')
            .reduce((sum, o) => sum + o.totalPrice, 0);
          const pendingPeriodValue = rangeFilteredOrders
            .filter(o => o.status !== 'completed' && o.status !== 'cancelled')
            .reduce((sum, o) => sum + o.totalPrice, 0);

          return (
            <div className="pt-3.5 border-t border-slate-200/50 space-y-2" id="filtered-period-analytics-panel">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-mono tracking-widest font-extrabold text-slate-500">
                  📈 {orderPresetRange === 'all' ? 'All Time' : 'Selected Period'} Performance Summary
                </span>
                <span className="text-[9px] text-slate-400 font-mono">
                  {orderStartDate || 'Earliest'} to {orderEndDate || 'Latest'}
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="bg-white border border-slate-200/60 rounded-xl p-3 shadow-2xs flex flex-col justify-between">
                  <span className="text-[9px] font-semibold text-slate-400 uppercase">Period Inquiries</span>
                  <span className="text-sm font-mono font-extrabold text-slate-800 block mt-1">
                    {rangeFilteredOrders.length} order{rangeFilteredOrders.length !== 1 ? 's' : ''}
                  </span>
                </div>

                <div className="bg-white border border-slate-200/60 rounded-xl p-3 shadow-2xs flex flex-col justify-between">
                  <span className="text-[9px] font-semibold text-slate-400 uppercase">Total Est. Value</span>
                  <span className="text-sm font-mono font-extrabold text-slate-800 block mt-1">
                    {shopConfig.currencySymbol}
                    {totalPeriodValue.toLocaleString()}
                  </span>
                </div>

                <div className="bg-white border border-slate-200/60 rounded-xl p-3 shadow-2xs flex flex-col justify-between bg-emerald-50/5 border-emerald-100/50">
                  <span className="text-[9px] font-semibold text-emerald-700 uppercase">Completed Sales</span>
                  <span className="text-sm font-mono font-extrabold text-emerald-600 block mt-1">
                    {shopConfig.currencySymbol}
                    {completedPeriodValue.toLocaleString()}
                  </span>
                </div>

                <div className="bg-white border border-slate-200/60 rounded-xl p-3 shadow-2xs flex flex-col justify-between bg-amber-50/5 border-amber-100/50">
                  <span className="text-[9px] font-semibold text-amber-700 uppercase font-sans">
                    Awaiting / Pending
                  </span>
                  <span className="text-sm font-mono font-extrabold text-amber-600 block mt-1">
                    {shopConfig.currencySymbol}
                    {pendingPeriodValue.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          );
        })()}
      </div>

      {(() => {
        const filteredOrders = orders.filter((o) => {
          if (orderStatusFilter !== 'all' && o.status !== orderStatusFilter) {
            return false;
          }

          if (orderStartDate || orderEndDate) {
            const orderDate = o.dateString || new Date().toISOString().split('T')[0];
            if (orderStartDate && orderDate < orderStartDate) return false;
            if (orderEndDate && orderDate > orderEndDate) return false;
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
              <div
                key={o.id}
                className="bg-white border border-slate-100 rounded-2xl p-4 shadow-xs relative flex flex-col justify-between"
              >
                <span className="absolute top-4 right-4 font-mono text-[9px] text-slate-400 font-semibold">
                  {o.timestamp} {o.dateString && `(${o.dateString})`}
                </span>

                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-[10px] text-slate-400 font-bold">
                      ID: {o.id.toUpperCase()}
                    </span>
                    <span
                      className={`text-[9px] px-2 py-0.5 rounded font-mono font-bold uppercase ${
                        o.status === 'pending'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : o.status === 'confirmed'
                            ? 'bg-indigo-600 text-white border border-indigo-700 shadow-xs'
                            : o.status === 'dispatched'
                              ? 'bg-blue-50 text-blue-700 border border-blue-200'
                              : o.status === 'completed'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}
                    >
                      {o.status === 'confirmed' ? 'READY TO PROCESS' : o.status.toUpperCase()}
                    </span>
                    <span
                      className={`text-[8.5px] px-2 py-0.5 rounded font-mono font-bold uppercase ${
                        o.paymentVerified
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {o.paymentVerified ? '✅ VERIFIED PAID' : '⚠️ UNVERIFIED TRANSFER'}
                    </span>
                  </div>

                  <div className="mt-2.5">
                    <h4 className="font-extrabold text-xs text-slate-800">{o.customerName}</h4>
                    <p className="text-[10px] text-slate-500 font-mono mt-0.5">{o.customerPhone}</p>
                    <p className="text-[10px] text-slate-600 italic font-mono mt-1 max-w-full truncate bg-slate-50 px-2 py-1 rounded md:max-w-xs">
                      📍 {o.customerAddress}{o.deliveryZone ? ` • ${o.deliveryZone}` : ''}
                    </p>
                  </div>

                  <div className="my-3 border-y border-dashed border-slate-200 py-2 space-y-1.5 text-[10px]">
                    {o.items.map((item, index) => (
                      <div key={index} className="flex justify-between text-slate-700">
                        <span>
                          {item.title} (x{item.quantity})
                        </span>
                        <span className="font-mono">
                          {shopConfig.currencySymbol}
                          {item.price.toLocaleString()}
                        </span>
                      </div>
                    ))}
                    <div className="flex justify-between font-bold text-slate-900 pt-1 text-xs font-mono">
                      <span>TOTAL VALUE:</span>
                      <span>
                        {shopConfig.currencySymbol}
                        {o.totalPrice.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mt-2">
                  <div className="flex flex-wrap gap-1">
                    <button
                      onClick={() => handleUpdateOrderStatus(o.id, 'confirmed')}
                      className={`flex-1 text-[9px] py-1 font-bold rounded-lg cursor-pointer transition-all ${
                        o.status === 'confirmed'
                          ? 'bg-indigo-600 text-white border border-indigo-700'
                          : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-100'
                      }`}
                    >
                      Ready to Process
                    </button>
                    <button
                      onClick={() => handleUpdateOrderStatus(o.id, 'dispatched')}
                      className={`flex-1 text-[9px] py-1 font-bold rounded-lg cursor-pointer transition-all ${
                        o.status === 'dispatched'
                          ? 'bg-blue-600 text-white border border-blue-700'
                          : 'bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-100'
                      }`}
                    >
                      Dispatch
                    </button>
                    <button
                      onClick={() => handleUpdateOrderStatus(o.id, 'completed')}
                      className={`flex-1 text-[9px] py-1 font-bold rounded-lg cursor-pointer transition-all ${
                        o.status === 'completed'
                          ? 'bg-emerald-600 text-white border border-emerald-700'
                          : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-100'
                      }`}
                    >
                      Complete
                    </button>
                    <button
                      onClick={() => handleUpdateOrderStatus(o.id, 'cancelled')}
                      className={`flex-1 text-[9px] py-1 font-bold rounded-lg cursor-pointer transition-all ${
                        o.status === 'cancelled'
                          ? 'bg-rose-600 text-white border border-rose-700'
                          : 'bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-100'
                      }`}
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    {!o.paymentVerified && (
                      <button
                        type="button"
                        onClick={() => handleTogglePaymentVerified(o.id)}
                        className="w-full text-[10px] py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer font-sans"
                      >
                        🛡️ Mark Bank Transfer Verified (Safe to Dispatch)
                      </button>
                    )}

                    {(o.status === 'confirmed' || o.status === 'dispatched') && (
                      <button
                        type="button"
                        onClick={() => {
                          const riderPacket = `🛵 *DISPATCH RIDER PACKET* [${shopConfig.name}]\n\n*Order ID:* #${o.id.toUpperCase()}\n*Pickup From:* ${shopConfig.name} (${shopConfig.phone})\n*Deliver To:* ${o.customerName}\n📞 *Customer Phone:* ${o.customerPhone}\n📍 *Drop-off Address:* ${o.customerAddress}${o.deliveryZone ? ` (${o.deliveryZone})` : ''}\n\n*Items:*\n${o.items.map(i => `• ${i.title} x${i.quantity}`).join('\n')}\n\n💰 *Collection Rule:* ${o.paymentVerified ? '✅ PREPAID & VERIFIED — DO NOT COLLECT CASH' : `COLLECT ${shopConfig.currencySymbol}${o.totalPrice.toLocaleString()} ON DELIVERY`}`;
                          onCopyClipboard(riderPacket);
                        }}
                        className="w-full text-[10px] py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 font-bold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer font-sans"
                      >
                        🛵 Copy Rider Dispatch Packet
                      </button>
                    )}

                    <button
                      onClick={() => {
                        const receiptMsg = `🧾 *ORDER CONFIRMATION* 🧾\n\nHello *${o.customerName}*! Thank you for shopping with *${shopConfig.name}* ✨\n\n*Order ID:* #${o.id.toUpperCase()}\n*Status:* ${o.status.toUpperCase()}\n*Payment:* ${o.paymentVerified ? `✅ VERIFIED PAID${o.paymentRef ? ` (${o.paymentRef})` : ''}` : '⏳ PENDING TRANSFER CONFIRMATION'}\n\n*Order Summary:*\n${o.items
                          .map(item => `▫️ ${item.title} (x${item.quantity}) - ${shopConfig.currencySymbol}${item.price.toLocaleString()}`)
                          .join('\n')}\n\n*Total Amount:* ${shopConfig.currencySymbol}${o.totalPrice.toLocaleString()}\n\n*Delivery Details:*\n📍 ${o.customerAddress}\n\nWe will update you once your order is dispatched. Let us know if you have any questions! 🙏`;
                        onCopyClipboard(receiptMsg);
                      }}
                      className="w-full text-[10px] py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer font-sans"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      Copy Customer Receipt
                    </button>

                    <button
                      onClick={() => onCopyClipboard(o.whatsappMessageContent)}
                      className="w-full text-[10px] py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer font-sans"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      Copy Organized Order Text
                    </button>

                    {o.status === 'confirmed' && (
                      <a
                        href={`https://wa.me/${o.customerPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                          `Hello *${o.customerName}*! This is *${shopConfig.name}* 🌸\n\nWe have processed your order *#${o.id.toUpperCase()}* and it is now *Ready to Process*! 🚀\n\n*Order Summary:*\n${o.items
                            .map(item => `- ${item.title} (x${item.quantity})`)
                            .join('\n')}\n\n*Total:* ${shopConfig.currencySymbol}${o.totalPrice.toLocaleString()}\n*Delivery Address:* ${o.customerAddress}\n\nPlease let us know if you are ready to receive your items! Thank you. ✨`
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
  );
}
