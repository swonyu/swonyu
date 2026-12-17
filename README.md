# Saleh Alayed

I build web apps in Arabic and English with React, TypeScript and Node.js. I use Swift for native apps.

## [SLA Review](https://github.com/swonyu/sla-review)

**June beat the 90% target. Q2 fell short.** Of June’s 100 synthetic tickets, eight were cancelled and 85 of the remaining 92 closed on time (**92.4%**). The [PostgreSQL query for Q2](https://github.com/swonyu/sla-review/blob/main/src/server/quarters.ts#L2-L36) counts 115 of 128 on time (**89.8%**).

[Open June](https://swonyu.github.io/sla-review/) · [What would close the gap?](https://swonyu.github.io/sla-review/#quarter/2026-Q2) · [Investigate July](https://swonyu.github.io/sla-review/verify.html#incident) · [Build and test results](https://github.com/swonyu/sla-review/actions/workflows/verify.yml)

[![June met the 90% target. The gauge shows 92.4% and the grid shows all 100 tickets with seven late and eight cancelled.](docs/sla-review.png)](https://swonyu.github.io/sla-review/)

**One ticket or two?** If one late ticket had closed on time, Q2 would have passed at 116 of 128. Adding new tickets raises the total too, so it takes two on-time closures to reach 117 of 130.

**July’s export missed a ticket.** It closed exactly at midnight in Riyadh. [Compare the files](https://swonyu.github.io/sla-review/verify.html#source) and choose **Omit midnight ticket**. The export drops from 90.0% to 88.9%. [Check the cutoff tests](https://github.com/swonyu/sla-review/blob/main/tests/server/incident.test.ts#L15-L82).

[Try May’s deadline](https://swonyu.github.io/sla-review/#policy/2026-05) · [Test a one-millisecond change](https://swonyu.github.io/sla-review/verify.html) · [Follow 11 tickets from MongoDB to PostgreSQL](https://github.com/swonyu/sla-review/blob/main/integrations/mongodb/README.md)

[Run the Node.js service locally](https://github.com/swonyu/sla-review#run-the-full-app) to try [GraphQL reads](https://github.com/swonyu/sla-review/blob/main/src/server/api.ts#L108-L153) and [REST writes](https://github.com/swonyu/sla-review/blob/main/src/server/api.ts#L72-L102). When [two reviewers save the same revision](https://github.com/swonyu/sla-review/blob/main/tests/server/app.test.ts#L109-L130), one save succeeds and the other returns HTTP 409. [React keeps the draft](https://github.com/swonyu/sla-review/blob/main/src/client/ReviewPanel.tsx#L98-L160) so the second reviewer can check the newer decision.

[Measure GraphQL reads](https://github.com/swonyu/sla-review/blob/main/docs/performance.md#run-a-fresh-comparison) · [Measure review saves](https://github.com/swonyu/sla-review/blob/main/docs/review-writes.md#reproduce) · [Rehearse a restore](https://github.com/swonyu/sla-review#can-a-restore-lose-a-review) · [Multi-session PostgreSQL experiment](https://github.com/swonyu/sla-review/blob/main/integrations/postgresql/README.md)

## More projects you can run

[View results for all seven checks](https://github.com/swonyu/swonyu/actions/workflows/projects.yml). Each uses sample data. The run guides and code links point to the exact commits under test.

| Project | What to try |
| --- | --- |
| [Career Finder](https://github.com/swonyu/career-finder) | Edit a profile in two tabs. Check the newer draft to merge changes to different fields. For the same field, choose which edit to keep.<br>[Two-tab check](https://github.com/swonyu/career-finder/blob/b96ed80df164612a9a424daa8d534812b3dbb16a/web/README.md#what-if-two-tabs-save-the-same-draft) · [Revision check in TypeScript](https://github.com/swonyu/career-finder/blob/b96ed80df164612a9a424daa8d534812b3dbb16a/web/app/phone/vault.ts#L398-L435) |
| [Sahilo](https://github.com/swonyu/sahilo) | Three episodes on one account count once. A series needs qualifying views from at least three opted-in accounts in 30 days.<br>[Movie and TV check](https://github.com/swonyu/sahilo/blob/a7b1b09e832d2b51564d2583a0e797aef38ea08e/README.md#check-movie-and-tv-picks) · [Ranking in Node.js](https://github.com/swonyu/sahilo/blob/a7b1b09e832d2b51564d2583a0e797aef38ea08e/gateway/community-popularity.mjs#L2-L73) |
| [Noiee](https://github.com/swonyu/noiee-mac) | Stop a reply and keep the text so far. If the connection drops, the app won’t resend the request.<br>[Stream check](https://github.com/swonyu/noiee-mac/blob/e421e6bdbf6125f4795ad5a70c4a33277c071237/README.md#test-streaming-offline) · [Stream handling in Node.js](https://github.com/swonyu/noiee-mac/blob/e421e6bdbf6125f4795ad5a70c4a33277c071237/app/chat-runs.mjs#L759-L870) |
| [Nulaya](https://github.com/swonyu/nulaya) | An abaya at SAR 210 with free delivery beats the same one at SAR 190 plus SAR 50 delivery.<br>[Price check](https://github.com/swonyu/nulaya/blob/325d3636802c0d1b94d0f8918b8f4e5606fd0eed/README.md#compare-two-offers) · [Offer comparison in TypeScript](https://github.com/swonyu/nulaya/blob/325d3636802c0d1b94d0f8918b8f4e5606fd0eed/packages/core/index.ts#L462-L503) |
| [Sanad](https://github.com/swonyu/sanad-evidence-lab) | Ask **وش اسوي لو اللابتوب ضاع؟** Hybrid search cites `SEC-01`. BM25 abstains.<br>[Retrieval check](https://github.com/swonyu/sanad-evidence-lab/blob/c482a9beb28d08edfc5c5399ebdedcc8c3472bbe/README.md#reproduce-the-checks) · [Evidence selection in Python](https://github.com/swonyu/sanad-evidence-lab/blob/c482a9beb28d08edfc5c5399ebdedcc8c3472bbe/sanad/engine.py#L175-L200) |
| [StockSage](https://github.com/swonyu/stocksage-research) | For `[100, 80, 90, 120]`, the biggest drop is 20%. Two observations fall below the previous high.<br>[Drawdown check](https://github.com/swonyu/stocksage-research/blob/dac59272d6403f69f092774c0d495d1c299e31fe/README.md#check-drawdown-offline) · [Drawdown in Swift](https://github.com/swonyu/stocksage-research/blob/dac59272d6403f69f092774c0d495d1c299e31fe/StockSage/Sources/StockSage/StockSageDrawdown.swift#L29-L55) |
| [Salehman AI](https://github.com/swonyu/salehman-ai-desktop) | With model access off, even `127.0.0.1` is rejected. Turn it on and `localhost.example.invalid` still fails.<br>[Endpoint check](https://github.com/swonyu/salehman-ai-desktop/blob/e9347145a9e6a5401590bcc4620f01d705f9ad5a/README.md#check-model-endpoints-offline) · [URL rules in Swift](https://github.com/swonyu/salehman-ai-desktop/blob/e9347145a9e6a5401590bcc4620f01d705f9ad5a/Salehman%20AI/App/PublicAccess.swift#L14-L21) |

Some repositories are standalone public editions.
