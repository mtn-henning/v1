/**
 * Revenue data types for the Artist Dashboard
 */

export type RevenueSource =
  | 'streaming'
  | 'merch'
  | 'touring'
  | 'publishing'
  | 'sync'
  | 'other';

export type Platform =
  | 'distrokid'
  | 'tunecore'
  | 'spotify'
  | 'apple-music'
  | 'bandcamp'
  | 'shopify'
  | 'ascap'
  | 'bmi'
  | 'manual'
  | 'other';

export interface Transaction {
  id: string;
  date: Date;
  amount: number;
  source: RevenueSource;
  platform: Platform;
  description: string;
  status: 'completed' | 'pending' | 'processing';
}

export interface RevenueBreakdown {
  source: RevenueSource;
  amount: number;
  percentage: number;
  transactions: number;
}

export interface PlatformConnection {
  platform: Platform;
  connected: boolean;
  lastSync?: Date;
  status: 'connected' | 'disconnected' | 'error' | 'syncing';
}

export interface Payout {
  id: string;
  platform: Platform;
  estimatedAmount: number;
  estimatedDate: Date;
  status: 'upcoming' | 'processing' | 'completed';
}

export interface DashboardStats {
  totalRevenue: number;
  period: string;
  breakdown: RevenueBreakdown[];
  recentTransactions: Transaction[];
  upcomingPayouts: Payout[];
  connectedPlatforms: PlatformConnection[];
}
