# Saleh Alayed

I build web apps in Arabic and English with React, TypeScript and Node.js. I use Swift for native apps.

## [SLA Review](https://github.com/swonyu/sla-review)

**June beat the 90% target. Q2 fell short.** Of June’s 100 synthetic tickets, eight were cancelled and 85 of the remaining 92 closed on time (**92.4%**). The [PostgreSQL query for Q2](https://github.com/swonyu/sla-review/blob/185b90b6c25968ab9e6d328bc430ad88ca2692b1/src/server/quarters.ts#L2-L36) counts 115 of 128 on time (**89.8%**).

[Open June](https://swonyu.github.io/sla-review/) · [What would close the gap?](https://swonyu.github.io/sla-review/#quarter/2026-Q2) · [Investigate July](https://swonyu.github.io/sla-review/verify.html#incident) · [Build and test results](https://github.com/swonyu/sla-review/actions/workflows/verify.yml)

[![June met the 90% target. The gauge shows 92.4% and the grid shows all 100 tickets with seven late and eight cancelled.](docs/sla-review.png)](https://swonyu.github.io/sla-review/)

**One ticket or two?** If one late ticket had closed on time, Q2 would have passed at 116 of 128. Adding new tickets raises the total too, so it takes two on-time closures to reach 117 of 130.

**One microsecond late.** Two tickets opened together. The first closed in exactly 60 minutes. The second took `01:00:00.000001`. Only the first [met the deadline](https://github.com/swonyu/sla-review/blob/185b90b6c25968ab9e6d328bc430ad88ca2692b1/scripts/audit.mjs#L94-L100). [Follow both tickets through SQL, GraphQL and the export](https://github.com/swonyu/sla-review/blob/185b90b6c25968ab9e6d328bc430ad88ca2692b1/tests/server/report-integrity.test.ts#L127-L166).

**July’s export missed a ticket.** It closed exactly at midnight in Riyadh. [Compare the files](https://swonyu.github.io/sla-review/verify.html#source) and choose **Omit midnight ticket**. The export drops from 90.0% to 88.9%. [Check the cutoff tests](https://github.com/swonyu/sla-review/blob/185b90b6c25968ab9e6d328bc430ad88ca2692b1/tests/server/incident.test.ts#L15-L82).

[Try May’s deadline](https://swonyu.github.io/sla-review/#policy/2026-05) · [Test a one-millisecond change](https://swonyu.github.io/sla-review/verify.html) · [Follow 11 tickets from MongoDB to PostgreSQL](https://github.com/swonyu/sla-review/blob/185b90b6c25968ab9e6d328bc430ad88ca2692b1/integrations/mongodb/README.md)

[Run the Node.js service locally](https://github.com/swonyu/sla-review#run-the-full-app) to try [GraphQL reads](https://github.com/swonyu/sla-review/blob/185b90b6c25968ab9e6d328bc430ad88ca2692b1/src/server/api.ts#L108-L153) and [REST writes](https://github.com/swonyu/sla-review/blob/185b90b6c25968ab9e6d328bc430ad88ca2692b1/src/server/api.ts#L72-L102). If GraphQL says Q2 needs three more on-time closures, [the client rejects the report](https://github.com/swonyu/sla-review/blob/185b90b6c25968ab9e6d328bc430ad88ca2692b1/src/client/reportValidation.ts#L104-L123). Two would reach 90%.

When [two reviewers save the same revision](https://github.com/swonyu/sla-review/blob/185b90b6c25968ab9e6d328bc430ad88ca2692b1/tests/server/app.test.ts#L109-L130), one save succeeds and the other returns HTTP 409. [React keeps the draft](https://github.com/swonyu/sla-review/blob/185b90b6c25968ab9e6d328bc430ad88ca2692b1/src/client/ReviewPanel.tsx#L102-L168) while the second reviewer loads the latest decision and chooses again. [Reproduce the conflict with curl](https://github.com/swonyu/sla-review/blob/185b90b6c25968ab9e6d328bc430ad88ca2692b1/docs/api.md#save-and-complete-a-review).

[Measure GraphQL reads](https://github.com/swonyu/sla-review/blob/185b90b6c25968ab9e6d328bc430ad88ca2692b1/docs/performance.md#run-a-fresh-comparison) · [Measure review saves](https://github.com/swonyu/sla-review/blob/185b90b6c25968ab9e6d328bc430ad88ca2692b1/docs/review-writes.md#reproduce) · [Rehearse a restore](https://github.com/swonyu/sla-review#can-a-restore-lose-a-review) · [90,000 rows, one missing ticket](https://github.com/swonyu/sla-review/blob/185b90b6c25968ab9e6d328bc430ad88ca2692b1/integrations/postgresql/README.md#can-90000-rows-hide-a-missing-ticket)

## More projects you can run

[View results for all seven checks](https://github.com/swonyu/swonyu/actions/workflows/projects.yml). Each uses sample data. The run guides and code links point to the exact commits under test.

| Project | What to try |
| --- | --- |
| [Career Finder](https://github.com/swonyu/career-finder) | Edit a profile in two tabs. Check the newer draft to merge changes to different fields. For the same field, choose which edit to keep.<br>[Two-tab check](https://github.com/swonyu/career-finder/blob/46d06ad0bdc87ff838d6dda422993cec9b94d054/web/README.md#what-if-two-tabs-save-the-same-draft) · [Revision check in TypeScript](https://github.com/swonyu/career-finder/blob/46d06ad0bdc87ff838d6dda422993cec9b94d054/web/app/phone/vault.ts#L398-L435) |
| [Sahilo](https://github.com/swonyu/sahilo) | Three episodes on one account count once. A series needs qualifying views from at least three opted-in accounts in 30 days.<br>[Movie and TV check](https://github.com/swonyu/sahilo/blob/bd84e1a43544b24f2b477631ff09e23b6ee379a6/README.md#check-movie-and-tv-picks) · [Ranking in Node.js](https://github.com/swonyu/sahilo/blob/bd84e1a43544b24f2b477631ff09e23b6ee379a6/gateway/community-popularity.mjs#L2-L73) |
| [Noiee](https://github.com/swonyu/noiee-mac) | Stop a reply and keep the text so far. If the connection drops, the app won’t resend the request.<br>[Stream check](https://github.com/swonyu/noiee-mac/blob/ac83d0ffacf1465a34a49ec8dc823bdac2df67d3/README.md#test-streaming-offline) · [Stream handling in Node.js](https://github.com/swonyu/noiee-mac/blob/ac83d0ffacf1465a34a49ec8dc823bdac2df67d3/app/chat-runs.mjs#L795-L871) |
| [Nulaya](https://github.com/swonyu/nulaya) | An abaya at SAR 210 with free delivery beats the same one at SAR 190 plus SAR 50 delivery.<br>[Price check](https://github.com/swonyu/nulaya/blob/781802b8b4cbe0f4b8eb0f6a38cc2a9712cfc066/README.md#compare-two-offers) · [Offer comparison in TypeScript](https://github.com/swonyu/nulaya/blob/781802b8b4cbe0f4b8eb0f6a38cc2a9712cfc066/packages/core/index.ts#L462-L503) |
| [Sanad](https://github.com/swonyu/sanad-evidence-lab) | Ask **وش اسوي لو اللابتوب ضاع؟** Hybrid search cites `SEC-01`. The sample policy says to report the loss within 60 minutes of discovery. Ask **كم قيمة غرامة فقدان الجهاز؟** It withholds the citation because the policy never mentions a fine.<br>[Try both questions](https://github.com/swonyu/sanad-evidence-lab/blob/3044d4b5ec290d3fe858633f61156ecd88439c27/docs/ARCHITECTURE.md#one-policy-two-questions) · [Evidence selection in Python](https://github.com/swonyu/sanad-evidence-lab/blob/3044d4b5ec290d3fe858633f61156ecd88439c27/sanad/engine.py#L178-L216) |
| [StockSage](https://github.com/swonyu/stocksage-research) | Prices of 100, 80, 90 and 120 show a 20% drop with two points below the prior high.<br>[Drawdown check](https://github.com/swonyu/stocksage-research/blob/9ebdcd50c0b90b0e9be74e87a5591b9d57f9ab1e/README.md#check-drawdown-offline) · [Drawdown in Swift](https://github.com/swonyu/stocksage-research/blob/9ebdcd50c0b90b0e9be74e87a5591b9d57f9ab1e/StockSage/Sources/StockSage/StockSageDrawdown.swift#L29-L55) |
| [Salehman AI](https://github.com/swonyu/salehman-ai-desktop) | Turn off model access to block local requests. Turn it on and lookalike hosts still fail.<br>[Endpoint check](https://github.com/swonyu/salehman-ai-desktop/blob/75c68a896d083732c92c49527f117cee34a6ff63/README.md#check-model-endpoints-offline) · [URL rules in Swift](https://github.com/swonyu/salehman-ai-desktop/blob/75c68a896d083732c92c49527f117cee34a6ff63/Salehman%20AI/App/PublicAccess.swift#L14-L21) |

**What happens when the handbook changes?** The museum books its photography bench in 40-minute sessions. How many can you book per day? The policy never says. With three candidates per search, Sanad initially passed 36 of [64 museum and radio questions](https://github.com/swonyu/sanad-evidence-lab/blob/3044d4b5ec290d3fe858633f61156ecd88439c27/docs/EXPERIMENTS.md#two-new-policy-collections). Those same questions guided the fixes. All 64 now pass as regression tests.

[Browse all 27 projects by example](https://github.com/swonyu/swonyu/blob/main/PROJECTS.md)

Some repositories are standalone public editions.
