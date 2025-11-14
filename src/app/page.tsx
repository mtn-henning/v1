import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-zinc-950 dark:via-black dark:to-purple-950">
      <main className="mx-auto max-w-4xl px-6 py-32 text-center">
        {/* Hero Section */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-6xl">
            Your Financial Operating System
          </h1>
          <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            For the first time, all your music income in one place.
            <br />
            See revenue from streaming, merch, touring, and publishing unified in a single dashboard.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/dashboard"
            className="rounded-lg bg-purple-600 px-8 py-3 text-base font-semibold text-white shadow-lg transition-colors hover:bg-purple-700"
          >
            View Dashboard
          </Link>
          <button className="rounded-lg border border-zinc-300 bg-white px-8 py-3 text-base font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800">
            Learn More
          </button>
        </div>

        {/* Features Grid */}
        <div className="mt-24 grid gap-8 sm:grid-cols-3">
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="mb-4 text-3xl">📊</div>
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              Unified Dashboard
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              See all your revenue sources in one place. No more juggling five different platforms.
            </p>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="mb-4 text-3xl">🔗</div>
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              One-Click Connectors
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Connect DistroKid, Spotify, Bandcamp, and more. Automatic sync keeps everything up to date.
            </p>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="mb-4 text-3xl">💰</div>
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              Payout Forecasts
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Know when money is coming. See estimated payouts from all your platforms.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
