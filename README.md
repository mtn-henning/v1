# Artist Dashboard - V1

A Vertical SaaS platform for independent artists, starting with a unified financial dashboard.

## Overview

**Vision**: The financial operating system for independent artists.

This platform solves the biggest pain point for artists: scattered financial data across multiple platforms. For the first time, artists can see all their music income in one place.

### Elevator Pitch

- **To V-SaaS Investors**: "We're building the Vertical SaaS that acts as the financial operating system for independent artists."
- **To Fintech Investors**: "We're building an Embedded Fintech platform for the creator economy, starting with a CFO dashboard to capture all financial data before automating payouts."
- **To AdTech/AI Investors**: "We're building a closed-loop AdTech platform for musicians. We use their own financial data as a 'system of record' to power an AI that automatically re-invests royalties into high-ROI marketing campaigns."

## Phase 1: V-SaaS (The "Free Dashboard")

**User Value**: "For the first time, all my money is in one place."

### Features

✅ **Unified Revenue Dashboard**
- See total revenue at a glance (e.g., "Last 30 Days")
- Single number that answers "How much am I making?"

✅ **One-Click Connectors**
- Distribution: DistroKid, TuneCore
- Merch: Shopify, Bandcamp
- Streaming Stats: Spotify for Artists
- Publishing: ASCAP, BMI

✅ **Revenue Breakdown**
- Visual pie chart showing revenue sources
- Streaming vs. Merch vs. Touring vs. Publishing

✅ **Unified Transaction Feed**
- Single list of all "money in" events
- Like a bank statement for your music career

✅ **Manual Entry**
- Simple "Add Income" button
- Log cash from gigs or sync fees

✅ **Next Payout Forecast**
- Estimated upcoming payouts
- Know when money is coming

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Deployment**: Ready for Vercel

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── app/
│   ├── dashboard/          # Dashboard page
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Landing page
├── components/
│   └── dashboard/          # Dashboard components
│       ├── revenue-overview.tsx
│       ├── revenue-breakdown.tsx
│       ├── transaction-feed.tsx
│       ├── upcoming-payouts.tsx
│       └── platform-connectors.tsx
├── types/
│   └── revenue.ts          # TypeScript type definitions
└── lib/
    ├── utils.ts            # Utility functions
    └── mock-data.ts        # Mock data (to be replaced with API)
```

## Current Status

This is the **initial MVP** with:
- ✅ Landing page
- ✅ Dashboard UI with all Phase 1 features
- ✅ Mock data for demonstration
- ✅ Fully responsive design
- ✅ Dark mode support

## Next Steps

### Phase 1 Completion
1. Implement real API integrations with music platforms
2. Add user authentication
3. Build database schema for revenue data
4. Create manual entry form
5. Add data export features

### Future Phases
- **Phase 2**: Embedded Fintech (automated payouts, banking integration)
- **Phase 3**: AI-powered AdTech (ROI-driven marketing automation)

## Contributing

This is currently a private project. For questions or collaboration, please contact the team.

## License

Proprietary - All rights reserved
