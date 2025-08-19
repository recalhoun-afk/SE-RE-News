# Southeast RE News – Real Estate Only

An aggregated headlines site focused purely on real-estate news. Starts with South Carolina → Charleston; designed to scale to more states/cities.

## ✅ What this does
- Pulls headlines via **RSS only** (no scraping) for compliance.
- **Always filters results to Real Estate–related content** (keywords like real estate, multifamily, office, retail, leasing, construction, permits, zoning, brokers, etc.).
- Groups sources by **state/city**.
- Renders fast with **Next.js 14 App Router** + **ISR** (revalidates every 10 minutes by default).

## 🚀 Quick start
```bash
npm i
npm run dev
```
Visit http://localhost:3000

## 🏗️ Deploy
- Create a new Vercel project and import this repo.
- Use defaults: Build `npm run build`.
- Connect your custom domain in Vercel.

## ⚙️ Configure sources
Edit `lib/sources.ts`. Use **RSS** or official APIs. Avoid scraping unless terms allow.

## 📜 Legal
- Show headlines + short excerpts only. Always link to the original article.
- Respect each publisher’s robots.txt and TOS.
