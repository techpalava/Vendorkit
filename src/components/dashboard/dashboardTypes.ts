export type DashboardTab =
  | 'overview'
  | 'inventory'
  | 'orders'
  | 'ai_magic'
  | 'billing'
  | 'viral_launch';

export type ToastType = 'success' | 'error' | 'info';

export type ShowToastFn = (message: string, type?: ToastType) => void;

export interface ConfirmRequest {
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
}

export type ShowConfirmFn = (request: ConfirmRequest) => void;

export interface TourStep {
  title: string;
  description: string;
  tab: DashboardTab;
  badge: string;
}

export interface DailySalesPoint {
  date: string;
  day: string;
  Revenue: number;
  Orders: number;
  RevenueCompleted: number;
  RevenuePending: number;
  OrdersCompleted: number;
  OrdersPending: number;
}

export interface PopularItemPoint {
  name: string;
  fullTitle: string;
  Quantity: number;
  Revenue: number;
  color: string;
}
