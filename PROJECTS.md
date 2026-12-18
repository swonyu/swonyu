# Projects by example

## [SLA Review](https://github.com/swonyu/sla-review)

**Whose note ends up on the report?** In the [PostgreSQL experiment](https://github.com/swonyu/sla-review/blob/17762c4e9f257a81377ae0a957fc33020938c581/integrations/postgresql/README.md#read-the-result), eight connections read revision 0 of May’s report before any of them can save. [One save succeeds and seven return 409](https://github.com/swonyu/sla-review/blob/17762c4e9f257a81377ae0a957fc33020938c581/integrations/postgresql/test/concurrency.ts#L159-L197). The next GraphQL read must return the note and assignment from the same successful save.

## Seven more projects from my profile

- [Career Finder](https://github.com/swonyu/career-finder/blob/main/docs/development.md#repeat-the-conflict-in-indexeddb) · Add `?utm_source=demo` to a saved job link. The [duplicate check](https://github.com/swonyu/career-finder/blob/main/web/app/phone/model.ts#L54-L65) still recognizes the job.
- [Sahilo](https://github.com/swonyu/sahilo/blob/44ece8e6686f34cd287cd15ed7971402054e7c07/docs/development.md#check-why-an-episode-waits-for-a-choice) · Episode one’s [4K approval](https://github.com/swonyu/sahilo/blob/44ece8e6686f34cd287cd15ed7971402054e7c07/frontend/src/routes/Player/playbackPolicy.js#L30-L33) doesn’t carry over to episode two.
- [Noiee](https://github.com/swonyu/noiee-mac/blob/main/docs/development.md#reproduce-it-without-a-model) · The model sends `[DONE]` without a finish reason. Noiee [keeps the text and flags an error](https://github.com/swonyu/noiee-mac/blob/main/app/chat-runs.mjs#L838-L868).
- [Nulaya](https://github.com/swonyu/nulaya/blob/main/packages/core/README.md#when-delivery-changes-the-result) · Set delivery to SAR 20 on the SAR 190 abaya. [Both stores tie](https://github.com/swonyu/nulaya/blob/main/packages/core/index.ts#L492-L503) at SAR 210.
- [Sanad](https://github.com/swonyu/sanad-evidence-lab/blob/4319e86acb6d8067cd648266fc3f96d34dea3eae/docs/ARCHITECTURE.md#one-policy-two-questions) · Ask **كم قيمة غرامة فقدان الجهاز؟** Hybrid search [withholds the citation](https://github.com/swonyu/sanad-evidence-lab/blob/4319e86acb6d8067cd648266fc3f96d34dea3eae/sanad/details.py#L226-L262) because the sample policy says to report the loss within 60 minutes of discovery and never mentions a fine.
- [StockSage Research](https://github.com/swonyu/stocksage-research/blob/main/docs/DRAWDOWN.md) · Four sample prices fall below the peak. A [return to the peak](https://github.com/swonyu/stocksage-research/blob/main/StockSage/Sources/StockSage/StockSageDrawdown.swift#L32-L53) splits them into runs of one and three.
- [Salehman AI](https://github.com/swonyu/salehman-ai-desktop/blob/main/docs/LOCAL_MODELS.md#follow-one-vllm-request) · The study edition lets you save a local model address while [requests stay disabled](https://github.com/swonyu/salehman-ai-desktop/blob/main/Salehman%20AI/App/PublicAccess.swift#L40-L65).

## Apps and tools

### Matching words and numbers

- [Halal Analyzer](https://github.com/swonyu/halal-analyzer-ios/blob/main/README.md#how-it-works) · The [ingredient matcher](https://github.com/swonyu/halal-analyzer-ios/blob/main/Core/IngredientAnalyzer.swift#L3-L10) skips `ham` inside `chamomile`.
- [Local LLM Router](https://github.com/swonyu/local-llm-router/blob/main/README.md#try-it-without-a-model) · The [classifier](https://github.com/swonyu/local-llm-router/blob/main/router.py#L198-L209) picks `coding` for `Summarize the test results` because `test` takes priority.
- [Rinwaa](https://github.com/swonyu/rinwaa-ios/blob/main/README.md#what-the-result-means) · The [Saudi number parser](https://github.com/swonyu/rinwaa-ios/blob/main/Core/SaudiNumber.swift#L99-L112) rejects an extra zero after `+966`.

### Keeping the right version

- [Lumina](https://github.com/swonyu/lumina-coach-ios/blob/main/README.md#try-it) · [Save a meal](https://github.com/swonyu/lumina-coach-ios/blob/main/Core/Features/MealLogging/MealLog.swift#L31-L59) named `Example` with 150 calories. Reopen the journal and check Recent Meals.
- [Neon Horizon](https://github.com/swonyu/neon-horizon-desktop/blob/main/README.md#undo) · Move a Dock icon after applying a layout. [Undo leaves the new arrangement alone](https://github.com/swonyu/neon-horizon-desktop/blob/main/dock.py#L304-L315).
- [Streamio Native](https://github.com/swonyu/streamio-native/blob/main/README.md#try-it-without-a-provider) · On Android, switch movies while the first request is pending. A [late failure](https://github.com/swonyu/streamio-native/blob/main/android/app/src/main/java/org/example/streamio/CatalogBrowser.kt#L64-L78) can’t replace the second movie’s stream.

### Checking measurements

- [iPhone Performance Lab](https://github.com/swonyu/iphone-performance-lab/blob/main/README.md#reading-a-sample) · A Metal buffer copy can [pass its output checks](https://github.com/swonyu/iphone-performance-lab/blob/main/Sources/PerformanceCore/GPUCounterReader.swift#L94-L116) even when GPU timing is unavailable.
- [FordScope](https://github.com/swonyu/fordscope-diagnostics/blob/main/README.md#try-the-simulator) · The simulator returns `0F A0`. The [RPM decoder](https://github.com/swonyu/fordscope-diagnostics/blob/main/src/fordscope/obd/pids.py#L14-L19) divides 4,000 by four to get 1,000 rpm.
- [GE Flips for Mac](https://github.com/swonyu/ge-flips-desktop/blob/main/README.md#try-the-sample) · A sample quote labeled **1 hr** misses the [one-hour cutoff](https://github.com/swonyu/ge-flips-desktop/blob/main/Sources/ExchangeCore/Screening.swift#L22-L34) at 4,537 seconds.

### Audio, playback and game settings

- [Steady Audio](https://github.com/swonyu/SteadyAudio/blob/main/README.md#build-and-run) · In the offline test, the [audio route](https://github.com/swonyu/SteadyAudio/blob/main/steady/Policy.swift#L105-L128) includes the alert service before it plays a sound.
- [Stremio playback preset](https://github.com/swonyu/stremio-preset/blob/main/README.md#check-the-numbers) · Change the cache from 10 GiB to 5 GiB. The [offline check](https://github.com/swonyu/stremio-preset/blob/main/check.py#L16-L19) catches the mismatch if you leave the byte count unchanged.
- [Mac Game Tools](https://github.com/swonyu/mac-game-tools/blob/main/README.md#start-with-a-sample) · [Preview a switch to DXMT](https://github.com/swonyu/mac-game-tools/blob/main/switch-renderer.sh#L4-L12) without changing the CrossOver renderer.

## Games

- [Afterglow Dispatch](https://github.com/swonyu/afterglow-dispatch/blob/main/README.md#if-the-gate-closes-on-retry) · On a retry in room 3, the gate can close while your [echo walks back](https://github.com/swonyu/afterglow-dispatch/blob/main/Sources/EchoCore/GameEngine.swift#L152-L186) to the relay.
- [Bough & Brook](https://github.com/swonyu/bough-and-brook/blob/main/README.md#why-a-watered-tree-can-score-zero) · A shaded tree [carries water](https://github.com/swonyu/bough-and-brook/blob/main/PocketOrchard/Core/OrchardEngine.swift#L188-L206) to a sunny neighbor but scores nothing itself.
- [Luma Tangle](https://github.com/swonyu/luma-tangle/blob/main/README.md#trace-a-crossing) · In level 19, light entering the crossing from the west [exits only to the east](https://github.com/swonyu/luma-tangle/blob/main/Sources/GameCore/BoardEngine.swift#L173-L185).
- [Orbit Atelier](https://github.com/swonyu/orbit-atelier-game/blob/main/README.md#compare-a-flight-with-its-preview) · The [flight preview](https://github.com/swonyu/orbit-atelier-game/blob/main/Core/OrbitCore.swift#L158-L168) includes the landing even if the craft docks between samples.
- [Quayweft](https://github.com/swonyu/quayweft-harbor-puzzles/blob/main/README.md#read-the-buoy-forecast) · [Wait fails](https://github.com/swonyu/quayweft-harbor-puzzles/blob/main/Sources/TidekeeperCore/HarborRules.swift#L108-L141) if a buoy would hit an undocked boat on the next turn.
- [Honeydune Bakery](https://github.com/swonyu/honeydune-bakery/blob/main/README.md#serve-one-croissant) · The first croissant [scores once](https://github.com/swonyu/honeydune-bakery/blob/main/HoneyduneTests/SoloReplayTests.swift#L26-L43), even after two reloads.
- [One More Round](https://github.com/swonyu/one-more-round/blob/main/README.md#offline-checks) · When two sessions share a save, the [older session](https://github.com/swonyu/one-more-round/blob/main/Tests/SavePolicy.cpp#L75-L82) can’t overwrite newer progress.
