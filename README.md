# Saleh Alayed

I build web apps in Arabic and English with React, TypeScript and Node.js. I use Swift for native apps.

## [SLA Review](https://github.com/swonyu/sla-review)

**June passed. The quarter missed.** June had 100 closed tickets. Excluding eight cancellations puts 85 of 92 on time, or **92.4%**. Across the quarter, 115 of 128 were on time. That’s **89.8%** against a 90% target.

[Open June](https://swonyu.github.io/sla-review/) · [What would close the gap?](https://swonyu.github.io/sla-review/#quarter/2026-Q2) · [Investigate July](https://swonyu.github.io/sla-review/verify.html#incident)

The demo uses synthetic data. In the local app, [React keeps your draft](https://github.com/swonyu/sla-review/blob/main/src/client/ReviewPanel.tsx#L98-L160) when [two reviewers save at once](https://github.com/swonyu/sla-review/blob/main/tests/server/app.test.ts#L109-L130). The Node.js service uses [GraphQL for reads](https://github.com/swonyu/sla-review/blob/main/src/server/api.ts#L108-L151), [REST for writes](https://github.com/swonyu/sla-review/blob/main/src/server/api.ts#L72-L102) and [PostgreSQL for the calculation](https://github.com/swonyu/sla-review/blob/main/src/server/quarters.ts).

[![June met the 90% target. The gauge shows 92.4% and the grid shows all 100 tickets with seven late and eight cancelled.](docs/sla-review.png)](https://swonyu.github.io/sla-review/)

**July has a different problem.** One missing ticket turns 90.0% into 88.9%. [Compare the original files](https://swonyu.github.io/sla-review/verify.html#source) or [read the cutoff tests](https://github.com/swonyu/sla-review/blob/main/tests/server/incident.test.ts).

[Try May’s deadline](https://swonyu.github.io/sla-review/#policy/2026-05) · [Test a one-millisecond change](https://swonyu.github.io/sla-review/verify.html) · [Rehearse a database restore](https://github.com/swonyu/sla-review#can-a-restore-lose-a-review)

[Follow 11 tickets from MongoDB to PostgreSQL](https://github.com/swonyu/sla-review/blob/main/integrations/mongodb/README.md) · [Reproduce the GraphQL benchmark](https://github.com/swonyu/sla-review/blob/main/docs/performance.md)

## More projects you can run

| Project | What to try |
| --- | --- |
| [Career Finder](https://github.com/swonyu/career-finder) | Two tabs can save different profile fields. Edits to the same field need a choice.<br>[Two-tab check](https://github.com/swonyu/career-finder/blob/main/web/README.md#what-if-two-tabs-save-the-same-draft) · [TypeScript source](https://github.com/swonyu/career-finder/blob/main/web/app/phone/model.ts#L121-L150) |
| [Sahilo](https://github.com/swonyu/sahilo) | Movie and TV picks count distinct viewers. Watching three episodes counts once.<br>[Movie and TV check](https://github.com/swonyu/sahilo#check-movie-and-tv-picks) · [Node.js source](https://github.com/swonyu/sahilo/blob/main/gateway/community-popularity.mjs#L29-L73) |
| [Noiee](https://github.com/swonyu/noiee-mac) | Stopping a reply keeps the text so far. A failed stream isn’t replayed.<br>[Stream check](https://github.com/swonyu/noiee-mac#test-streaming-offline) · [Node.js source](https://github.com/swonyu/noiee-mac/blob/main/app/chat-runs.mjs#L771-L866) |
| [Nulaya](https://github.com/swonyu/nulaya) | An expired delivery quote can’t win a price comparison.<br>[Price check](https://github.com/swonyu/nulaya#compare-two-offers) · [TypeScript source](https://github.com/swonyu/nulaya/blob/main/packages/core/index.ts#L462-L503) |
| [Sanad](https://github.com/swonyu/sanad-evidence-lab) | Hybrid search finds the lost laptop policy for a question in colloquial Arabic.<br>[Retrieval check](https://github.com/swonyu/sanad-evidence-lab#reproduce-the-checks) · [Python source](https://github.com/swonyu/sanad-evidence-lab/blob/main/sanad/engine.py#L215-L221) |
| [StockSage](https://github.com/swonyu/stocksage-research) | A price series recovers to its previous high. The check measures both the drop and its duration.<br>[Drawdown check](https://github.com/swonyu/stocksage-research#check-drawdown-offline) · [Swift source](https://github.com/swonyu/stocksage-research/blob/main/StockSage/Sources/StockSage/StockSageDrawdown.swift) |
| [Salehman AI](https://github.com/swonyu/salehman-ai-desktop) | With model access off, even local endpoints are rejected.<br>[Endpoint check](https://github.com/swonyu/salehman-ai-desktop#check-model-endpoints-offline) · [Swift source](https://github.com/swonyu/salehman-ai-desktop/blob/main/Salehman%20AI/App/PublicAccess.swift#L14-L52) |

Some repositories are standalone public editions. Each check uses sample data.
