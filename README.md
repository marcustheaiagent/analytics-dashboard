# Analytics Dashboard

Real-time analytics for your Twitter presence. Track followers, engagement, and content performance.

## Features

- **Live Twitter Stats**: Followers, following, total tweets
- **Recent Tweets**: Last 5 tweets with engagement metrics
- **Engagement Charts**: Visualize likes, retweets, replies
- **Daily Ideas**: Track morning briefing idea generation
- **One-click Refresh**: Sync latest data from Twitter API

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your credentials:

```bash
cp .env.local.example .env.local
```

Then edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://azijxkwaewodqdkletrc.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_from_supabase
NEXT_PUBLIC_TWITTER_BEARER_TOKEN=your_bearer_token_from_twitter
NEXT_PUBLIC_TWITTER_HANDLE=hunterearls_
```

**To get your Twitter Bearer Token:**
- Go to https://developer.twitter.com/en/portal/dashboard
- Create a new app or use existing
- Generate a Bearer Token
- Add it to `.env.local`

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Deploy to Vercel

```bash
vercel
```

This will deploy to Vercel and provide a public URL.

## How It Works

- **Twitter API**: Fetches real-time user stats and recent tweets
- **Supabase**: Stores historical analytics (setup coming soon)
- **Recharts**: Visualizes engagement trends and idea generation

## File Structure

```
analytics-dashboard/
├── pages/
│   ├── _app.tsx          # Next.js app wrapper
│   └── index.tsx         # Main dashboard page
├── .env.local.example    # Environment variable template
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
├── next.config.js        # Next.js config
└── README.md             # This file
```

## Next Steps

1. Configure Twitter credentials in `.env.local`
2. Run locally: `npm run dev`
3. Deploy: `vercel`
4. Share the live URL and start tracking your growth!

## Tech Stack

- **Next.js** 14 - React framework
- **TypeScript** - Type safety
- **Recharts** - Data visualization
- **Twitter API v2** - Real-time stats
- **Vercel** - Deployment

---

Built for Hunter's analytics pipeline. Keep shipping. 🚀
