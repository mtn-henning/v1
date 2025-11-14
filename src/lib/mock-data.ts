/**
 * Mock data for the Artist Dashboard
 * This will be replaced with real API calls in production
 */

import { DashboardStats, Transaction, RevenueBreakdown, Payout, PlatformConnection } from '@/types/revenue';

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    date: new Date('2024-11-10'),
    amount: 245.50,
    source: 'streaming',
    platform: 'distrokid',
    description: 'Streaming royalties - October 2024',
    status: 'completed',
  },
  {
    id: '2',
    date: new Date('2024-11-08'),
    amount: 89.00,
    source: 'merch',
    platform: 'bandcamp',
    description: 'T-shirt sales',
    status: 'completed',
  },
  {
    id: '3',
    date: new Date('2024-11-05'),
    amount: 450.00,
    source: 'touring',
    platform: 'manual',
    description: 'Live show - The Echo LA',
    status: 'completed',
  },
  {
    id: '4',
    date: new Date('2024-11-02'),
    amount: 125.75,
    source: 'publishing',
    platform: 'ascap',
    description: 'Performance royalties Q3 2024',
    status: 'completed',
  },
  {
    id: '5',
    date: new Date('2024-10-28'),
    amount: 2500.00,
    source: 'sync',
    platform: 'manual',
    description: 'Sync license - Commercial use',
    status: 'completed',
  },
];

export const mockBreakdown: RevenueBreakdown[] = [
  { source: 'sync', amount: 2500, percentage: 59.5, transactions: 1 },
  { source: 'streaming', amount: 245.50, percentage: 5.9, transactions: 1 },
  { source: 'touring', amount: 450, percentage: 10.7, transactions: 1 },
  { source: 'publishing', amount: 125.75, percentage: 3.0, transactions: 1 },
  { source: 'merch', amount: 89, percentage: 2.1, transactions: 1 },
];

export const mockPayouts: Payout[] = [
  {
    id: '1',
    platform: 'distrokid',
    estimatedAmount: 287.50,
    estimatedDate: new Date('2024-12-15'),
    status: 'upcoming',
  },
  {
    id: '2',
    platform: 'spotify',
    estimatedAmount: 156.25,
    estimatedDate: new Date('2024-12-20'),
    status: 'upcoming',
  },
];

export const mockPlatforms: PlatformConnection[] = [
  { platform: 'distrokid', connected: true, lastSync: new Date('2024-11-14'), status: 'connected' },
  { platform: 'spotify', connected: true, lastSync: new Date('2024-11-14'), status: 'connected' },
  { platform: 'bandcamp', connected: true, lastSync: new Date('2024-11-13'), status: 'connected' },
  { platform: 'ascap', connected: true, lastSync: new Date('2024-11-10'), status: 'connected' },
  { platform: 'tunecore', connected: false, status: 'disconnected' },
  { platform: 'shopify', connected: false, status: 'disconnected' },
];

export const mockDashboardData: DashboardStats = {
  totalRevenue: 3410.25,
  period: 'Last 30 Days',
  breakdown: mockBreakdown,
  recentTransactions: mockTransactions,
  upcomingPayouts: mockPayouts,
  connectedPlatforms: mockPlatforms,
};
