import { RevenueBreakdown as RevenueBreakdownType } from '@/types/revenue';
import { formatCurrency } from '@/lib/utils';

interface RevenueBreakdownProps {
  breakdown: RevenueBreakdownType[];
}

const sourceColors: Record<string, string> = {
  streaming: 'bg-purple-500',
  merch: 'bg-blue-500',
  touring: 'bg-green-500',
  publishing: 'bg-yellow-500',
  sync: 'bg-pink-500',
  other: 'bg-zinc-500',
};

const sourceLabels: Record<string, string> = {
  streaming: 'Streaming',
  merch: 'Merch',
  touring: 'Touring',
  publishing: 'Publishing',
  sync: 'Sync Licensing',
  other: 'Other',
};

export function RevenueBreakdown({ breakdown }: RevenueBreakdownProps) {
  const total = breakdown.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
        Revenue Breakdown
      </h2>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        Where your money is coming from
      </p>

      {/* Simple bar chart visualization */}
      <div className="mt-6 space-y-4">
        {breakdown.map((item) => (
          <div key={item.source}>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <div className={`h-3 w-3 rounded-full ${sourceColors[item.source]}`} />
                <span className="font-medium text-zinc-900 dark:text-zinc-50">
                  {sourceLabels[item.source] || item.source}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-zinc-600 dark:text-zinc-400">
                  {item.percentage.toFixed(1)}%
                </span>
                <span className="font-semibold text-zinc-900 dark:text-zinc-50">
                  {formatCurrency(item.amount)}
                </span>
              </div>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
              <div
                className={`h-full ${sourceColors[item.source]}`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {total === 0 && (
        <div className="mt-6 text-center text-sm text-zinc-500">
          No revenue data yet. Connect your accounts to get started.
        </div>
      )}
    </div>
  );
}
