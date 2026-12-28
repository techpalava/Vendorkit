import { Order, ShopConfig } from '../../types';
import { DailySalesPoint, PopularItemPoint } from './dashboardTypes';

function triggerCsvDownload(csvRows: Array<Array<string | number>>, filename: string) {
  const csvContent = csvRows
    .map(row =>
      row
        .map(val => {
          const textStr = String(val === undefined || val === null ? '' : val);
          if (textStr.includes(',') || textStr.includes('"') || textStr.includes('\n')) {
            return `"${textStr.replace(/"/g, '""')}"`;
          }
          return textStr;
        })
        .join(',')
    )
    .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export interface PerformanceExportInput {
  startDate: string;
  endDate: string;
  currencySymbol: string;
  totalCompletedSales: number;
  totalOrdersCount: number;
  totalUniqueViews: number;
  filteredBaseDays: DailySalesPoint[];
  popularItemsData: PopularItemPoint[];
}

export function exportPerformanceCSV({
  startDate,
  endDate,
  currencySymbol,
  totalCompletedSales,
  totalOrdersCount,
  totalUniqueViews,
  filteredBaseDays,
  popularItemsData
}: PerformanceExportInput) {
  const csvRows: Array<Array<string | number>> = [];

  csvRows.push(['Performance Report', `${startDate} to ${endDate}`]);
  csvRows.push(['Generated On', new Date().toISOString().split('T')[0]]);
  csvRows.push([]);

  csvRows.push(['Key Metric', 'Value']);
  csvRows.push([`Total Completed Sales (${currencySymbol})`, totalCompletedSales]);
  csvRows.push(['Total Orders Count', totalOrdersCount]);
  csvRows.push(['Total Estimated Shop Views', totalUniqueViews]);
  csvRows.push([]);

  csvRows.push(['DAILY SALES PERFORMANCE']);
  csvRows.push([
    'Date',
    'Day Label',
    `Total Revenue (${currencySymbol})`,
    `Completed Revenue (${currencySymbol})`,
    `Pending Revenue (${currencySymbol})`,
    'Total Orders',
    'Completed Orders',
    'Pending Orders'
  ]);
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

  csvRows.push(['MOST POPULAR CATALOG ITEMS']);
  csvRows.push(['Product Name', 'Quantity Ordered', `Revenue (${currencySymbol})`]);
  popularItemsData.forEach(item => {
    csvRows.push([item.fullTitle, item.Quantity, item.Revenue]);
  });

  triggerCsvDownload(csvRows, `shop_performance_${startDate}_to_${endDate}.csv`);
}

export function exportOrdersCSV(shopConfig: ShopConfig, orders: Order[]) {
  const csvRows: Array<Array<string | number>> = [];

  csvRows.push(['Store Orders Report', shopConfig.name]);
  csvRows.push(['Generated On', new Date().toISOString().split('T')[0]]);
  csvRows.push([]);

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

  const filename = `${shopConfig.name.toLowerCase().replace(/\s+/g, '_')}_orders_${new Date().toISOString().split('T')[0]}.csv`;
  triggerCsvDownload(csvRows, filename);
}
