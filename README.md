# Saleh Alayed

I build Arabic and English apps with React, TypeScript, Node.js and Swift.

## [SLA Review](https://github.com/swonyu/sla-review)

**Could a team cut its deadline from 60 to 55 minutes and still meet a 90% target?** In this example, the team hits **90.2%** if the new limit applies only to tickets opened from June 16. Apply it to every ticket closed in June and the result drops to **87.0%**.

[**Change the deadline**](https://swonyu.github.io/sla-review/#policy/2026-06/90/55/exclude/2026-06-16) · [Preview 27 projects](https://github.com/swonyu/swonyu/blob/main/docs/Saleh-Alayed-Portfolio.pdf) · [Download PDF](https://github.com/swonyu/swonyu/raw/refs/heads/main/docs/Saleh-Alayed-Portfolio.pdf) · [Browse by example](https://github.com/swonyu/swonyu/blob/main/PROJECTS.md)

Try **54 minutes**. One more ticket misses the deadline and the rate falls to **89.1%**. You can inspect the changed tickets and download the proposal in Arabic and English. The [original June report](https://swonyu.github.io/sla-review/) stays at 92.4% after excluding eight cancellations. No sign-in required.

[Run the check](https://github.com/swonyu/sla-review/blob/fe93446a81e83ba59120bf1213370319dfe86a07/README.md#a-shorter-deadline-halfway-through-the-month) · [Client handover in English and Arabic](https://github.com/swonyu/swonyu/blob/main/Client-Handover.md) · [Test results](https://github.com/swonyu/sla-review/actions/workflows/verify.yml)

[Which assignment survived the restart?](https://github.com/swonyu/sla-review/blob/fe93446a81e83ba59120bf1213370319dfe86a07/docs/service.md) Eight edits competed for one revision. The local service kept one assignment and rejected a stale edit after restarting.

**Standalone public editions** · [Salehman AI for Mac](https://github.com/swonyu/salehman-ai-desktop) · [StockSage Research](https://github.com/swonyu/stocksage-research) · [Noiee for Mac](https://github.com/swonyu/noiee-mac)

[![June met the 90% target. The gauge shows 92.4% and the grid shows all 100 tickets with seven late and eight cancelled.](docs/sla-review.png)](https://swonyu.github.io/sla-review/)

## Open source

[Five of my fixes merged in Dreamshift](https://github.com/swonyu/swonyu/blob/main/Open-source.md), formerly Taskdesk. The latest started with a [spreadsheet preview that looked complete](https://github.com/taskdeskdev/taskdesk/issues/4957). A final empty record disappeared along with the warning that the file exceeded 3,000 rows. [Read the fix](https://github.com/taskdeskdev/taskdesk/pull/4959) · [Reproduce three spreadsheet bugs](https://github.com/swonyu/swonyu/blob/main/Open-source.md#three-spreadsheet-bugs-you-can-reproduce) · [A bug I reported that another contributor fixed](https://github.com/swonyu/swonyu/blob/main/Open-source.md#a-bug-another-contributor-fixed)

## How SLA Review handles deadlines and missing tickets

[React compares the two rules](https://github.com/swonyu/sla-review/blob/fe93446a81e83ba59120bf1213370319dfe86a07/src/client/PolicyResult.tsx) · [Local Node service runs the PostgreSQL calculation](https://github.com/swonyu/sla-review/blob/fe93446a81e83ba59120bf1213370319dfe86a07/src/server/proposal.ts) · [The browser checks the response](https://github.com/swonyu/sla-review/blob/fe93446a81e83ba59120bf1213370319dfe86a07/src/client/api.ts#L108-L130) · [Two outcomes change while the total stays the same](https://github.com/swonyu/sla-review/blob/fe93446a81e83ba59120bf1213370319dfe86a07/tests/server/proposal.test.ts)

[Investigate July’s missing ticket](https://swonyu.github.io/sla-review/verify.html#incident). A one-ticket difference turns 88.9% into 90.0%. Restoring the row count alone can still leave the wrong ticket in the report.

<details>
<summary>More engineering examples · SQL, conflicting saves, recovery and performance</summary>

**One microsecond late.** The limit was 60 minutes. One ticket took `01:00:00.000001`. The browser lost that last digit and rejected the whole report. [See the JavaScript calculation](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/scripts/audit.mjs#L94-L100) · [Trace it through SQL, GraphQL and the export](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/tests/server/report-integrity.test.ts#L127-L166) · [Read the pull request](https://github.com/swonyu/sla-review/pull/9)

**[One ticket or two?](https://swonyu.github.io/sla-review/#quarter/2026-Q2)** Q2 needed 116 on time out of 128. It had 115. Adding new tickets also raises the denominator, so it takes two on-time closures to reach 117 of 130.

**[Compare July’s files](https://swonyu.github.io/sla-review/verify.html#source)** and choose **Omit midnight ticket**. The export falls from 90.0% to 88.9%. Choose **Download handover** in the July investigation for the bilingual summary. [Check both languages](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/tests/browser/incident.spec.ts#L44-L64) · [Check the Riyadh cutoff](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/tests/server/incident.test.ts#L15-L82) · [Try May’s deadline](https://swonyu.github.io/sla-review/#policy/2026-05) · [Test a one-millisecond change](https://swonyu.github.io/sla-review/verify.html)

**What runs behind the report**

[Run the Node.js service locally](https://github.com/swonyu/sla-review#run-the-full-app) for [GraphQL reads](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/src/server/api.ts#L108-L153) and [REST writes](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/src/server/api.ts#L72-L102). If the API says Q2 needs three more on-time closures, [the client rejects the report](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/src/client/reportValidation.ts#L107-L126).

When [two reviewers save the same revision](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/tests/server/app.test.ts#L109-L130), one gets HTTP 409. [React keeps the draft](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/src/client/ReviewPanel.tsx#L102-L168) while that reviewer checks the newer decision. [Reproduce the conflict with curl](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/docs/api.md#save-and-complete-a-review).

[Follow 11 tickets from MongoDB to PostgreSQL](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/integrations/mongodb/README.md) · [90,000 rows, one missing ticket](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/integrations/postgresql/README.md#can-90000-rows-hide-a-missing-ticket)

I reused monthly totals across fields, grouped tickets by local month before formatting dates and indexed closing times. In an [in-process benchmark](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/docs/performance.md#check-the-evidence) with 120,148 synthetic tickets, median GraphQL read time fell from **200.4 ms to 44.6 ms**.

[Reproduce the benchmark](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/docs/performance.md#run-a-fresh-comparison) · [Measure saves](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/docs/review-writes.md#reproduce) · [Rehearse a restore](https://github.com/swonyu/sla-review#can-a-restore-lose-a-review)

</details>

## More projects you can run

[View all eight project checks and the spreadsheet replay](https://github.com/swonyu/swonyu/actions/workflows/projects.yml). The guides and source links match the commits tested with sample data.

| Project | What to try |
| --- | --- |
| [Career Finder](https://github.com/swonyu/career-finder) | Check the profile edits saved in the other tab before merging changes to different fields. If both tabs set different values for the same field, choose which one to keep.<br>[Two-tab check](https://github.com/swonyu/career-finder/blob/46d06ad0bdc87ff838d6dda422993cec9b94d054/web/README.md#what-if-two-tabs-save-the-same-draft) · [Revision check in TypeScript](https://github.com/swonyu/career-finder/blob/46d06ad0bdc87ff838d6dda422993cec9b94d054/web/app/phone/vault.ts#L398-L435) |
| [Sahilo](https://github.com/swonyu/sahilo) | Three episodes on one account count once. A series needs qualifying views from at least three opted-in accounts in 30 days.<br>[Movie and TV check](https://github.com/swonyu/sahilo/blob/5f8417a21be05e31a9fe5059633a7f551f2a3e81/README.md#check-movie-and-tv-picks) · [Ranking in Node.js](https://github.com/swonyu/sahilo/blob/5f8417a21be05e31a9fe5059633a7f551f2a3e81/gateway/community-popularity.mjs#L2-L73) |
| [Noiee](https://github.com/swonyu/noiee-mac) | Stop a reply and keep the text so far. If the connection drops, the app won’t resend the request.<br>[Stream check](https://github.com/swonyu/noiee-mac/blob/ac83d0ffacf1465a34a49ec8dc823bdac2df67d3/README.md#test-streaming-offline) · [Stream handling in Node.js](https://github.com/swonyu/noiee-mac/blob/ac83d0ffacf1465a34a49ec8dc823bdac2df67d3/app/chat-runs.mjs#L795-L871) |
| [Nulaya](https://github.com/swonyu/nulaya) | An abaya at SAR 210 with free delivery beats the same one at SAR 190 plus SAR 50 delivery.<br>[Price check](https://github.com/swonyu/nulaya/blob/781802b8b4cbe0f4b8eb0f6a38cc2a9712cfc066/README.md#compare-two-offers) · [Offer comparison in TypeScript](https://github.com/swonyu/nulaya/blob/781802b8b4cbe0f4b8eb0f6a38cc2a9712cfc066/packages/core/index.ts#L462-L503) |
| [Sanad](https://github.com/swonyu/sanad-evidence-lab) | **وش اسوي لو اللابتوب ضاع؟** The policy gives 60 minutes from discovery to report it. **كم قيمة غرامة فقدان الجهاز؟** Sanad withholds the citation because the policy gives no fine.<br>[Try both questions](https://github.com/swonyu/sanad-evidence-lab/blob/a190876a066c18affeb00bc1249f11e22f1c161a/docs/ARCHITECTURE.md#one-policy-two-questions) · [Evidence selection in Python](https://github.com/swonyu/sanad-evidence-lab/blob/a190876a066c18affeb00bc1249f11e22f1c161a/sanad/engine.py#L178-L216) |
| [StockSage](https://github.com/swonyu/stocksage-research) | Prices of 100, 80, 90 and 120 show a 20% drop with two points below the prior high.<br>[Drawdown check](https://github.com/swonyu/stocksage-research/blob/9ebdcd50c0b90b0e9be74e87a5591b9d57f9ab1e/README.md#check-drawdown-offline) · [Drawdown in Swift](https://github.com/swonyu/stocksage-research/blob/9ebdcd50c0b90b0e9be74e87a5591b9d57f9ab1e/StockSage/Sources/StockSage/StockSageDrawdown.swift#L29-L55) |
| [Salehman AI](https://github.com/swonyu/salehman-ai-desktop) | Turn off model access to block local requests. Turn it on and lookalike hosts still fail.<br>[Endpoint check](https://github.com/swonyu/salehman-ai-desktop/blob/75c68a896d083732c92c49527f117cee34a6ff63/README.md#check-model-endpoints-offline) · [URL rules in Swift](https://github.com/swonyu/salehman-ai-desktop/blob/75c68a896d083732c92c49527f117cee34a6ff63/Salehman%20AI/App/PublicAccess.swift#L14-L21) |

**Does a 40-minute session imply a daily limit?** Sanad once cited the duration. With three candidates it first passed 36 of [64 museum and radio questions](https://github.com/swonyu/sanad-evidence-lab/blob/a190876a066c18affeb00bc1249f11e22f1c161a/docs/EXPERIMENTS.md#two-new-policy-collections). All 64 now pass on replay. [Try a different handbook](https://github.com/swonyu/sanad-evidence-lab/blob/a190876a066c18affeb00bc1249f11e22f1c161a/docs/EXPERIMENTS.md#what-color-is-the-ribbon).

Some repositories are standalone public editions.
