# Saleh Alayed

I build web apps in Arabic and English with React, TypeScript and Node.js. I use Swift for native apps.

## [SLA Review](https://github.com/swonyu/sla-review)

**June beat the 90% target. Q2 fell short.** Of June’s 100 synthetic tickets, eight were cancelled and 85 of the remaining 92 closed on time (**92.4%**). The [PostgreSQL query for Q2](https://github.com/swonyu/sla-review/blob/17762c4e9f257a81377ae0a957fc33020938c581/src/server/quarters.ts#L2-L36) counts 115 of 128 on time (**89.8%**).

[Open June](https://swonyu.github.io/sla-review/) · [What would close the gap?](https://swonyu.github.io/sla-review/#quarter/2026-Q2) · [Investigate July](https://swonyu.github.io/sla-review/verify.html#incident) · [Build and test results](https://github.com/swonyu/sla-review/actions/workflows/verify.yml)

[![June met the 90% target. The gauge shows 92.4% and the grid shows all 100 tickets with seven late and eight cancelled.](docs/sla-review.png)](https://swonyu.github.io/sla-review/)

**One ticket or two?** If one late ticket had closed on time, Q2 would have passed at 116 of 128. Adding new tickets raises the total too, so it takes two on-time closures to reach 117 of 130.

**July’s export missed a ticket.** It closed exactly at midnight in Riyadh. [Compare the files](https://swonyu.github.io/sla-review/verify.html#source) and choose **Omit midnight ticket**. The export drops from 90.0% to 88.9%. [Check the cutoff tests](https://github.com/swonyu/sla-review/blob/17762c4e9f257a81377ae0a957fc33020938c581/tests/server/incident.test.ts#L15-L82).

[Try May’s deadline](https://swonyu.github.io/sla-review/#policy/2026-05) · [Test a one-millisecond change](https://swonyu.github.io/sla-review/verify.html) · [Follow 11 tickets from MongoDB to PostgreSQL](https://github.com/swonyu/sla-review/blob/17762c4e9f257a81377ae0a957fc33020938c581/integrations/mongodb/README.md)

[Run the Node.js service locally](https://github.com/swonyu/sla-review#run-the-full-app) to try [GraphQL reads](https://github.com/swonyu/sla-review/blob/17762c4e9f257a81377ae0a957fc33020938c581/src/server/api.ts#L108-L153) and [REST writes](https://github.com/swonyu/sla-review/blob/17762c4e9f257a81377ae0a957fc33020938c581/src/server/api.ts#L72-L102). If GraphQL says Q2 needs three more on-time closures, [the client rejects the report](https://github.com/swonyu/sla-review/blob/17762c4e9f257a81377ae0a957fc33020938c581/src/client/reportValidation.ts#L101-L119). Two would reach 90%.

When [two reviewers save the same revision](https://github.com/swonyu/sla-review/blob/17762c4e9f257a81377ae0a957fc33020938c581/tests/server/app.test.ts#L109-L130), one save succeeds and the other returns HTTP 409. [React keeps the draft](https://github.com/swonyu/sla-review/blob/17762c4e9f257a81377ae0a957fc33020938c581/src/client/ReviewPanel.tsx#L98-L164) so the second reviewer can check the newer decision. [Reproduce the conflict with curl](https://github.com/swonyu/sla-review/blob/17762c4e9f257a81377ae0a957fc33020938c581/docs/api.md#save-and-complete-a-review).

[Measure GraphQL reads](https://github.com/swonyu/sla-review/blob/17762c4e9f257a81377ae0a957fc33020938c581/docs/performance.md#run-a-fresh-comparison) · [Measure review saves](https://github.com/swonyu/sla-review/blob/17762c4e9f257a81377ae0a957fc33020938c581/docs/review-writes.md#reproduce) · [Rehearse a restore](https://github.com/swonyu/sla-review#can-a-restore-lose-a-review) · [90,000 rows, one missing ticket](https://github.com/swonyu/sla-review/blob/17762c4e9f257a81377ae0a957fc33020938c581/integrations/postgresql/README.md#can-90000-rows-hide-a-missing-ticket)

## More projects you can run

[View results for all seven checks](https://github.com/swonyu/swonyu/actions/workflows/projects.yml). Each uses sample data. The run guides and code links point to the exact commits under test.

| Project | What to try |
| --- | --- |
| [Career Finder](https://github.com/swonyu/career-finder) | Edit a profile in two tabs. Check the newer draft to merge changes to different fields. For the same field, choose which edit to keep.<br>[Two-tab check](https://github.com/swonyu/career-finder/blob/066e39e8073e01eae2d5f5f39f07ebc53bfb16e4/web/README.md#what-if-two-tabs-save-the-same-draft) · [Revision check in TypeScript](https://github.com/swonyu/career-finder/blob/066e39e8073e01eae2d5f5f39f07ebc53bfb16e4/web/app/phone/vault.ts#L398-L435) |
| [Sahilo](https://github.com/swonyu/sahilo) | Three episodes on one account count once. A series needs qualifying views from at least three opted-in accounts in 30 days.<br>[Movie and TV check](https://github.com/swonyu/sahilo/blob/44ece8e6686f34cd287cd15ed7971402054e7c07/README.md#check-movie-and-tv-picks) · [Ranking in Node.js](https://github.com/swonyu/sahilo/blob/44ece8e6686f34cd287cd15ed7971402054e7c07/gateway/community-popularity.mjs#L2-L73) |
| [Noiee](https://github.com/swonyu/noiee-mac) | Stop a reply and keep the text so far. If the connection drops, the app won’t resend the request.<br>[Stream check](https://github.com/swonyu/noiee-mac/blob/3178fe367d13a017cd89ad507f8786495d103de8/README.md#test-streaming-offline) · [Stream handling in Node.js](https://github.com/swonyu/noiee-mac/blob/3178fe367d13a017cd89ad507f8786495d103de8/app/chat-runs.mjs#L759-L870) |
| [Nulaya](https://github.com/swonyu/nulaya) | An abaya at SAR 210 with free delivery beats the same one at SAR 190 plus SAR 50 delivery.<br>[Price check](https://github.com/swonyu/nulaya/blob/e25acf4b5bb8cd7cae3f6291c712ebd16de555aa/README.md#compare-two-offers) · [Offer comparison in TypeScript](https://github.com/swonyu/nulaya/blob/e25acf4b5bb8cd7cae3f6291c712ebd16de555aa/packages/core/index.ts#L462-L503) |
| [Sanad](https://github.com/swonyu/sanad-evidence-lab) | Ask **وش اسوي لو اللابتوب ضاع؟** Hybrid search cites `SEC-01`. The sample policy says to report the loss within 60 minutes of discovery. Ask **كم قيمة غرامة فقدان الجهاز؟** It withholds the citation because the policy never mentions a fine.<br>[Try both questions](https://github.com/swonyu/sanad-evidence-lab/blob/4319e86acb6d8067cd648266fc3f96d34dea3eae/docs/ARCHITECTURE.md#one-policy-two-questions) · [Evidence selection in Python](https://github.com/swonyu/sanad-evidence-lab/blob/4319e86acb6d8067cd648266fc3f96d34dea3eae/sanad/engine.py#L177-L212) |
| [StockSage](https://github.com/swonyu/stocksage-research) | Prices of 100, 80, 90 and 120 show a 20% drop with two points below the prior high.<br>[Drawdown check](https://github.com/swonyu/stocksage-research/blob/5278cb91801fadf8aaff69a027a8f241c89d0dbf/README.md#check-drawdown-offline) · [Drawdown in Swift](https://github.com/swonyu/stocksage-research/blob/5278cb91801fadf8aaff69a027a8f241c89d0dbf/StockSage/Sources/StockSage/StockSageDrawdown.swift#L29-L55) |
| [Salehman AI](https://github.com/swonyu/salehman-ai-desktop) | Turn off model access to block local requests. Turn it on and lookalike hosts still fail.<br>[Endpoint check](https://github.com/swonyu/salehman-ai-desktop/blob/9f6469f45eb4aa724b16f4f4cb5bb4fac13324d7/README.md#check-model-endpoints-offline) · [URL rules in Swift](https://github.com/swonyu/salehman-ai-desktop/blob/9f6469f45eb4aa724b16f4f4cb5bb4fac13324d7/Salehman%20AI/App/PublicAccess.swift#L14-L21) |

[Browse all 27 projects by example](https://github.com/swonyu/swonyu/blob/main/PROJECTS.md)

Some repositories are standalone public editions.
