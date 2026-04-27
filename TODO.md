# Personal Finance Manager - Implementation Plan

## Phase 1: Foundation & Fixes
- [x] Create TODO.md
- [x] Fix `src/app/models/transaction.ts` (remove duplicate, add Budget model)
- [x] Add routes in `src/app/app.routes.ts`
- [x] Replace default `src/app/app.html` with navbar + router-outlet
- [x] Update `src/app/app.ts` with RouterLink import
- [x] Register ng2-charts providers in `src/app/app.config.ts`
- [x] Add global styles in `src/styles.css`

## Phase 2: State Management & Service Layer
- [x] Rewrite `src/app/services/transaction.ts` with Signals, update, budget alerts, API sync simulation
- [x] Update `src/app/services/transaction.spec.ts`

## Phase 3: Dashboard (Analytics & Alerts)
- [x] Update `src/app/pages/dashboard/dashboard.ts` with multiple charts, summaries, alerts
- [x] Update `src/app/pages/dashboard/dashboard.html`
- [x] Update `src/app/pages/dashboard/dashboard.css`

## Phase 4: Add/Edit Transaction (Advanced Reactive Forms)
- [x] Update `src/app/pages/add-transaction/add-transaction.ts` for add/edit mode, categories
- [x] Update `src/app/pages/add-transaction/add-transaction.html`
- [x] Update `src/app/pages/add-transaction/add-transaction.css`

## Phase 5: Transaction List & Item
- [x] Update `src/app/components/transaction-list/transaction-list.ts` with filtering/sorting/signals
- [x] Update `src/app/components/transaction-list/transaction-list.html`
- [x] Update `src/app/components/transaction-list/transaction-list.css`
- [x] Update `src/app/components/transaction-item/transaction-item.ts` with inputs/outputs
- [x] Update `src/app/components/transaction-item/transaction-item.html`
- [x] Update `src/app/components/transaction-item/transaction-item.css`
- [x] Implement `src/app/directives/highlight.ts`

## Phase 6: Reports Page
- [x] Create `src/app/pages/reports/reports.ts`
- [x] Create `src/app/pages/reports/reports.html`
- [x] Create `src/app/pages/reports/reports.css`

## Phase 7: Testing & Polish
- [x] Run `ng build` to verify compilation
- [x] Fix SSR localStorage errors with `isPlatformBrowser` guards
- [x] Fix unused RouterLink import warning
- [x] Fix prerender dynamic route error in `app.routes.server.ts`

