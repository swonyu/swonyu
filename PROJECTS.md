# Projects by example

## [SLA Review](https://github.com/swonyu/sla-review)

**Whose note ends up on the report?** In the [PostgreSQL experiment](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/integrations/postgresql/README.md#read-the-result), eight connections read revision 0 of May’s report before any of them can save. [One save succeeds and seven return 409](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/integrations/postgresql/test/concurrency.ts#L159-L197). The next GraphQL read must return the note and assignment from the same successful save.

**Why show six decimal places?** Under a 60-minute limit, an extra microsecond makes a ticket late. [The ticket panel](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/src/client/locale.ts#L62-L78) computes the duration from both timestamps. [The browser test](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/tests/browser/precision.spec.ts#L7-L41) checks that `01:00:00.000001` and the limit fit on a 320-pixel screen in Arabic and English. [See how the CSS wraps long times](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/src/client/style.css#L597-L609).

## Seven more projects from my profile

- [Career Finder](https://github.com/swonyu/career-finder/blob/46d06ad0bdc87ff838d6dda422993cec9b94d054/docs/development.md#repeat-the-conflict-in-indexeddb) · Add `?utm_source=demo` to a saved job link. The [duplicate check](https://github.com/swonyu/career-finder/blob/46d06ad0bdc87ff838d6dda422993cec9b94d054/web/app/phone/model.ts#L54-L65) still recognizes the job.
- [Sahilo](https://github.com/swonyu/sahilo/blob/5f8417a21be05e31a9fe5059633a7f551f2a3e81/docs/development.md#check-why-an-episode-waits-for-a-choice) · Episode one’s [4K approval](https://github.com/swonyu/sahilo/blob/5f8417a21be05e31a9fe5059633a7f551f2a3e81/frontend/src/routes/Player/playbackPolicy.js#L30-L33) doesn’t carry over to episode two.
- [Noiee](https://github.com/swonyu/noiee-mac/blob/ac83d0ffacf1465a34a49ec8dc823bdac2df67d3/docs/development.md#reproduce-it-without-a-model) · The model sends `[DONE]` without a finish reason. Noiee [keeps the text and flags an error](https://github.com/swonyu/noiee-mac/blob/ac83d0ffacf1465a34a49ec8dc823bdac2df67d3/app/chat-runs.mjs#L820-L871).
- [Nulaya](https://github.com/swonyu/nulaya/blob/781802b8b4cbe0f4b8eb0f6a38cc2a9712cfc066/packages/core/README.md#when-delivery-changes-the-result) · Set delivery to SAR 20 on the SAR 190 abaya. [Both stores tie](https://github.com/swonyu/nulaya/blob/781802b8b4cbe0f4b8eb0f6a38cc2a9712cfc066/packages/core/index.ts#L492-L503) at SAR 210.
- [Sanad](https://github.com/swonyu/sanad-evidence-lab/blob/a190876a066c18affeb00bc1249f11e22f1c161a/docs/ARCHITECTURE.md#one-policy-two-questions) · Ask **كم قيمة غرامة فقدان الجهاز؟** Hybrid search [withholds the citation](https://github.com/swonyu/sanad-evidence-lab/blob/a190876a066c18affeb00bc1249f11e22f1c161a/sanad/details.py#L326-L357) because the sample policy says to report the loss within 60 minutes of discovery and never mentions a fine.
- [StockSage Research](https://github.com/swonyu/stocksage-research/blob/9ebdcd50c0b90b0e9be74e87a5591b9d57f9ab1e/docs/DRAWDOWN.md) · Four sample prices fall below the peak. A [return to the peak](https://github.com/swonyu/stocksage-research/blob/9ebdcd50c0b90b0e9be74e87a5591b9d57f9ab1e/StockSage/Sources/StockSage/StockSageDrawdown.swift#L32-L53) splits them into runs of one and three.
- [Salehman AI](https://github.com/swonyu/salehman-ai-desktop/blob/75c68a896d083732c92c49527f117cee34a6ff63/docs/LOCAL_MODELS.md#follow-one-vllm-request) · The study edition lets you save a local model address while [requests stay disabled](https://github.com/swonyu/salehman-ai-desktop/blob/75c68a896d083732c92c49527f117cee34a6ff63/Salehman%20AI/App/PublicAccess.swift#L40-L65).

## Apps and tools

### Matching words and numbers

- [Halal Analyzer](https://github.com/swonyu/halal-analyzer-ios/blob/main/README.md#how-it-works) · The [ingredient matcher](https://github.com/swonyu/halal-analyzer-ios/blob/main/Core/IngredientAnalyzer.swift#L3-L10) skips `ham` inside `chamomile`.
- [Local LLM Router](https://github.com/swonyu/local-llm-router/blob/main/README.md#try-it-without-a-model) · The [classifier](https://github.com/swonyu/local-llm-router/blob/main/router.py#L198-L209) picks `coding` for `Summarize the test results` because `test` takes priority.
- [Rinwaa](https://github.com/swonyu/rinwaa-ios/blob/main/README.md#what-the-result-means) · The [Saudi number parser](https://github.com/swonyu/rinwaa-ios/blob/main/Core/SaudiNumber.swift#L99-L112) rejects an extra zero after `+966`.

### Keeping the right version

- [Lumina](https://github.com/swonyu/lumina-coach-ios/blob/main/README.md#try-it) · [Save a meal](https://github.com/swonyu/lumina-coach-ios/blob/main/Core/Features/MealLogging/MealLog.swift#L31-L59) named `Example` with 150 calories. Reopen the journal and check Recent Meals.
- [Neon Horizon](https://github.com/swonyu/neon-horizon-desktop/blob/0f04e20f49deb24e95592691f24d75397a08e5fd/README.md#undo) · Move a Dock icon after applying a layout. [Undo leaves the new arrangement alone](https://github.com/swonyu/neon-horizon-desktop/blob/0f04e20f49deb24e95592691f24d75397a08e5fd/dock.py#L304-L315).
- [Streamio Native](https://github.com/swonyu/streamio-native/blob/main/README.md#try-it-without-a-provider) · On Android, switch movies while the first request is pending. A [late failure](https://github.com/swonyu/streamio-native/blob/main/android/app/src/main/java/org/example/streamio/CatalogBrowser.kt#L64-L78) can’t replace the second movie’s stream.

### Checking measurements

- [iPhone Performance Lab](https://github.com/swonyu/iphone-performance-lab/blob/main/README.md#reading-a-sample) · A Metal buffer copy can [pass its output checks](https://github.com/swonyu/iphone-performance-lab/blob/main/Sources/PerformanceCore/GPUCounterReader.swift#L94-L116) even when GPU timing is unavailable.
- [FordScope](https://github.com/swonyu/fordscope-diagnostics/blob/eb30b75d02533eb1f0db55d88069d92ca19bee02/README.md#try-the-simulator) · The simulator returns `0F A0`. The [RPM decoder](https://github.com/swonyu/fordscope-diagnostics/blob/eb30b75d02533eb1f0db55d88069d92ca19bee02/src/fordscope/obd/pids.py#L14-L19) divides 4,000 by four to get 1,000 rpm.
- [GE Flips for Mac](https://github.com/swonyu/ge-flips-desktop/blob/main/README.md#try-the-sample) · A sample quote labeled **1 hr** misses the [one-hour cutoff](https://github.com/swonyu/ge-flips-desktop/blob/main/Sources/ExchangeCore/Screening.swift#L22-L34) at 4,537 seconds.

### Audio, playback and game settings

- [Steady Audio](https://github.com/swonyu/SteadyAudio/blob/main/README.md#build-and-run) · In the offline test, the [audio route](https://github.com/swonyu/SteadyAudio/blob/main/steady/Policy.swift#L105-L128) includes the alert service before it plays a sound.
- [Stremio playback preset](https://github.com/swonyu/stremio-preset/blob/main/README.md#check-the-numbers) · Change the cache from 10 GiB to 5 GiB. The [offline check](https://github.com/swonyu/stremio-preset/blob/main/check.py#L16-L19) catches the mismatch if you leave the byte count unchanged.
- [Mac Game Tools](https://github.com/swonyu/mac-game-tools/blob/9ff6dee701832f54f1479dfc44471adf78fde18a/README.md#start-with-a-sample) · [Preview a switch to DXMT](https://github.com/swonyu/mac-game-tools/blob/9ff6dee701832f54f1479dfc44471adf78fde18a/switch-renderer.sh#L4-L12) without changing the CrossOver renderer.

## Games

- [Afterglow Dispatch](https://github.com/swonyu/afterglow-dispatch/blob/85d5360976dc56ae7b70ebdc082476d4c78a42b1/README.md#if-the-gate-closes-on-retry) · On a retry in room 3, the gate can close while your [echo walks back](https://github.com/swonyu/afterglow-dispatch/blob/85d5360976dc56ae7b70ebdc082476d4c78a42b1/Sources/EchoCore/GameEngine.swift#L152-L186) to the relay.
- [Bough & Brook](https://github.com/swonyu/bough-and-brook/blob/main/README.md#why-a-watered-tree-can-score-zero) · A shaded tree [carries water](https://github.com/swonyu/bough-and-brook/blob/main/PocketOrchard/Core/OrchardEngine.swift#L188-L206) to a sunny neighbor but scores nothing itself.
- [Luma Tangle](https://github.com/swonyu/luma-tangle/blob/main/README.md#trace-a-crossing) · In level 19, light entering the crossing from the west [exits only to the east](https://github.com/swonyu/luma-tangle/blob/main/Sources/GameCore/BoardEngine.swift#L173-L185).
- [Orbit Atelier](https://github.com/swonyu/orbit-atelier-game/blob/5b431e1e515cf6d083a7951e54d2d4cdd118d516/README.md#compare-a-flight-with-its-preview) · The [flight preview](https://github.com/swonyu/orbit-atelier-game/blob/5b431e1e515cf6d083a7951e54d2d4cdd118d516/Core/OrbitCore.swift#L158-L168) includes the landing even if the craft docks between samples.
- [Quayweft](https://github.com/swonyu/quayweft-harbor-puzzles/blob/a893d74ee5ce1377e30633b2b87d05a2f9171611/README.md#read-the-buoy-forecast) · [Wait fails](https://github.com/swonyu/quayweft-harbor-puzzles/blob/a893d74ee5ce1377e30633b2b87d05a2f9171611/Sources/TidekeeperCore/HarborRules.swift#L108-L141) if a buoy would hit an undocked boat on the next turn.
- [Honeydune Bakery](https://github.com/swonyu/honeydune-bakery/blob/4b63d5020c80a3c22dc09f3cfe0bbb03509f753b/README.md#serve-one-croissant) · The first croissant [scores once](https://github.com/swonyu/honeydune-bakery/blob/4b63d5020c80a3c22dc09f3cfe0bbb03509f753b/HoneyduneTests/SoloReplayTests.swift#L26-L43), even after two reloads.
- [One More Round](https://github.com/swonyu/one-more-round/blob/036c818b106385db11426dfddd61009492fd96ca/README.md#offline-checks) · When two sessions share a save, the [older session](https://github.com/swonyu/one-more-round/blob/036c818b106385db11426dfddd61009492fd96ca/Tests/SavePolicy.cpp#L75-L82) can’t overwrite newer progress.
