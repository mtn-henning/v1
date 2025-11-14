import { formatCurrency } from '@/lib/utils';

interface RevenueOverviewProps {
  amount: number;
  period: string;
}

export function RevenueOverview({ amount, period }: RevenueOverviewProps) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <h2 className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
        Total Revenue
      </h2>
      <p className="mt-2 text-4xl font-bold text-zinc-900 dark:text-zinc-50">
        {formatCurrency(amount)}
      </p>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-500">
        {period}
      </p>
    </div>
  );
}
