import { RevenueOverview } from '@/components/dashboard/revenue-overview';
import { RevenueBreakdown } from '@/components/dashboard/revenue-breakdown';
import { TransactionFeed } from '@/components/dashboard/transaction-feed';
import { UpcomingPayouts } from '@/components/dashboard/upcoming-payouts';
import { PlatformConnectors } from '@/components/dashboard/platform-connectors';
import { mockDashboardData } from '@/lib/mock-data';

export default function DashboardPage() {
  const data = mockDashboardData;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      {/* Header */}
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
            Artist Dashboard
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            All your music income in one place
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Revenue Overview - Full Width */}
        <div className="mb-8">
          <RevenueOverview amount={data.totalRevenue} period={data.period} />
        </div>

        {/* Two Column Layout */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left Column */}
          <div className="space-y-8">
            <RevenueBreakdown breakdown={data.breakdown} />
            <UpcomingPayouts payouts={data.upcomingPayouts} />
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            <TransactionFeed transactions={data.recentTransactions} />
            <PlatformConnectors platforms={data.connectedPlatforms} />
          </div>
        </div>
      </main>
    </div>
  );
}
