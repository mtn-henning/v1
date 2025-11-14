import { PlatformConnection } from '@/types/revenue';

interface PlatformConnectorsProps {
  platforms: PlatformConnection[];
}

const platformInfo: Record<string, { name: string; category: string }> = {
  distrokid: { name: 'DistroKid', category: 'Distribution' },
  tunecore: { name: 'TuneCore', category: 'Distribution' },
  spotify: { name: 'Spotify for Artists', category: 'Streaming' },
  'apple-music': { name: 'Apple Music', category: 'Streaming' },
  bandcamp: { name: 'Bandcamp', category: 'Merch' },
  shopify: { name: 'Shopify', category: 'Merch' },
  ascap: { name: 'ASCAP', category: 'Publishing' },
  bmi: { name: 'BMI', category: 'Publishing' },
};

const statusColors = {
  connected: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400',
  disconnected: 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400',
  error: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400',
  syncing: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400',
};

export function PlatformConnectors({ platforms }: PlatformConnectorsProps) {
  const connectedCount = platforms.filter((p) => p.connected).length;

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
        Platform Connections
      </h2>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        {connectedCount} of {platforms.length} platforms connected
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {platforms.map((platform) => {
          const info = platformInfo[platform.platform] || {
            name: platform.platform,
            category: 'Other',
          };

          return (
            <div
              key={platform.platform}
              className="flex items-center justify-between rounded-lg border border-zinc-100 p-4 dark:border-zinc-800"
            >
              <div className="flex-1">
                <p className="font-medium text-zinc-900 dark:text-zinc-50">
                  {info.name}
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  {info.category}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-full px-2 py-1 text-xs font-medium ${
                    statusColors[platform.status]
                  }`}
                >
                  {platform.status === 'connected' && 'Connected'}
                  {platform.status === 'disconnected' && 'Connect'}
                  {platform.status === 'error' && 'Error'}
                  {platform.status === 'syncing' && 'Syncing...'}
                </span>
                {!platform.connected && (
                  <button className="rounded-lg bg-purple-600 px-3 py-1 text-xs font-medium text-white hover:bg-purple-700">
                    Connect
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 rounded-lg border border-dashed border-zinc-300 p-4 text-center dark:border-zinc-700">
        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
          Don't see your platform?
        </p>
        <button className="mt-2 text-sm font-medium text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300">
          Request Integration
        </button>
      </div>
    </div>
  );
}
