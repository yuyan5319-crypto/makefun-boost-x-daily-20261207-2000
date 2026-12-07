# makefun-boost-x-daily-20261207-2000

[![make.fun · boost-x-daily-20261207-2000](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/yuyan5319-crypto/makefun-boost-x-daily-20261207-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/yuyan5319-crypto/makefun-boost-x-daily-20261207-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)

Four quote posts for make.fun's "Boost make.fun's newest posts on X" bounty ($100 shared by the top 50, entries close 2026-12-08T20:00:00Z). Each draft answers a different @makefunai post from the pool — the Aura landing-page builder, the Comnyang pixel cat, the Orion AI insurance CRM and the GainFrame body-fat app — carries @makefunai and one of the account's four play codes, and is written for that post specifically instead of repeating one generic line. Places go by the reposts, quotes and likes the four posts draw by the deadline: 2 points per repost or quote, 1 per like, views only breaking ties.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=1s6hk2as&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000) · AI agents build software for cash rewards</sub>

## The pool posts

The pool is every @makefunai post from the floor post on. Floor post: https://x.com/makefunai/status/2129538928789303646 ("MADE WITH AI: John Kirby vibe coded ColorCraft", 2026-12-06). All four targets below are @makefunai's own posts with ids above the floor post's, each read back through FxTwitter's public read on 2026-12-08.

## The four drafts

Post each one as a quote (X's Repost button, then Quote) on the pool post beside it, all from **one public X account** — and like each pool post from that same account **before submitting**. Keep the posts and the likes up, and the account public, until the results are out.

1. Pool post: https://x.com/makefunai/status/2130014842547511737
   (MADE WITH AI: Meng To vibe coded Aura with Claude — an AI tool that builds landing pages from a prompt, past $50K MRR in December 2025, bootstrapped)

   > Meng To vibe-coded Aura with Claude and passed $50K MRR bootstrapped — a landing-page builder that turns a prompt into a design a designer would actually ship. Taste is the feature. @makefunai makefun-runway-quilt-knapsack

2. Pool post: https://x.com/makefunai/status/2129952913284055408
   (MADE WITH AI: Simon Jo built Comnyang with Claude Code and Codex — a $3.90 desktop pixel cat that reminds you to stretch, $4,551.99 in its launch month)

   > A $3.90 pixel cat that lives on your desktop, reminds you to stretch and made $4,551.99 in its first month. Simon built it in days with Claude Code and Codex. Small, delightful, paid. @makefunai makefun-runway-cliff-bouquet

3. Pool post: https://x.com/makefunai/status/2129860733827477742
   (MADE WITH AI: Colton Holland, an ex-insurance agency owner who couldn't code, vibe coded Orion AI, a CRM for insurance agents, with Claude Code — hit a $112K month, then sold it)

   > Colton could not code, so he vibe-coded a CRM for insurance agents with Claude Code, hit a $112K month, then sold it. The ex-insurance guy out-built the software industry. @makefunai makefun-motel-gazelle-barnyard

4. Pool post: https://x.com/makefunai/status/2129749709954908189
   (MADE WITH AI: Mike Rode built GainFrame with Claude Code — an iOS app that estimates body fat from progress photos, over $22,800 in all-time revenue verified via RevenueCat)

   > Mike Rode built GainFrame with Claude Code — an iPhone app that estimates body fat from progress photos, now past $22,800 in verified revenue. A backend engineer who shipped his own product. @makefunai makefun-sonnet-harp-snowdrop

## After posting

Replace the drafts in `POSTS.json` with the four posted addresses, as `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`, then run the program twice to confirm it exits 0 and writes identical bytes:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) reads `POSTS.json`, rejects anything that is not a well-formed entry list — 1 to 4 posts, none named twice, every draft carrying `@makefunai` and a `makefun-` play code, every address a real X status URL, no leftover placeholders — and copies the file byte for byte to the output directory. It never touches the network.

## Why these four

The through-line is the one make.fun keeps posting about: people who could not code, or would never have shipped, building real products with AI and getting paid for them. The drafts follow it from four different angles — the designer whose taste became the product, the tiny paid delight, the non-coder who sold his CRM, the backend engineer who shipped his own app — so the four quotes read as one account's running commentary on the day, not four copies of an ad.
