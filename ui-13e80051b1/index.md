# Desktop run history · PR #27926

Source `13e80051b19b214a3228b0077c0e537d6df34950` · merge base `3a3353089e795cab4a742a1d8c3bc1d9fc4bab5e`

macOS · Electron 42.11.16 · zh-CN · synthetic fixtures · both themes · current revision only

All 144 variants passed across 72 cases on the four pages that import the changed run card. I inspected all 62 overview images covering 632 captures. The shared locale table also loads on 345 other pages, which were outside this run.

The notification failure [on sheet 58](overview-58.png) keeps the successful run status and shows the delivery explanation below the duration. The ordinary successful run [on sheet 1](overview.png) has no delivery warning. Neither displays the task output.

Six non-failing text truncation warnings occurred in settings-search. The chat-layout-minimum, voice-input-narrow and voice-realtime-custom cases each raised one per theme. No run-card warning was reported.

| Overview | Captures | Page · case · theme |
| --- | ---: | --- |
| [01](overview.png) | 12 | plugin-event-detail · default · light<br>plugin-event-detail · default · dark<br>settings-search · model-tokens · light<br>settings-search · model-tokens · dark |
| [02](overview-2.png) | 9 | settings-search · archive-search · light<br>settings-search · archive-search · dark<br>settings-search · archive-legacy · light |
| [03](overview-3.png) | 11 | settings-search · archive-legacy · dark<br>settings-search · visibility-desktop-commit · light<br>settings-search · visibility-desktop-commit · dark |
| [04](overview-4.png) | 8 | settings-search · visibility-wallpaper-commit · light<br>settings-search · visibility-wallpaper-commit · dark |
| [05](overview-5.png) | 12 | settings-search · chat-layout · light<br>settings-search · chat-layout · dark |
| [06](overview-6.png) | 18 | settings-search · chat-layout-narrow · light<br>settings-search · chat-layout-narrow · dark<br>settings-search · chat-layout-minimum · light |
| [07](overview-7.png) | 6 | settings-search · chat-layout-minimum · dark |
| [08](overview-8.png) | 9 | settings-search · glass-none-50 · light |
| [09](overview-9.png) | 9 | settings-search · glass-none-50 · dark |
| [10](overview-10.png) | 9 | settings-search · glass-none-100 · light |
| [11](overview-11.png) | 9 | settings-search · glass-none-100 · dark |
| [12](overview-12.png) | 9 | settings-search · glass-cindy-window-50 · light |
| [13](overview-13.png) | 9 | settings-search · glass-cindy-window-50 · dark |
| [14](overview-14.png) | 9 | settings-search · glass-cindy-window-100 · light |
| [15](overview-15.png) | 9 | settings-search · glass-cindy-window-100 · dark |
| [16](overview-16.png) | 10 | settings-search · appearance-desktop-hidden · light |
| [17](overview-17.png) | 10 | settings-search · appearance-desktop-hidden · dark |
| [18](overview-18.png) | 8 | settings-search · appearance-wallpaper-hidden · light |
| [19](overview-19.png) | 8 | settings-search · appearance-wallpaper-hidden · dark |
| [20](overview-20.png) | 8 | settings-search · shortcuts-unsupported-macos · light |
| [21](overview-21.png) | 8 | settings-search · shortcuts-unsupported-macos · dark |
| [22](overview-22.png) | 7 | settings-search · personalization-custom · light |
| [23](overview-23.png) | 11 | settings-search · personalization-custom · dark<br>settings-search · worktree-model-naming · light |
| [24](overview-24.png) | 10 | settings-search · worktree-model-naming · dark<br>settings-search · session-recap · light<br>settings-search · session-recap · dark |
| [25](overview-25.png) | 10 | settings-search · accessories-escape · light<br>settings-search · accessories-escape · dark<br>settings-search · pi-return · light |
| [26](overview-26.png) | 12 | settings-search · pi-return · dark<br>settings-search · tab-switch · light<br>settings-search · tab-switch · dark |
| [27](overview-27.png) | 10 | settings-search · remote-signed-in · light<br>settings-search · remote-signed-in · dark |
| [28](overview-28.png) | 18 | settings-search · voice-input-narrow · light<br>settings-search · voice-input-narrow · dark |
| [29](overview-29.png) | 8 | settings-search · voice-realtime-recommended · light |
| [30](overview-30.png) | 8 | settings-search · voice-realtime-recommended · dark |
| [31](overview-31.png) | 18 | settings-search · voice-realtime-custom · light<br>settings-search · voice-realtime-custom · dark |
| [32](overview-32.png) | 6 | settings-search · sidebar-back-stays-put · light<br>settings-search · sidebar-back-stays-put · dark |
| [33](overview-33.png) | 9 | settings-search · default · light |
| [34](overview-34.png) | 9 | settings-search · default · dark |
| [35](overview-35.png) | 7 | settings-search · appearance · light |
| [36](overview-36.png) | 7 | settings-search · appearance · dark |
| [37](overview-37.png) | 12 | settings-search · personalization · light<br>settings-search · personalization · dark |
| [38](overview-38.png) | 8 | settings-search · voice-input · light |
| [39](overview-39.png) | 8 | settings-search · voice-input · dark |
| [40](overview-40.png) | 8 | settings-search · shortcuts · light |
| [41](overview-41.png) | 12 | settings-search · shortcuts · dark<br>settings-search · remote-control · light |
| [42](overview-42.png) | 12 | settings-search · remote-control · dark<br>settings-search · import · light<br>settings-search · import · dark |
| [43](overview-43.png) | 8 | settings-search · builtin-tools · light<br>settings-search · builtin-tools · dark |
| [44](overview-44.png) | 7 | settings-search · storage · light |
| [45](overview-45.png) | 11 | settings-search · storage · dark<br>settings-search · help · light |
| [46](overview-46.png) | 9 | settings-search · help · dark<br>settings-search · about · light |
| [47](overview-47.png) | 10 | settings-search · about · dark<br>settings-search · agent-island · light |
| [48](overview-48.png) | 9 | settings-search · agent-island · dark<br>settings-search · usage · light |
| [49](overview-49.png) | 9 | settings-search · usage · dark<br>settings-search · billing · light |
| [50](overview-50.png) | 9 | settings-search · billing · dark<br>settings-search · shared-tasks · light |
| [51](overview-51.png) | 12 | settings-search · shared-tasks · dark<br>settings-search · ghosts · light<br>settings-search · ghosts · dark |
| [52](overview-52.png) | 12 | setup-migration · settings-entry · light<br>setup-migration · settings-entry · dark<br>setup-migration · same-name · light<br>setup-migration · same-name · dark<br>setup-migration · source · light<br>setup-migration · source · dark |
| [53](overview-53.png) | 12 | setup-migration · default · light<br>setup-migration · default · dark<br>setup-migration · permissions · light<br>setup-migration · permissions · dark |
| [54](overview-54.png) | 12 | setup-migration · done · light<br>setup-migration · done · dark<br>setup-migration · confirm · light<br>setup-migration · confirm · dark<br>setup-migration · walkthrough · light<br>setup-migration · walkthrough · dark |
| [55](overview-55.png) | 12 | setup-migration · read-error · light<br>setup-migration · read-error · dark<br>setup-migration · settings · light<br>setup-migration · settings · dark<br>webhook-detail · cron-full · light<br>webhook-detail · cron-full · dark |
| [56](overview-56.png) | 11 | webhook-detail · cron-range · light<br>webhook-detail · cron-range · dark<br>webhook-detail · cron-partial · light<br>webhook-detail · cron-partial · dark<br>webhook-detail · expired-order · light |
| [57](overview-57.png) | 11 | webhook-detail · expired-order · dark<br>webhook-detail · expired · light<br>webhook-detail · expired · dark<br>webhook-detail · feishu-delivery · light<br>webhook-detail · feishu-delivery · dark |
| [58](overview-58.png) | 14 | webhook-detail · notification-failure · light<br>webhook-detail · notification-failure · dark<br>webhook-detail · single-pr · light<br>webhook-detail · single-pr · dark<br>webhook-detail · pr-polling · light<br>webhook-detail · pr-polling · dark |
| [59](overview-59.png) | 16 | webhook-detail · app-editing · light<br>webhook-detail · app-editing · dark<br>webhook-detail · app-source · light<br>webhook-detail · app-source · dark |
| [60](overview-60.png) | 12 | webhook-detail · app-connected · light<br>webhook-detail · app-connected · dark<br>webhook-detail · app-unauthorized · light<br>webhook-detail · app-unauthorized · dark<br>webhook-detail · app-disconnected · light<br>webhook-detail · app-disconnected · dark |
| [61](overview-61.png) | 16 | webhook-detail · default · light<br>webhook-detail · default · dark<br>webhook-detail · initial · light<br>webhook-detail · initial · dark<br>webhook-detail · released · light<br>webhook-detail · released · dark |
| [62](overview-62.png) | 10 | webhook-detail · offline · light<br>webhook-detail · offline · dark<br>webhook-detail · unsupported · light<br>webhook-detail · unsupported · dark |
