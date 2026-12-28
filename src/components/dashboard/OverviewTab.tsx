import React, { useState } from 'react';
import { Order, PlanTierId, Product, ShopConfig } from '../../types';
import { Calendar, Check, Coins, Download, ShoppingBag, TrendingUp } from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis
} from 'recharts';
import { exportPerformanceCSV } from './csvExporters';
import { DailySalesPoint, PopularItemPoint } from './dashboardTypes';

interface OverviewTabProps {
  shopConfig: ShopConfig;
  products: Product[];
  orders: Order[];
  activePlan: PlanTierId;
}

export default function OverviewTab({
  shopConfig,
  products,
  orders,
  activePlan
}: OverviewTabProps) {
  const [presetRange, setPresetRange] = useState<'today' | '3days' | '7days' | 'custom'>('7days');
  const [startDate, setStartDate] = useState<string>('2026-05-19');
  const [endDate, setEndDate] = useState<string>('2026-05-25');
  const [chartMetric, setChartMetric] = useState<'revenue' | 'orders'>('revenue');

  const handlePresetChange = (
    preset: 'today' | '3days' | '7days' | 'custom',
    customStart?: string,
    customEnd?: string
  ) => {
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

  const filteredBaseDays: DailySalesPoint[] = (() => {
    const baseDaysPool: DailySalesPoint[] = [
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
      { date: '2026-05-25', day: 'Today', Revenue: 38000, Orders: 4, RevenueCompleted: 26000, RevenuePending: 12000, OrdersCompleted: 3, OrdersPending: 1 }
    ];

    let filtered = baseDaysPool.filter(d => d.date >= startDate && d.date <= endDate);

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

  const totalCompletedSales =
    filteredBaseDays.reduce((sum, d) => sum + d.Revenue, 0) + (activePlan !== 'free' ? 25000 : 0);
  const totalOrdersCount = filteredBaseDays.reduce((sum, d) => sum + d.Orders, 0);

  const processedOrders = orders.filter(
    o => o.status === 'confirmed' || o.status === 'dispatched' || o.status === 'completed'
  );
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

  const totalUniqueViews = Math.round((28 + orders.length * 8) * daysDiff);
  const weeklySalesData = filteredBaseDays;

  const popularItemsData: PopularItemPoint[] = (() => {
    const itemMap: { [title: string]: { count: number; revenue: number } } = {};

    products.forEach((p, idx) => {
      const durationFactor = daysDiff / 7;
      const baseMockCount = idx === 0 ? 8 : idx === 1 ? 5 : idx === 2 ? 3 : 2;
      const mockCount = Math.max(1, Math.round(baseMockCount * durationFactor));

      itemMap[p.title] = {
        count: mockCount,
        revenue: mockCount * p.price
      };
    });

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
      .slice(0, 5);
  })();

  const categoryDemandData = (() => {
    const categoryMap: { [category: string]: { count: number; revenue: number } } = {};

    products.forEach((p, idx) => {
      const cat = p.category || 'General';
      const durationFactor = daysDiff / 7;
      const baseMockCount = idx === 0 ? 8 : idx === 1 ? 5 : idx === 2 ? 3 : 2;
      const mockCount = Math.max(1, Math.round(baseMockCount * durationFactor));

      if (!categoryMap[cat]) {
        categoryMap[cat] = { count: 0, revenue: 0 };
      }
      categoryMap[cat].count += mockCount;
      categoryMap[cat].revenue += mockCount * p.price;
    });

    const isTodayIncluded = startDate <= '2026-05-25' && endDate >= '2026-05-25';
    if (isTodayIncluded) {
      orders.forEach(o => {
        o.items.forEach(item => {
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

  const handleExportCSV = () => {
    exportPerformanceCSV({
      startDate,
      endDate,
      currencySymbol: shopConfig.currencySymbol,
      totalCompletedSales,
      totalOrdersCount,
      totalUniqueViews,
      filteredBaseDays,
      popularItemsData
    });
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Dynamic Date Range Picker Toolbar */}
      <div
        className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xs"
        id="date-range-filter-toolbar"
      >
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-emerald-600 shrink-0 animate-pulse" />
          <div>
            <h3 className="text-xs font-bold text-slate-800 font-sans">Performance Timeframe Filter</h3>
            <p className="text-[10px] text-slate-500 mt-0.5">
              Showing statistics from{' '}
              <span className="font-mono font-bold text-slate-700 bg-slate-200/60 px-1.5 py-0.5 rounded whitespace-nowrap inline-block">
                {startDate}
              </span>{' '}
              to{' '}
              <span className="font-mono font-bold text-slate-700 bg-slate-200/60 px-1.5 py-0.5 rounded whitespace-nowrap inline-block">
                {endDate}
              </span>{' '}
              ({daysDiff} days)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Presets */}
          <div className="flex bg-slate-200/50 p-1 rounded-xl border border-slate-200/30">
            <button
              onClick={() => handlePresetChange('today')}
              className={`px-3 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
                presetRange === 'today' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Today
            </button>
            <button
              onClick={() => handlePresetChange('3days')}
              className={`px-3 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
                presetRange === '3days' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              3 Days
            </button>
            <button
              onClick={() => handlePresetChange('7days')}
              className={`px-3 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
                presetRange === '7days' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              7 Days
            </button>
            <button
              onClick={() => handlePresetChange('custom')}
              className={`px-3 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
                presetRange === 'custom' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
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
          {shopConfig.currencySymbol}
          {orders
            .filter(o => o.status === 'completed')
            .reduce((sum, o) => sum + o.totalPrice, 0)
            .toLocaleString()}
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

        <div
          className="bg-slate-50 border border-slate-100 rounded-xl p-4 relative overflow-hidden bg-emerald-50/10 border-emerald-100/50"
          id="total-revenue-generated-card"
        >
          <span className="text-[10px] font-semibold text-emerald-700 uppercase">Total Revenue Generated</span>
          <span className="text-xl font-mono font-bold block text-emerald-600 mt-1">
            {shopConfig.currencySymbol}
            {totalRevenueGenerated.toLocaleString()}
          </span>
          <p className="text-[9px] text-slate-500 mt-2 font-mono">
            From {processedOrders.length} processed order{processedOrders.length !== 1 ? 's' : ''}
          </p>
          <div className="absolute right-0 bottom-0 w-16 h-16 bg-gradient-to-br from-transparent to-emerald-100/15 rounded-br-xl pointer-events-none" />
        </div>

        <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
          <span className="text-[10px] font-semibold text-slate-400 uppercase">Completed Revenue</span>
          <span className="text-xl font-mono font-bold block text-emerald-600 mt-1">
            {shopConfig.currencySymbol}
            {totalCompletedSales.toLocaleString()}
          </span>
          <p className="text-[9px] text-slate-500 mt-2 font-mono">Simulated platform earnings</p>
        </div>
      </div>

      {/* Integrated Performance Visualizations (Recharts) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sales Revenue & Traffic Trend Chart */}
        <div
          className="border border-slate-100 rounded-2xl p-5 bg-slate-50/40 lg:col-span-12"
          id="weekly-sales-trend-panel"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h3 className="text-xs font-bold text-slate-800">Weekly Sales Trend</h3>
              <span className="text-[10px] text-slate-500 flex items-center gap-1">
                Active tracking of checkout totals & order volume over the last 7 days
              </span>
            </div>
            <div className="flex items-center gap-2">
              {/* Interactive metric switcher */}
              <div className="bg-slate-100 p-0.5 rounded-lg border border-slate-200 flex text-[9px] font-bold uppercase select-none">
                <button
                  onClick={() => setChartMetric('revenue')}
                  className={`px-2 py-1 rounded-md transition-all cursor-pointer ${
                    chartMetric === 'revenue'
                      ? 'bg-white text-emerald-700 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Revenue
                </button>
                <button
                  onClick={() => setChartMetric('orders')}
                  className={`px-2 py-1 rounded-md transition-all cursor-pointer ${
                    chartMetric === 'orders'
                      ? 'bg-white text-indigo-700 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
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
              <AreaChart data={weeklySalesData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="areaColorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="areaColorOrders" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0.0} />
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
                  tickFormatter={(value) =>
                    chartMetric === 'revenue'
                      ? `${shopConfig.currencySymbol}${value.toLocaleString()}`
                      : value.toLocaleString()
                  }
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
                            <span
                              className={`text-[8.5px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded font-sans ${
                                chartMetric === 'revenue'
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                                  : 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                              }`}
                            >
                              {chartMetric}
                            </span>
                          </div>
                          <div className="space-y-1.5 text-[11px]">
                            <div
                              className={`flex justify-between items-center gap-6 ${
                                chartMetric === 'revenue' ? 'font-bold text-slate-900 bg-emerald-50/30 p-1 rounded-md px-1.5' : ''
                              }`}
                            >
                              <span className="text-slate-500 font-medium font-sans">Est. Revenue:</span>
                              <span className="font-bold font-mono text-slate-800">
                                {shopConfig.currencySymbol}
                                {data.Revenue.toLocaleString()}
                              </span>
                            </div>
                            <div className="flex justify-between items-center gap-6 pl-2 border-l-2 border-emerald-500">
                              <span className="text-emerald-600 font-medium font-sans">Completed:</span>
                              <span className="font-semibold font-mono text-emerald-600">
                                {shopConfig.currencySymbol}
                                {(data.RevenueCompleted ?? data.Revenue).toLocaleString()}
                              </span>
                            </div>
                            <div className="flex justify-between items-center gap-6 pl-2 border-l-2 border-amber-500">
                              <span className="text-amber-600 font-medium font-sans">Pending:</span>
                              <span className="font-semibold font-mono text-amber-600">
                                {shopConfig.currencySymbol}
                                {(data.RevenuePending ?? 0).toLocaleString()}
                              </span>
                            </div>
                          </div>

                          <div
                            className={`text-[10px] text-slate-500 font-mono border-t border-slate-100 pt-2 space-y-1 ${
                              chartMetric === 'orders' ? 'font-bold text-slate-900 bg-indigo-50/20 p-1 rounded-md px-1.5' : ''
                            }`}
                          >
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
        <div
          className="border border-slate-100 rounded-2xl p-5 bg-slate-50/40 lg:col-span-6"
          id="popular-catalog-items-panel"
        >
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
                <BarChart data={popularItemsData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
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
                    formatter={(value: any, _name: any, props: any) => [
                      `${value} items ordered (${shopConfig.currencySymbol}${props.payload.Revenue.toLocaleString()})`,
                      'Popularity'
                    ]}
                    contentStyle={{
                      background: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      borderRadius: '12px',
                      fontSize: '11px',
                      boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
                    }}
                    labelFormatter={(label) => {
                      const found = popularItemsData.find(d => d.name === label);
                      return found ? found.fullTitle : label;
                    }}
                  />
                  <Bar dataKey="Quantity" radius={[6, 6, 0, 0]} maxBarSize={38}>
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
        <div
          className="border border-slate-100 rounded-2xl p-5 bg-slate-50/40 lg:col-span-6 flex flex-col justify-between"
          id="category-demand-pie-panel"
        >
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
                      contentStyle={{
                        background: '#FFFFFF',
                        border: '1px solid #E2E8F0',
                        borderRadius: '12px',
                        fontSize: '11px',
                        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
                      }}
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
                  className="flex items-center gap-1.5 px-2 py-1 rounded-full border border-slate-100/60 bg-white shadow-2xs text-[10px] text-slate-600 font-medium"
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
            <span className="w-4 h-4 rounded-full border border-orange-500 text-orange-600 font-bold flex items-center justify-center text-[9px] shrink-0">
              !
            </span>
            <span className="font-semibold text-slate-700">Add payment checkout processing links (Optional)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
