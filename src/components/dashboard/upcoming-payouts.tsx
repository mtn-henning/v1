import { Payout } from '@/types/revenue';
import { formatCurrency, formatRelativeDate } from '@/lib/utils';

interface UpcomingPayoutsProps {
  payouts: Payout[];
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

export function UpcomingPayouts({ payouts }: UpcomingPayoutsProps) {
  const totalUpcoming = payouts.reduce((sum, payout) => sum + payout.estimatedAmount, 0);

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
        Upcoming Payouts
      </h2>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        Estimated payments on the way
      </p>

      {totalUpcoming > 0 && (
        <div className="mt-4 rounded-lg bg-purple-50 p-4 dark:bg-purple-950/20">
          <p className="text-sm font-medium text-purple-900 dark:text-purple-100">
            Total Expected
          </p>
          <p className="mt-1 text-2xl font-bold text-purple-900 dark:text-purple-100">
            {formatCurrency(totalUpcoming)}
          </p>
        </div>
      )}

      <div className="mt-6 space-y-3">
        {payouts.length > 0 ? (
          payouts.map((payout) => (
            <div
              key={payout.id}
              className="flex items-center justify-between rounded-lg border border-zinc-100 p-4 dark:border-zinc-800"
            >
              <div>
                <p className="font-medium text-zinc-900 dark:text-zinc-50">
                  {platformLabels[payout.platform] || payout.platform}
                </p>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {formatRelativeDate(payout.estimatedDate)}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-zinc-900 dark:text-zinc-50">
                  {formatCurrency(payout.estimatedAmount)}
                </p>
                <p className="mt-1 text-xs text-zinc-500 capitalize">
                  {payout.status}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="py-8 text-center text-sm text-zinc-500">
            No upcoming payouts to show. Check back soon!
          </div>
        )}
      </div>
    </div>
  );
}
