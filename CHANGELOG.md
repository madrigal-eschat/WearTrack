## [1.8.3](https://github.com/madrigal-eschat/WearTrack/compare/v1.8.2...v1.8.3) (2026-12-03)

### Bug Fixes

* **backend:** use web-push v4 named exports ([cc8121f](https://github.com/madrigal-eschat/WearTrack/commit/cc8121f4ee720447cfc879e4b486d12094e53d0e))

## [1.8.2](https://github.com/madrigal-eschat/WearTrack/compare/v1.8.1...v1.8.2) (2026-11-30)

### Bug Fixes

* bump node to 26 in release pipeline ([ff238a2](https://github.com/madrigal-eschat/WearTrack/commit/ff238a244c75b58eacd477266d6157ef01dd4066))

## [1.8.1](https://github.com/madrigal-eschat/WearTrack/compare/v1.8.0...v1.8.1) (2026-11-28)


### Bug Fixes

* deliver push notifications to multiple devices ([4f61bfa](https://github.com/madrigal-eschat/WearTrack/commit/4f61bfac60144573e6c24fd65f4d6222ab63acaa))

# [1.8.0](https://github.com/madrigal-eschat/WearTrack/compare/v1.7.0...v1.8.0) (2026-09-27)


### Bug Fixes

* **wear:** remove e2e races in item selection and end-session default ([d40c58e](https://github.com/madrigal-eschat/WearTrack/commit/d40c58e7f936bbb264c6886cce040d5282010c76))


### Features

* **log:** edit session start and end times ([7b0ee81](https://github.com/madrigal-eschat/WearTrack/commit/7b0ee81553d05be74a279178ad445ea0e13a77c3))
* **sessions:** add end-session dialog with editable timestamps and forget action ([3e2cd59](https://github.com/madrigal-eschat/WearTrack/commit/3e2cd59c639ec7aa632886a7c451428331b000c1))

# [1.7.0](https://github.com/madrigal-eschat/WearTrack/compare/v1.6.3...v1.7.0) (2026-09-23)


### Features

* display frontend and backend versions in settings ([fb59a39](https://github.com/madrigal-eschat/WearTrack/commit/fb59a39d8122a9eabd630882b1d13389a671a10e))
* embed frontend build metadata ([0687925](https://github.com/madrigal-eschat/WearTrack/commit/0687925f940aabb301e0b72563e36ba137c5f351))
* expose backend build metadata ([23afbf3](https://github.com/madrigal-eschat/WearTrack/commit/23afbf319bc13708139601d4b358d3244fd94bd9))
* fetch backend version metadata ([bfb015f](https://github.com/madrigal-eschat/WearTrack/commit/bfb015f3fb0cf21b7e7cf0058ae292fffa618a16))

## [1.6.3](https://github.com/madrigal-eschat/WearTrack/compare/v1.6.2...v1.6.3) (2026-09-22)


### Bug Fixes

* **log:** restore edit and delete actions ([2c2e706](https://github.com/madrigal-eschat/WearTrack/commit/2c2e706207caf1d1e94b8ee698b46a700befc0d0))

## [1.6.2](https://github.com/madrigal-eschat/WearTrack/compare/v1.6.1...v1.6.2) (2026-09-21)


### Bug Fixes

* use allowed Dependabot merge method ([3f042a8](https://github.com/madrigal-eschat/WearTrack/commit/3f042a8efb3d75b5bf37ccdae45e971629416bc9))

## [1.6.1](https://github.com/madrigal-eschat/WearTrack/compare/v1.6.0...v1.6.1) (2026-08-29)


### Bug Fixes

* **ci:** correct dependabot.yml yaml and allow dependabot commits in commitlint ([876cb92](https://github.com/madrigal-eschat/WearTrack/commit/876cb92fe006b58903e8fe4e63561b2cd76d4eb5))

# [1.6.0](https://github.com/madrigal-eschat/WearTrack/compare/v1.5.0...v1.6.0) (2026-08-01)


### Bug Fixes

* **reminders:** address final review findings ([cf0d3e4](https://github.com/madrigal-eschat/WearTrack/commit/cf0d3e4ab5dd6488f40eceb1560de84f8db19f31))
* **reminders:** correct migration numbering to version 13 to avoid production upgrade breakage ([9a734b9](https://github.com/madrigal-eschat/WearTrack/commit/9a734b90169d6816b159b5e735b6a5c35078657c))
* **reminders:** guard PATCH /api/reminder-schedules/:id against empty update body ([c03cd85](https://github.com/madrigal-eschat/WearTrack/commit/c03cd855d2c587465150d2b03826e96ce7239b10))


### Features

* **reminders:** add /api/reminder-schedules CRUD endpoints ([99314c7](https://github.com/madrigal-eschat/WearTrack/commit/99314c75f77570baf3f3d9a801105e25dbad7c17))
* **reminders:** add computeReminderDueCount scheduling math ([bf5381e](https://github.com/madrigal-eschat/WearTrack/commit/bf5381e7592d03dea87a7bf2d8b668bc5fc1be4d))
* **reminders:** add reminder_schedules/reminder_state tables and stores ([37a557b](https://github.com/madrigal-eschat/WearTrack/commit/37a557bdc76888896db7ff678a4bdf8987d18c52))
* **reminders:** add ReminderSchedulesSheet management UI ([ee37159](https://github.com/madrigal-eschat/WearTrack/commit/ee371592bff2dd80cb891ff478b4e9ebca007785))
* **reminders:** add useReminderSchedules composable ([2aac674](https://github.com/madrigal-eschat/WearTrack/commit/2aac67468cfa297057a01770a62a5cf0e91c62c8))
* **reminders:** emit reminder_due events from the poller ([c5b2ddb](https://github.com/madrigal-eschat/WearTrack/commit/c5b2ddbcdcae4a0bdb8c48b3cf4eb1cbb645e4b0))
* **reminders:** send push notification on reminder_due ([06eb45b](https://github.com/madrigal-eschat/WearTrack/commit/06eb45b2bd2735976d5d7e615f5396326d8c8b82))
* **reminders:** show reminder count and management button on category rows ([3e693c3](https://github.com/madrigal-eschat/WearTrack/commit/3e693c32aa5557371521dc677686aa9a65270c91))

# [1.5.0](https://github.com/madrigal-eschat/WearTrack/compare/v1.4.1...v1.5.0) (2026-07-30)


### Bug Fixes

* **layout:** make tabbar a flex sibling instead of position:fixed ([9dfb99e](https://github.com/madrigal-eschat/WearTrack/commit/9dfb99e7630decd5b372c47e7701cc0aac6e929c))
* **mqtt:** mark streak count sensors as state_class total ([7ecf203](https://github.com/madrigal-eschat/WearTrack/commit/7ecf20349f1a1bffa7f625a7a72f8700abfdf9a6))


### Features

* **mqtt:** configure via environment variables instead of in-browser UI ([1fee59f](https://github.com/madrigal-eschat/WearTrack/commit/1fee59ffe3a25851b056e9ad55b55cf58a0f5e23))

## [1.4.1](https://github.com/madrigal-eschat/WearTrack/compare/v1.4.0...v1.4.1) (2026-07-24)


### Bug Fixes

* **frontend:** restore single flex-row grouping in DurationCategoryFields ([7a71f82](https://github.com/madrigal-eschat/WearTrack/commit/7a71f82c6463a6f93c77743d4cb445bc8c2678b4))

# [1.4.0](https://github.com/madrigal-eschat/WearTrack/compare/v1.3.0...v1.4.0) (2026-07-22)


### Bug Fixes

* **action-pane:** confirm rest dialog against the actual chosen item ([37e2bd5](https://github.com/madrigal-eschat/WearTrack/commit/37e2bd5c9c290f27795c4e4477265a472a528b10))
* **action-pane:** pre-select first available item and fix button clipping ([d745530](https://github.com/madrigal-eschat/WearTrack/commit/d745530c51eec968e35be01da2de99e055bccc6b))
* **db:** correct rotationAvailability to track current-cycle usage via forward simulation ([1210668](https://github.com/madrigal-eschat/WearTrack/commit/12106688e9788e6d0acac03d84fd6e4c4d731ab2))
* **db:** resolve rebase fallout in session-store start()/end() scoping ([52d9a81](https://github.com/madrigal-eschat/WearTrack/commit/52d9a81b214a9494d134b467462ed3d67c041d0e))
* **sessions:** allow consecutive-wear-days re-wear past rotation lock ([e4b62c6](https://github.com/madrigal-eschat/WearTrack/commit/e4b62c6d5d4f939a21aba861e541ad5c5e16baea))
* **sessions:** stop computing decay for rotation categories ([877d09e](https://github.com/madrigal-eschat/WearTrack/commit/877d09ee75af4e0aa97aa9091115f260af8a6ebd))


### Features

* **api:** accept type + consecutive_wear_days on category create/update ([7950f2d](https://github.com/madrigal-eschat/WearTrack/commit/7950f2d41f9d1b1c3466a17ed7137299a363747e))
* **api:** expose resting_until on GET /api/sessions/current for rotation categories ([aed8f3b](https://github.com/madrigal-eschat/WearTrack/commit/aed8f3b17acd0c6a36f0c35d4c93bd040b9c4b61))
* **api:** expose rotation_available on GET /api/sessions/current ([dac3f0a](https://github.com/madrigal-eschat/WearTrack/commit/dac3f0a9e02cf9bf2ca83f320a049d86364375ee))
* **api:** reject a second same-day session for rotation categories ([37c4ade](https://github.com/madrigal-eschat/WearTrack/commit/37c4ade8e4b846b078cc787563ec8f449798bb52))
* **api:** reject injuries for rotation categories ([82435ec](https://github.com/madrigal-eschat/WearTrack/commit/82435ec5307def71fc837f354af8174945615549))
* **api:** reject session start for unavailable rotation-category items ([35191bb](https://github.com/madrigal-eschat/WearTrack/commit/35191bbabbfd990a224c5f1b17eec3dcd20b66f2))
* **db:** add findSessionStartedTodayInCategory for the rotation daily cap ([563634d](https://github.com/madrigal-eschat/WearTrack/commit/563634d40a697f6b443610b31aa40ba390bfb4f4))
* **db:** add local-midnight date boundary helpers ([c91faee](https://github.com/madrigal-eschat/WearTrack/commit/c91faee11b784a873dfffc646d35f21df84aff06))
* **db:** add rotation category type and consecutive_wear_days columns ([d7389cd](https://github.com/madrigal-eschat/WearTrack/commit/d7389cda0474ece7a598de64ea7dbd0abe3f4028))
* **db:** add rotationAvailability derived-rotation algorithm ([49fc831](https://github.com/madrigal-eschat/WearTrack/commit/49fc8310be196890e34b84196d69f110c9694ae9))
* **db:** add type + consecutive_wear_days to category store ([ab0fdbf](https://github.com/madrigal-eschat/WearTrack/commit/ab0fdbf76aa13af5d4d1bfa205205f9434ea7160))
* **db:** skip duration formula for rotation-category sessions ([b1a011f](https://github.com/madrigal-eschat/WearTrack/commit/b1a011f1e5570a61761210642a4dc85428996a2c))
* **frontend:** add category type selector and rotation-only fields ([dd5cd31](https://github.com/madrigal-eschat/WearTrack/commit/dd5cd317d73d20aeaba954f83b5d45131c461d3a))
* **frontend:** add rotation fields to Category and ItemWithLastSession types ([7dc4011](https://github.com/madrigal-eschat/WearTrack/commit/7dc40114cb501287e4c3adb727f7b9aa6760a595))
* **frontend:** map rotation type + consecutive_wear_days in category form ([219f783](https://github.com/madrigal-eschat/WearTrack/commit/219f7833111c38660db28224626c2b771aad3752))
* **frontend:** rotation category picker with consecutive-day lock UI ([a76a20f](https://github.com/madrigal-eschat/WearTrack/commit/a76a20f5ccc4ec3a4b1204dd4c36c5caabaf760e))
* **frontend:** show rest-until-midnight for rotation categories with a same-day session ([946f731](https://github.com/madrigal-eschat/WearTrack/commit/946f731af7ccdbe81083da5cd08ea8a797b7407a))

# [1.3.0](https://github.com/madrigal-eschat/WearTrack/compare/v1.2.0...v1.3.0) (2026-07-21)


### Bug Fixes

* **mqtt:** prevent stale client from clobbering status after reconnect ([785422d](https://github.com/madrigal-eschat/WearTrack/commit/785422d1b6d26c36d858d410ebaac38c92c16a21))
* **mqtt:** republish discovery on config save, harden config validation ([eb1e968](https://github.com/madrigal-eschat/WearTrack/commit/eb1e968011ea2f17a3c8d0a15d29edaea133b9ca))
* **notifications:** narrow copyFor/notify generics to exclude poller_tick ([e28b8d6](https://github.com/madrigal-eschat/WearTrack/commit/e28b8d6ff21c155d096f71fda294c76047470ffa))


### Features

* **backend:** add GET/PUT /api/mqtt/config, wire initMqtt into server boot ([bcf16fd](https://github.com/madrigal-eschat/WearTrack/commit/bcf16fdb19504b8d397de44ced6fa5cba687319b))
* **backend:** add mqtt payload builders ([78ac47f](https://github.com/madrigal-eschat/WearTrack/commit/78ac47f4c2081ab00281f083dc12568e9ab0754f))
* **backend:** add mqtt_config single-row store ([e1ba7bd](https://github.com/madrigal-eschat/WearTrack/commit/e1ba7bdd57793a2a1277c145db6584ac6f3a5700))
* **backend:** add mqtt_config table ([859c2ee](https://github.com/madrigal-eschat/WearTrack/commit/859c2ee80e3fb7db3c671b17046f9cac97a0d790))
* **backend:** add persistent mqtt client wrapper ([6dfd6a6](https://github.com/madrigal-eschat/WearTrack/commit/6dfd6a637097b30e65167ac06961de6cd796a135))
* **backend:** add poller_tick bus event for tick-driven subscribers ([b3b3e03](https://github.com/madrigal-eschat/WearTrack/commit/b3b3e03fab16bc6af53dbd248e76c70129144891))
* **backend:** publish Home Assistant discovery configs on poller tick ([c50709c](https://github.com/madrigal-eschat/WearTrack/commit/c50709c77defc99325897f31f8a26fdb0db0f29c))
* **backend:** publish mqtt messages on session/rest/decay bus events ([d50a1f9](https://github.com/madrigal-eschat/WearTrack/commit/d50a1f9d422edbad475f7e28b4a264fb39b40a92))
* **frontend:** add MQTT configuration section to Settings ([d37901d](https://github.com/madrigal-eschat/WearTrack/commit/d37901d0f1c134021f0f95186484fbc3b1b99772))
* **frontend:** add optional type prop to TextField for password inputs ([883ae32](https://github.com/madrigal-eschat/WearTrack/commit/883ae329088100173c3c3121971aab735d59de15))
* **frontend:** add useMqtt composable for the settings panel ([b827a81](https://github.com/madrigal-eschat/WearTrack/commit/b827a8145212036a46984d07bc56e87ec3c7dd0d))

# [1.2.0](https://github.com/madrigal-eschat/WearTrack/compare/v1.1.1...v1.2.0) (2026-07-21)


### Bug Fixes

* **events:** don't run the poller's setInterval during tests ([4dd386d](https://github.com/madrigal-eschat/WearTrack/commit/4dd386d3defe63115d84c713780ab6b0f12cbff8))
* **events:** isolate listener exceptions in TypedEventBus.emit ([4160d69](https://github.com/madrigal-eschat/WearTrack/commit/4160d69a555b81da739c454d6d00d044135c006a))
* **events:** resolve rest/decay state before an overlapping session starts ([e629fbd](https://github.com/madrigal-eschat/WearTrack/commit/e629fbdf8ecdebe4484dbbab7fe8de071b0656de))
* **sessions:** stop start() re-emitting decay_finish already reported by poller ([a0cad5c](https://github.com/madrigal-eschat/WearTrack/commit/a0cad5c7807dd753c0943ab8411e5b7e15883386))
* **test:** pick a formula-agnostic timestamp for the merely-decaying case ([80a2709](https://github.com/madrigal-eschat/WearTrack/commit/80a270989646d6535877b7a45be9f4f5d4c8f179))


### Features

* add half-life <-> multiplier conversion helpers to categoryForm ([ea836ab](https://github.com/madrigal-eschat/WearTrack/commit/ea836abc10bf759d4d26401abf0dcced6d79b64f))
* **backend:** add DB-backed event poller state store ([c0da297](https://github.com/madrigal-eschat/WearTrack/commit/c0da2979a064ece8f1d3bee2ce3d7eef88907f42))
* **backend:** add event_poller_state table, drop sent_notifications ([9321da4](https://github.com/madrigal-eschat/WearTrack/commit/9321da4a963ec0e942b247abec3d0a4a4e9c5532))
* **backend:** add events poller — single tick, DB-backed edge detection ([526046b](https://github.com/madrigal-eschat/WearTrack/commit/526046b60915c810274568e63abb14bf825ec63b))
* **backend:** add typed internal event bus ([d1c93d3](https://github.com/madrigal-eschat/WearTrack/commit/d1c93d3cd0ade7793481b6ed19923eec1efb2890))
* **backend:** emit session_start/session_end on the event bus ([0bbcd51](https://github.com/madrigal-eschat/WearTrack/commit/0bbcd51d96d9b7d5af80ba4d15ba710f4fb1f690))
* **backend:** start the events poller alongside the notification scheduler ([198dde8](https://github.com/madrigal-eschat/WearTrack/commit/198dde803daea644c1089bf26ece053a1a1d07b8))
* floor break decay loss amount per-day, not just the final value ([e59e20f](https://github.com/madrigal-eschat/WearTrack/commit/e59e20f62250f70b23624806cfba877600f0bfe7))
* floor daily decay loss in decay-progress calculation, update formula docs ([83878ba](https://github.com/madrigal-eschat/WearTrack/commit/83878baa8c20c85708374ea8622b86744b9e06a9))
* **notifications:** rename halfway_reached to idle_halfway_reached, add time-to-decay to its copy ([ceb6e4b](https://github.com/madrigal-eschat/WearTrack/commit/ceb6e4b114391cfe4542cfced4838f276528b010))
* replace break-decay multiplier input with a half-life (days) field ([4c41756](https://github.com/madrigal-eschat/WearTrack/commit/4c41756ddfeffc53bcb2e7925643f15a41bd5741))

## [1.1.1](https://github.com/madrigal-eschat/WearTrack/compare/v1.1.0...v1.1.1) (2026-07-13)


### Bug Fixes

* **frontend:** add top padding above the progress bar for clearer button separation ([57b9a69](https://github.com/madrigal-eschat/WearTrack/commit/57b9a69115e9c26123e5fef19f79688d3c939da6))
* **frontend:** keep lap badge from overlapping Stop button and being cut off by the bar ([afabd2b](https://github.com/madrigal-eschat/WearTrack/commit/afabd2b36bb3ba2c1a5d8459dda7f867adf2bed6))

# [1.1.0](https://github.com/madrigal-eschat/WearTrack/compare/v1.0.0...v1.1.0) (2026-07-09)


### Bug Fixes

* **e2e:** scope Wear sessions tests to their own category row ([2b3ac74](https://github.com/madrigal-eschat/WearTrack/commit/2b3ac745bc5e136da9b687af35141cdf19d6c0bc))
* **frontend:** keep null-max rows neutral, fix decay bar direction, add cross-feature streak test ([78ff645](https://github.com/madrigal-eschat/WearTrack/commit/78ff64543b4368b9690fa8fcfa6e76c346e21895))
* **frontend:** resolve ph-categories output path from plugin file, not cwd ([1b0be18](https://github.com/madrigal-eschat/WearTrack/commit/1b0be18330322474649e81c2aca00244e7c7c183))
* **frontend:** update category-heading e2e locator for group-variant styling change ([fa3b0b3](https://github.com/madrigal-eschat/WearTrack/commit/fa3b0b3d0b4d1a523a607a538c9c9f21554ebf35))


### Features

* **backend:** add decay_full_time to computeDecay ([e6d0aa8](https://github.com/madrigal-eschat/WearTrack/commit/e6d0aa8c85769c98a07532acc7be381370f0de4f))
* **backend:** expose category streak_count on /api/sessions/current ([37e86f9](https://github.com/madrigal-eschat/WearTrack/commit/37e86f9658eebf2c04aedc739bb777d2f48981aa))
* **frontend:** add page headers to Items, Stats, and Log ([9d016c4](https://github.com/madrigal-eschat/WearTrack/commit/9d016c4a8ec7be13a0ca4793423ab4023eb1c344))
* **frontend:** add PageHeader component ([f24a8f7](https://github.com/madrigal-eschat/WearTrack/commit/f24a8f765e304a57dce21e501faafaa9c9ab9687))
* **frontend:** add rest and decay modes to WearProgressBar ([995d817](https://github.com/madrigal-eschat/WearTrack/commit/995d817e01e4848f93e8650aa517edfdc60c07dd))
* **frontend:** add rest/decay fill-fraction helpers and decay_full_time type ([a95f0e7](https://github.com/madrigal-eschat/WearTrack/commit/a95f0e7e028c7cd604279f1655df655cca4b4bce))
* **frontend:** show category streak badge next to the category name ([2faff48](https://github.com/madrigal-eschat/WearTrack/commit/2faff483349d682e6403ff4971e1f05b761a819d))

# 1.0.0 (2026-07-08)


### Bug Fixes

* add @vitest/coverage-v8 for node-build coverage step ([bee35ab](https://github.com/madrigal-eschat/WearTrack/commit/bee35ab3bdf2a5069d4790740dc4add59ef6a71a))
* add eslint + typescript-eslint, add flat eslint config for backend ([01b1926](https://github.com/madrigal-eschat/WearTrack/commit/01b1926cf000e1f9cd24b4eeef9c4f4c15e99cd3))
* add fsGroup: 1000 so /data is writable by node user ([517c0f7](https://github.com/madrigal-eschat/WearTrack/commit/517c0f717ec0efca5487945f59910bfe3a76ac6b))
* add production stage for k8s deploy job ([b497cd1](https://github.com/madrigal-eschat/WearTrack/commit/b497cd13f045d4d50f9952a1365f7b53930a59c1))
* add tsconfig.json for backend build ([5000796](https://github.com/madrigal-eschat/WearTrack/commit/5000796bc16826990481c8c4a321327297c1528e))
* add type=button to buttons; preserve data-testid on ColorCircle ([b53971a](https://github.com/madrigal-eschat/WearTrack/commit/b53971a730a988573fafc461c8402b6dfb64d930))
* address final review findings in push notifications ([e4b1f97](https://github.com/madrigal-eschat/WearTrack/commit/e4b1f97e664d74bfc08f21c80d5569064fcdc7c8))
* address kube-score findings in deployment manifests ([ecef417](https://github.com/madrigal-eschat/WearTrack/commit/ecef417ae25d094df7580fe6c029b57e363916af))
* align dep proxy wiring with canonical pattern ([ec19b65](https://github.com/madrigal-eschat/WearTrack/commit/ec19b65ceba95748eee2eb86ffcfb5ae1fcb9a6c))
* **be:** add cache-control headers to prevent browser caching of index.html ([66a0ddd](https://github.com/madrigal-eschat/WearTrack/commit/66a0dddb5264b1e6e32061fc0460659ece0913ec))
* **be:** avoid bracket object notation in category-store update ([edbadbc](https://github.com/madrigal-eschat/WearTrack/commit/edbadbce2ae7a105db45edc44305ca0d98c2eace))
* **be:** floor session target/max at initial values to prevent over-max penalty compounding ([554d912](https://github.com/madrigal-eschat/WearTrack/commit/554d912af21111264366188709c6ee5b49850729))
* **ci:** add local node_modules/.bin to PATH for node-gyp ([f329839](https://github.com/madrigal-eschat/WearTrack/commit/f329839e0738d404e3390f7092e408ddb772a5a3))
* **ci:** install node-gyp globally for arm64 build ([c971e76](https://github.com/madrigal-eschat/WearTrack/commit/c971e760acfda8ab7456b35e9c046fb13737b593))
* **ci:** keep debug image pushes native-only, arm64 only on release ([1a86d26](https://github.com/madrigal-eschat/WearTrack/commit/1a86d26449830295a212d3db7238016ba1bbb5e9))
* **ci:** lowercase GHCR image ref and fix branch-tag sanitization ([0d99c0b](https://github.com/madrigal-eschat/WearTrack/commit/0d99c0be49f8e6404424fbed64fd213bb676a4d1))
* **ci:** replace multi-platform docker build with buildx cache fallback ([eebc106](https://github.com/madrigal-eschat/WearTrack/commit/eebc1065d21bd38d0564c3e3c5e1ea2166b4e706))
* **ci:** restore literal defaults for k8s CI variables ([60953ad](https://github.com/madrigal-eschat/WearTrack/commit/60953ad91e2ceb5980cf962c5e96c43a95406da4))
* **ci:** skip eslint hooks in pre-commit CI job and suppress SC2154 in k8s scripts ([4407fdd](https://github.com/madrigal-eschat/WearTrack/commit/4407fdd66485c2dea63ee2dde43a362ea5067fac))
* clear scroll timers on close and unmount in DurationPickerSheet ([ece55d4](https://github.com/madrigal-eschat/WearTrack/commit/ece55d4268d29b9f8da7e325bd342ed232a1bcfc))
* clear stale category_id when selected category is deleted ([2e9efeb](https://github.com/madrigal-eschat/WearTrack/commit/2e9efebc1cc3aa470f68d5573c2a69dd61e920c7))
* copy node_modules from build stage for native deps ([ca38189](https://github.com/madrigal-eschat/WearTrack/commit/ca38189fd759c14bf16fe25ac21e655afa880fdb))
* correct data volume path to /storage/ssd/services/weartrack ([7671e7c](https://github.com/madrigal-eschat/WearTrack/commit/7671e7c7e3a86a3df452be8202d6136e1156c6c0))
* correct ENV syntax in Dockerfile (- → =) ([251b90f](https://github.com/madrigal-eschat/WearTrack/commit/251b90fe8bb349d06d5c18283334fe123dbb34eb))
* create registry pull secret before deploy ([e73a1f4](https://github.com/madrigal-eschat/WearTrack/commit/e73a1f48459738ec33757812d36942388709b174))
* **db:** allow null max_wear_seconds for categories with no wear limit ([cc0f045](https://github.com/madrigal-eschat/WearTrack/commit/cc0f04540e33c271e7c5862015a16bf433deeef9))
* **deps:** update dependency better-sqlite3 to v12 ([3b16d5a](https://github.com/madrigal-eschat/WearTrack/commit/3b16d5a7641da62e3bf12a2e6214f5f9ee19c939))
* **deps:** update dependency konsta to v5 ([94820a0](https://github.com/madrigal-eschat/WearTrack/commit/94820a0b57a2691cf46404f56a9f5cbc679dcd15))
* disconnect IntersectionObserver on component unmount ([32fb805](https://github.com/madrigal-eschat/WearTrack/commit/32fb805791d192c3fee456c349b3b3137302a162))
* display rest times with smart duration formatting on home tab ([a3e759c](https://github.com/madrigal-eschat/WearTrack/commit/a3e759c734fb57e99e962ae91730e197aa8a2bdc))
* **docker:** copy tsconfig.build.json into the backend build stage ([2f89c44](https://github.com/madrigal-eschat/WearTrack/commit/2f89c44084258c9ae1d5ac92e7ba97638ce53bf7))
* **e2e:** disable all Chromium HTTPS-upgrade feature variants for CI ([f2af8ad](https://github.com/madrigal-eschat/WearTrack/commit/f2af8ad21e0251739c7c4869faedbc581360c94c))
* **e2e:** disable Chromium HttpsUpgrades to fix http://app:3000 in CI ([3426b39](https://github.com/madrigal-eschat/WearTrack/commit/3426b39968fc0e888063fb5aa6685e210bab973b))
* **e2e:** resolve Docker service IP to bypass Chromium DNS HTTPS upgrade ([37ee2c5](https://github.com/madrigal-eschat/WearTrack/commit/37ee2c54922f26d29322a546925fd07972f44b00))
* **e2e:** use .first() to avoid strict-mode violation on Settings locator ([6c3ca2f](https://github.com/madrigal-eschat/WearTrack/commit/6c3ca2fcb95f13cd5bb66adc3d7ddefccd831f38))
* **e2e:** wrap Add button div to prevent webkit layout instability; poll for duration-picker wrap ([74d15cd](https://github.com/madrigal-eschat/WearTrack/commit/74d15cd069c011ddc2b903a4d63c8a868a044932))
* explicitly set node package manager to npm ([6a03ca9](https://github.com/madrigal-eschat/WearTrack/commit/6a03ca9b7eecbf06d9d62b862a4c113887eeb8e6))
* **fe:** clamp break decay multiplier input on blur ([3bcad30](https://github.com/madrigal-eschat/WearTrack/commit/3bcad3064c8dc150bc9bd74f0d5cb2e66142347d))
* **fe:** fix restRemainingMinutes → restRemainingSeconds in template ([6a3a976](https://github.com/madrigal-eschat/WearTrack/commit/6a3a97635dd4a463a3b3865f982f66c717011a01))
* **fe:** include hour and minute in Start before time display ([2003776](https://github.com/madrigal-eschat/WearTrack/commit/2003776b5734fed0803c1a22fdce09f412507fd1))
* **fe:** move rest indicator below actions row on wide screens ([476b07a](https://github.com/madrigal-eschat/WearTrack/commit/476b07aa20b8cfd7f756bde3a61126830c443364))
* **fe:** prevent auth proxy CORS error on session expiry ([781b3b6](https://github.com/madrigal-eschat/WearTrack/commit/781b3b6cd456be6d16e37aa2b8a8802ef4afeb79))
* **fe:** resolve pre-existing vue-tsc errors ([758f91f](https://github.com/madrigal-eschat/WearTrack/commit/758f91ff211c424384b7538baabecb95ee718c06))
* **fe:** show decay info regardless of selected item ([735eedd](https://github.com/madrigal-eschat/WearTrack/commit/735eedd24eb2527d79fd0b6f91f4a1ed16133711))
* fetch full git history for node-semgrep job ([b377452](https://github.com/madrigal-eschat/WearTrack/commit/b377452924581c120c17a52e277c823e7d860c7b))
* **fe:** tuck target/max below dropdown on small screens only ([321a558](https://github.com/madrigal-eschat/WearTrack/commit/321a558963afd89f81345f96c06dbb5fb27fd10f))
* **frontend:** avoid semgrep object-injection false positive in useSessionLog ([bb943cc](https://github.com/madrigal-eschat/WearTrack/commit/bb943cc4a791dde09ecc64387a60d8ce0ff573e3))
* **frontend:** correct weekly/monthly tier boundary off-by-one in date index ([6b33f8d](https://github.com/madrigal-eschat/WearTrack/commit/6b33f8d07e140d3d049d95b10af5ae73b210a9af))
* **frontend:** update category-heading e2e locator for SectionTitle markup ([638f3b5](https://github.com/madrigal-eschat/WearTrack/commit/638f3b5f602269344ba135092d130b52b6f1a30b))
* **frontend:** update settings e2e test for home-screen access ([f9772c7](https://github.com/madrigal-eschat/WearTrack/commit/f9772c7ba8e09f0d657186ac7ed8b4dffe8e1b0d))
* generate lockfile, fix konsta package name, restore tbc node component ([6b6ae77](https://github.com/madrigal-eschat/WearTrack/commit/6b6ae77e0853938eab9bab0f8d9bb37cc20d1d57))
* guard shortDuration against zero/negative input ([adb7c0c](https://github.com/madrigal-eschat/WearTrack/commit/adb7c0c3591cdd1dfa85b62dbd58293697e500a2))
* hardcode registry image path, use :main tag ([e3d6b24](https://github.com/madrigal-eschat/WearTrack/commit/e3d6b24cdce74c40c1ab8857d84a7df81a49c659))
* IconPickerSheet — observer entry ordering and pillEls cleanup on close ([b625cad](https://github.com/madrigal-eschat/WearTrack/commit/b625cad86e3888868b57434ce7d7de021d403dc5))
* IconPickerTrigger — optional label/id props, aria-label ([1ea99b8](https://github.com/madrigal-eschat/WearTrack/commit/1ea99b88a6e6cab30c00d7eb83c8c3ca30f4fe67))
* **k8s:** quote variable substitution expressions ([450ba5b](https://github.com/madrigal-eschat/WearTrack/commit/450ba5b4cfb126ea59546f0f31d98b83b9c1fd87))
* **k8s:** substitute CI variables via sed in pre-apply hook ([ada9fd0](https://github.com/madrigal-eschat/WearTrack/commit/ada9fd01dcfca8536db794c59f3e7d7e450ebdc7))
* **k8s:** use commit ref instead of latest tag for prod image ([6b3c8a4](https://github.com/madrigal-eschat/WearTrack/commit/6b3c8a4aeac08283dc62ee17cfebfb90aecbfa3c))
* leaderboard stats and per-category rest data ([4cc3a6d](https://github.com/madrigal-eschat/WearTrack/commit/4cc3a6d95a9a584ba522be50f96eeb5b17ab316a))
* **lint:** remove unused sampleCategory import and ITEMS const in injuries test ([ea00866](https://github.com/madrigal-eschat/WearTrack/commit/ea0086659829302af5e91452b8f33e79986e88e1))
* make drum columns positioned so they paint above the highlight bar ([7e11bd7](https://github.com/madrigal-eschat/WearTrack/commit/7e11bd73ae94383dcca00ae35e4eacbe4dc12db2))
* move data volume to /storage/hdd/madrigal/services/weartrack ([b469894](https://github.com/madrigal-eschat/WearTrack/commit/b4698941df49b8f93f623b5fa70815b44f3e5316))
* move Dockerfile to repo root for correct build context ([89b0fb3](https://github.com/madrigal-eschat/WearTrack/commit/89b0fb31af5833faabf335f8ec14edcb03db2a3e))
* pass dependency proxy ARG to Dockerfile build ([03ee6f3](https://github.com/madrigal-eschat/WearTrack/commit/03ee6f342cef47882132d9757948801566e52ea2))
* proper loading/empty states across ActionPane, Categories, Items ([1395cbc](https://github.com/madrigal-eschat/WearTrack/commit/1395cbcf184add4301d458c7469b324fcd9248ff))
* raise workbox precache limit to 6 MiB for bundled icon set ([89597ab](https://github.com/madrigal-eschat/WearTrack/commit/89597ab0bae93613b47b52ea3ff211443c615f82))
* remove root vitest.config.ts (vitest runs from src/backend) ([7d41b95](https://github.com/madrigal-eschat/WearTrack/commit/7d41b95f8d03cbf74321db1444a4f11b5dc984dd))
* remove unused nowSeconds from session-store ([81604f4](https://github.com/madrigal-eschat/WearTrack/commit/81604f4936427da1e0644d37bbc8ea3f6db0d780))
* remove unversioned npm install from Dockerfile (DL3016, DL3059) ([bb22129](https://github.com/madrigal-eschat/WearTrack/commit/bb221298e64bc792fa277cf7250436b4ed5478cc))
* remove vite/pwa from root, revert frontend to vite@5+pwa@0.20 (audit --force broke peer deps) ([059f21a](https://github.com/madrigal-eschat/WearTrack/commit/059f21ae2e17ae2039b1c05b6dd6ede8912ab5a2))
* remove workspaces, move lockfile to src/backend, clean up audit --force damage ([61bab25](https://github.com/madrigal-eschat/WearTrack/commit/61bab254d888f895d95b0484e3604e9d81a0dcc4))
* replace tbc node component with plain npm install job (no lockfile) ([fa5e2b8](https://github.com/madrigal-eschat/WearTrack/commit/fa5e2b8dc6fbbbe8a7a962ae623ee8f3c1f3c7ee))
* resolve esbuild low-severity audit vulnerability in backend ([24f584f](https://github.com/madrigal-eschat/WearTrack/commit/24f584f837e3d4770f471107ab7b6ea899548afc))
* restore interactability, opaque settings drawer, and lighten swatches ([faa0386](https://github.com/madrigal-eschat/WearTrack/commit/faa0386b14f15772e3d41e183ab5f515ae20f4df))
* revert to uid 1000 (node user), suppress kube-score uid check ([ab27557](https://github.com/madrigal-eschat/WearTrack/commit/ab27557b24ea1a773fcc3f9b60612ea853b048a7))
* rewrite Dockerfile for non-workspace backend-only build ([b77f69f](https://github.com/madrigal-eschat/WearTrack/commit/b77f69f7f9877ace68a9591c26343ec189253ad3))
* separate loadItems error scope and add type=button in CategoriesSection ([7ac25b6](https://github.com/madrigal-eschat/WearTrack/commit/7ac25b672ac4d1f40944ca47fbfc89054e566cd7))
* set runAsUser/Group to 10001 to satisfy kube-score UID policy ([a4eb8e3](https://github.com/madrigal-eschat/WearTrack/commit/a4eb8e36d01fb21324b4b147219c06b3f4412e3f))
* show item names, category icons, and filter zero-wear on Stats tab ([26801e8](https://github.com/madrigal-eschat/WearTrack/commit/26801e8de9b736a6cb212201bcd213bf9909a6c9))
* suppress kube-score replicas warning (intentionally single replica) ([9414075](https://github.com/madrigal-eschat/WearTrack/commit/9414075b1564bdd9a355a998bc94f25ac42d5644))
* **ui:** soften rest-warning dialog copy to stay accurate when floor applies ([c48a42f](https://github.com/madrigal-eschat/WearTrack/commit/c48a42fb2f93b5c4c88de49d7829efe328da7065))
* use absolute /data/weartrack.db path for production SQLite database ([9366a52](https://github.com/madrigal-eschat/WearTrack/commit/9366a52c9aab4dee92adbe47c9e15eb6cbe76618))
* use absolute base path in Vite build ([151af72](https://github.com/madrigal-eschat/WearTrack/commit/151af729afb8513e9d310d405f4666f51eff0a54))
* use deploy token for registry pull secret ([ab17791](https://github.com/madrigal-eschat/WearTrack/commit/ab17791bca43aa09b586b6d5e55bc8eb1a3044d0))
* use pre-existing node user in production stage ([5125319](https://github.com/madrigal-eschat/WearTrack/commit/51253193c6cf135de91207fc6699860762ce33ea))
* use relative DB path for dev, add generated icon categories, fix toolbar layouts ([6a2c1f7](https://github.com/madrigal-eschat/WearTrack/commit/6a2c1f71403438024064328e14eeec795303068d))
* vitest config, root lint script, npm audit fix ([4ef5815](https://github.com/madrigal-eschat/WearTrack/commit/4ef58154298e32ad73074b112ea0bfd4d8487c8b))


### Features

* add bandNamesForCount and buildRiskLevels utilities ([664c8f8](https://github.com/madrigal-eschat/WearTrack/commit/664c8f8fd7570fdd1cb81e75bb7ecddf092ea076))
* add ColorPicker component with swatches and advanced sliders ([08ecd38](https://github.com/madrigal-eschat/WearTrack/commit/08ecd38174dbd0270dbb6edb9d01a320fa558744))
* add days wheel to duration picker ([b3b00d5](https://github.com/madrigal-eschat/WearTrack/commit/b3b00d5fc30da1fd006757a2f42210a3f8d85ce0))
* add DurationPickerSheet drum-roll component ([612d74e](https://github.com/madrigal-eschat/WearTrack/commit/612d74e1a57f543698c7a940e93039c34c95ab71))
* add favicon and PWA icons from icon2.png ([9fb59bc](https://github.com/madrigal-eschat/WearTrack/commit/9fb59bc38967bce5ed69ef5b031a04f64a071483))
* add initial wear, rest multiplier, and risk bands to category form ([eb0fba8](https://github.com/madrigal-eschat/WearTrack/commit/eb0fba865d8f78e6a8716b56f10cf5f0bed365ca))
* add inline category editing ([a459ef1](https://github.com/madrigal-eschat/WearTrack/commit/a459ef1db991225c91b4983503dfdb3c49ceef81))
* add itemsForCategory to useItems composable ([ad5cbee](https://github.com/madrigal-eschat/WearTrack/commit/ad5cbee6b443ed21739b102c91dd3b4df324e56a))
* add ItemWithLastSession type to useWear and bump poll to 60s ([d9ed7c6](https://github.com/madrigal-eschat/WearTrack/commit/d9ed7c621a6040d75d144fabab63136cb6d1a427))
* add Kubernetes production deployment via kustomize ([f326113](https://github.com/madrigal-eschat/WearTrack/commit/f326113bf956e48ffedc83d2c1128619cb75ab49))
* add maxWearSeconds utility ([6115b16](https://github.com/madrigal-eschat/WearTrack/commit/6115b16dce3986ce45ebc90c17e5f7a8cdfe3374))
* add minimal backend server entry point ([e2039ca](https://github.com/madrigal-eschat/WearTrack/commit/e2039ca7eb978c0d31b3774b4684919a4157763e))
* add oklch color utilities ([7437b70](https://github.com/madrigal-eschat/WearTrack/commit/7437b7011b50ee3813570b5ed936a85246d868d4))
* add TextField, SelectField, FormSectionHeader, ColorCircle, SegmentedControl components ([d8327f3](https://github.com/madrigal-eschat/WearTrack/commit/d8327f3f9c3a16be3717138a65ec5f69f0e544e2))
* add useNow composable for reactive 1-second clock ([33f604d](https://github.com/madrigal-eschat/WearTrack/commit/33f604d33992fade00586964e8e88e2eb801527b))
* add useToast composable and Toast component ([1069176](https://github.com/madrigal-eschat/WearTrack/commit/1069176280240b0a71a38467e6e6e7d8c44ad2d8))
* **api:** add decay_start_time and decay_state to /sessions/current ([ee1060f](https://github.com/madrigal-eschat/WearTrack/commit/ee1060fd29456f3fdacb34bad15aa5b56fac1bf9))
* **api:** add validation tests for target/max/grace/min-rest on category create & patch ([a8cfa49](https://github.com/madrigal-eschat/WearTrack/commit/a8cfa494df83fdda6188afe101d9a51203d25187))
* **api:** allow /api/__reset via E2E_TEST=1 even under NODE_ENV=production ([d7ae381](https://github.com/madrigal-eschat/WearTrack/commit/d7ae3819cd6dde5b70dfdcc832d42278674330ed))
* **api:** expected target/max in /sessions/current; renamed session fields ([8e46909](https://github.com/madrigal-eschat/WearTrack/commit/8e46909288dfd52788353db06f11f5850d8c4745))
* **backend:** add DELETE /api/sessions/:id ([5e5ecb6](https://github.com/madrigal-eschat/WearTrack/commit/5e5ecb61d598614c6df7c1f565205360f1a393ed))
* **backend:** add null-max lap carry-over to session-start formula ([f163428](https://github.com/madrigal-eschat/WearTrack/commit/f163428191a06417051521df62fcdacf16d05769))
* **backend:** add PATCH /api/sessions/:id to correct end time/duration ([dc34b91](https://github.com/madrigal-eschat/WearTrack/commit/dc34b915b1f7176f971d13adfc59b9d23877e61a))
* **backend:** add recompute-from-scratch helpers for item/category stats ([5d65f35](https://github.com/madrigal-eschat/WearTrack/commit/5d65f35eb1d863f3165cd55f74345abe13133551))
* **backend:** add session_day_index table migration ([d8f3839](https://github.com/madrigal-eschat/WearTrack/commit/d8f38398ba4c618eed94908f4d5be8a4b21a0707))
* **backend:** paginate, filter, and enrich GET /api/sessions; add /dates endpoint ([4fdb6a7](https://github.com/madrigal-eschat/WearTrack/commit/4fdb6a71b4d195bd250ecf8d538a83e7e59a2b14))
* **backend:** populate session_day_index when a session ends ([7fe7a51](https://github.com/madrigal-eschat/WearTrack/commit/7fe7a51720b98e5911095b625826617fe3afa1d1))
* **be:** add /api/version endpoint returning COMMIT_HASH ([40b376f](https://github.com/madrigal-eschat/WearTrack/commit/40b376f927396af6c20529afc21a7c20c81136f1))
* **be:** add notification scheduler pure function with TDD ([49b3b91](https://github.com/madrigal-eschat/WearTrack/commit/49b3b91ff7d497fdb54d19db811ce8dc7a0a6e57))
* **be:** add notification sender, runner, API controller ([c140cdd](https://github.com/madrigal-eschat/WearTrack/commit/c140cddb06d9530130f65a952e0a71ecc3d5d895))
* **be:** add notification types and DB store ([211dfb0](https://github.com/madrigal-eschat/WearTrack/commit/211dfb09c9ea24978cb8571ef58c4e776f49fe24))
* **be:** add push_subscriptions and sent_notifications migration ([fa70d82](https://github.com/madrigal-eschat/WearTrack/commit/fa70d82163bec7e76264c9888ace7e4e371f6f65))
* **calc:** target/max session-start and risk-weighted rest ([4d732b1](https://github.com/madrigal-eschat/WearTrack/commit/4d732b1d8e252b7006132384b788870904076ff5))
* **ci:** cache better-sqlite3 arm64 binary in GitLab Package Registry ([785bf2f](https://github.com/madrigal-eschat/WearTrack/commit/785bf2f2c3b3366b61e6ab7197ddf6af8719641c))
* click-to-select and drag-to-scroll on duration picker; layout and explanation improvements ([c287ad7](https://github.com/madrigal-eschat/WearTrack/commit/c287ad700142469e40692945bf074c2fa6f30561))
* complete design specs for all 5 sub-projects ([62d5efc](https://github.com/madrigal-eschat/WearTrack/commit/62d5efc075ef6574c27dea24840301859eeb79d9))
* **db:** migrations 003/004 for target/max wear split ([a17d12f](https://github.com/madrigal-eschat/WearTrack/commit/a17d12f2ef31d7d08543a0e64710cff2c6b2e0cb))
* enrich /current endpoint with items and last-session data ([faed5a7](https://github.com/madrigal-eschat/WearTrack/commit/faed5a78627ffa0d5e676832b85ba0bb8b525cbc))
* extract CategoriesSection component from Items.vue ([7b34d1a](https://github.com/madrigal-eschat/WearTrack/commit/7b34d1a833fd55ece2bbc977ef59bb53065437a4))
* extract default category field values to utils ([4e378d9](https://github.com/madrigal-eschat/WearTrack/commit/4e378d9a08517fe2a31c061fdbf4ba67761aa0f1))
* extract formatDuration and shortDuration to utils ([29b6000](https://github.com/madrigal-eschat/WearTrack/commit/29b6000570f3c18708479b893bb2a5bd8f1b9773))
* extract ItemsSection component from Items.vue ([e13a0ec](https://github.com/madrigal-eschat/WearTrack/commit/e13a0ecfb81277377f1fb2f7819a50b2cd118623))
* **fe:** add custom service worker with push and notificationclick handlers ([6b5e57d](https://github.com/madrigal-eschat/WearTrack/commit/6b5e57de68decec8fdee8211d0d669d5779437a3))
* **fe:** add useNotifications composable and settings toggle ([d5465ea](https://github.com/madrigal-eschat/WearTrack/commit/d5465ea6e2d5bb05d091b7144e3c5d0f283e784d))
* **fe:** add useVersionCheck composable ([6d74be6](https://github.com/madrigal-eschat/WearTrack/commit/6d74be6e0f957f27d0d3100bb63b0c642c5310f1))
* **fe:** category form state + mapping for target/max/grace/min-rest/decay ([8ae5b63](https://github.com/madrigal-eschat/WearTrack/commit/8ae5b63027fca59d9489666d407051ba1a182ac4))
* **fe:** category form UI for target/max/min-rest/grace/decay ([ffb74f8](https://github.com/madrigal-eschat/WearTrack/commit/ffb74f84977eaea00de9ebd8b3b7128410884fb4))
* **fe:** convert Settings drawer to a proper tab/route ([84087c9](https://github.com/madrigal-eschat/WearTrack/commit/84087c93b0ef579e8f47951a0a0af81db70043c2))
* **fe:** grey Wear button during rest; show penalty confirmation dialog ([181bd0c](https://github.com/madrigal-eschat/WearTrack/commit/181bd0c440fdfdf5dca72f5b096057878e6380c2))
* **fe:** item editing + difficulty multiplier; fix semgrep false positives ([f410e08](https://github.com/madrigal-eschat/WearTrack/commit/f410e08d0db7aff44ad514da2dfdf52c3c368d41))
* **fe:** reload on nav tap when new version detected ([c75a2c6](https://github.com/madrigal-eschat/WearTrack/commit/c75a2c69cb5a3772049a9f974a376cb77b60b614))
* **fe:** reload page on 401/403 from auth proxy ([a02b789](https://github.com/madrigal-eschat/WearTrack/commit/a02b78977082d77e4407f7eb4e37ac864979e7f7))
* **fe:** session-based wear calc + target/max types ([027dee1](https://github.com/madrigal-eschat/WearTrack/commit/027dee167f92f9467d4cfb1109c1b5e1c0414b51))
* **fe:** show Start before date and decay warnings on idle category rows ([1aa3a46](https://github.com/madrigal-eschat/WearTrack/commit/1aa3a46d5a111d6be8ea9a8a0f310e24202fa330))
* **fe:** target marker on wear bar + target/max idle display ([ef8825b](https://github.com/madrigal-eschat/WearTrack/commit/ef8825b20907134331163a702b37ccad6f072af2))
* **frontend:** add clampNumber util and NumberField component ([b2c3865](https://github.com/madrigal-eschat/WearTrack/commit/b2c38656ca70be9d844b61d8b5b9dd1057bc82a5))
* **frontend:** add DurationTrigger component ([682c01d](https://github.com/madrigal-eschat/WearTrack/commit/682c01d7c01326bae05725acb2e752097922c7ea))
* **frontend:** add jump-index date bucketing utility for Log tab ([0c8055e](https://github.com/madrigal-eschat/WearTrack/commit/0c8055e9868e2a8d453f5bcbab8f99cfdc1d8217))
* **frontend:** add lap count/fill/tier calculation helpers ([cb04af8](https://github.com/madrigal-eschat/WearTrack/commit/cb04af88aa8bb0d0e423733f67097f061b1b08f4))
* **frontend:** add Log tab with filters, infinite scroll, jump index, edit/delete ([b03e5cb](https://github.com/madrigal-eschat/WearTrack/commit/b03e5cbc8d25b35b8213424742a27df145269990))
* **frontend:** add remainingWearSeconds helper for active sessions ([9847b51](https://github.com/madrigal-eschat/WearTrack/commit/9847b511229f08090955467cd830e16d4c4ff0d7))
* **frontend:** add session edit-range policy utility for Log tab ([2ad6ab7](https://github.com/madrigal-eschat/WearTrack/commit/2ad6ab79a1dca6956fd6de154ce043725714969e))
* **frontend:** add title tokens and SectionTitle component ([fe2e74d](https://github.com/madrigal-eschat/WearTrack/commit/fe2e74d22b501ffe5f19780a3430c23d6f82013d))
* **frontend:** add useSessionLog composable for the Log tab ([841efec](https://github.com/madrigal-eschat/WearTrack/commit/841efecd03e0c066b0d874edb13222c0840d6bcc))
* **frontend:** add WearProgressBar component with lap tier effects ([66ccf68](https://github.com/madrigal-eschat/WearTrack/commit/66ccf688243311474b65a6202466ca77ef88f959))
* **frontend:** move settings access to home screen with back nav ([46ccc41](https://github.com/madrigal-eschat/WearTrack/commit/46ccc4175c6773c0dffb89776b24fdff16c7cf09))
* **frontend:** show remaining session time on home tab ([4d8666e](https://github.com/madrigal-eschat/WearTrack/commit/4d8666e1fcb3888c45182cbe34ce49e20b19e349))
* IconPickerSheet — categorised Phosphor icon browser with search ([7db7176](https://github.com/madrigal-eschat/WearTrack/commit/7db7176b7b111a80361570db94b769e0296385ac))
* IconPickerTrigger component ([cdbf6cf](https://github.com/madrigal-eschat/WearTrack/commit/cdbf6cf62151a12b630502ad0dc1a92c737a9126))
* integrate color picker into item form with random default ([d83c82e](https://github.com/madrigal-eschat/WearTrack/commit/d83c82ebd9bf35727ca31f40b439f64018eca798))
* **leaderboards:** rank longest streak by session count ([2943197](https://github.com/madrigal-eschat/WearTrack/commit/2943197924d0334dd645a65cb483307d6eba9df1))
* migrate item colors to oklch format ([9373eec](https://github.com/madrigal-eschat/WearTrack/commit/9373eeca5aa522858e6a912057bc708a483542e3))
* phCategories utility — buildPhCategories and filterIcons ([052e5e2](https://github.com/madrigal-eschat/WearTrack/commit/052e5e24ffd5bb707010a1f5d7a8062624a4cfd7))
* replace icon text field with IconPickerSheet in Add Category form ([600637e](https://github.com/madrigal-eschat/WearTrack/commit/600637eab9bd395f9d285c69d34483ed75a2a6ab))
* session-based worn time, progress bar, and row colour alerts ([fb544ac](https://github.com/madrigal-eschat/WearTrack/commit/fb544ac0c8c7f967cce3ff33101224062c22eba0))
* show idle max wear and rest warning on Home tab ([688d571](https://github.com/madrigal-eschat/WearTrack/commit/688d571bcc4540e93cf67f1b2d2822639ead8029))
* **sp5:** initial Vue 3 PWA frontend ([1f33d3f](https://github.com/madrigal-eschat/WearTrack/commit/1f33d3ffc264ede8e5d9c89715ec14c6be92451a))
* **stats:** derive wear from elapsed; per-category break grace for streaks ([8b47077](https://github.com/madrigal-eschat/WearTrack/commit/8b47077db3fdf1806180daa5fa08ade8733be64a))
* **store:** category store for target/max/grace/min-rest columns ([574e9d9](https://github.com/madrigal-eschat/WearTrack/commit/574e9d9eb678c6bb821515c7afa6fc3f60589e83))
* **store:** session start/end on target/max + per-category previous & injury ([aeb62ec](https://github.com/madrigal-eschat/WearTrack/commit/aeb62ec62bb5d7b1152f4732376bd436ea03b808))
* UI polish pass — icons, progress bar, calendar, tabs ([4ed489d](https://github.com/madrigal-eschat/WearTrack/commit/4ed489da5f7e13546a4a941e3d2286e522c5eb46)), closes [#inner](https://github.com/madrigal-eschat/WearTrack/issues/inner)
* Vite plugin generates ph-categories.json at build time ([35a92f7](https://github.com/madrigal-eschat/WearTrack/commit/35a92f77ccb1d07c7efce6cb00e0242d14df02cd))


### Reverts

* remove bundled @iconify-json/ph; use CDN icons again ([eae3d4c](https://github.com/madrigal-eschat/WearTrack/commit/eae3d4cebe2b112d66d49de6526125a37ff30148))
