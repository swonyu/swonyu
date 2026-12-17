# Saleh Alayed

I build Arabic and English web apps with TypeScript, React and Node.js. I also write native apps in Swift and tools for working with local AI models.

## [SLA Review](https://github.com/swonyu/sla-review)

**Did the team miss its 90% target?** A sample report says 85 of 100 tickets were resolved on time. Eight tickets were cancelled. Under the service agreement those eight don’t count, so the result is **85 of 92, or 92.4%**.

The demo runs in your browser with synthetic tickets. The local app uses React, TypeScript, Node.js, GraphQL, REST and PostgreSQL via PGlite.

[Open the interactive demo](https://swonyu.github.io/sla-review/) · [Find a missing ticket](https://swonyu.github.io/sla-review/verify.html#source) · [Test May’s deadline](https://swonyu.github.io/sla-review/#policy/2026-05) · [Inspect the SQL](https://github.com/swonyu/sla-review/blob/main/src/server/database.ts#L34-L62) · [Test a 1 ms difference](https://swonyu.github.io/sla-review/verify.html)

[![SLA Review compares the two rates and shows each of the 100 sample tickets. Select a ticket to inspect the timestamps.](docs/sla-review.png)](https://swonyu.github.io/sla-review/)

## Checks you can run locally

| Project | What to try |
| --- | --- |
| [Career Finder](https://github.com/swonyu/career-finder) | A stale browser tab can’t overwrite a newer draft.<br>[Two-tab check](https://github.com/swonyu/career-finder/blob/main/web/README.md#what-if-two-tabs-save-the-same-draft) · [TypeScript source](https://github.com/swonyu/career-finder/blob/main/web/app/phone/vault.ts#L393-L428) |
| [Sahilo](https://github.com/swonyu/sahilo) | Movie and TV picks count distinct viewers. Watching three episodes counts once.<br>[Movie and TV check](https://github.com/swonyu/sahilo#check-movie-and-tv-picks) · [Node.js source](https://github.com/swonyu/sahilo/blob/main/gateway/community-popularity.mjs#L39-L65) |
| [Noiee](https://github.com/swonyu/noiee-mac) | Stopping a reply keeps the text so far. A failed stream isn’t replayed.<br>[Stream check](https://github.com/swonyu/noiee-mac#test-streaming-offline) · [Node.js source](https://github.com/swonyu/noiee-mac/blob/main/app/chat-runs.mjs#L771-L866) |
| [Nulaya](https://github.com/swonyu/nulaya) | A missing delivery fee prevents a misleading price comparison.<br>[Price check](https://github.com/swonyu/nulaya#compare-two-offers) · [TypeScript source](https://github.com/swonyu/nulaya/blob/main/packages/core/index.ts#L459-L498) |
| [Sanad](https://github.com/swonyu/sanad-evidence-lab) | Hybrid search finds the lost laptop policy for a question in colloquial Arabic.<br>[Retrieval check](https://github.com/swonyu/sanad-evidence-lab#reproduce-the-checks) · [Python source](https://github.com/swonyu/sanad-evidence-lab/blob/main/sanad/engine.py#L215-L221) |
| [StockSage](https://github.com/swonyu/stocksage-research) | A price series recovers to its previous high. The check measures both the drop and its duration.<br>[Drawdown check](https://github.com/swonyu/stocksage-research#check-drawdown-offline) · [Swift source](https://github.com/swonyu/stocksage-research/blob/main/StockSage/Sources/StockSage/StockSageDrawdown.swift) |
| [Salehman AI](https://github.com/swonyu/salehman-ai-desktop) | With model access off, even local endpoints are rejected.<br>[Endpoint check](https://github.com/swonyu/salehman-ai-desktop#check-model-endpoints-offline) · [Swift source](https://github.com/swonyu/salehman-ai-desktop/blob/main/Salehman%20AI/App/PublicAccess.swift#L14-L52) |

Several projects are public snapshots. I keep private history, account data and production settings out of those releases.
