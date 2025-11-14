import { Transaction } from '@/types/revenue';
import { formatCurrencyDetailed, formatDate } from '@/lib/utils';

interface TransactionFeedProps {
  transactions: Transaction[];
}

const platformLabels: Record<string, string> = {
  distrokid: 'DistroKid',
  tunecore: 'TuneCore',
  spotify: 'Spotify',
  'apple-music': 'Apple Music',
  bandcamp: 'Bandcamp',
  shopify: 'Shopify',
  ascap: 'ASCAP',
  bmi: 'BMI',
  manual: 'Manual Entry',
  other: 'Other',
};

export function TransactionFeed({ transactions }: TransactionFeedProps) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Recent Transactions
        </h2>
        <button className="text-sm font-medium text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300">
          View All
        </button>
      </div>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        Your latest income events
      </p>

      <div className="mt-6 space-y-3">
        {transactions.length > 0 ? (
          transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between rounded-lg border border-zinc-100 p-4 dark:border-zinc-800"
            >
              <div className="flex-1">
                <p className="font-medium text-zinc-900 dark:text-zinc-50">
                  {transaction.description}
                </p>
                <div className="mt-1 flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <span>{platformLabels[transaction.platform] || transaction.platform}</span>
                  <span>•</span>
                  <span>{formatDate(transaction.date)}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-green-600 dark:text-green-400">
                  +{formatCurrencyDetailed(transaction.amount)}
                </p>
                <p className="mt-1 text-xs text-zinc-500 capitalize">
                  {transaction.status}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="py-8 text-center text-sm text-zinc-500">
            No transactions yet. Connect your accounts or add income manually.
          </div>
        )}
      </div>

      <button className="mt-4 w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800">
        + Add Manual Entry
      </button>
    </div>
  );
}
