# Implementation plan

## Milestone 1 · R03 Overview

1. Inspect the workspace and the Lumina mood board.
2. Establish the project documentation and initialize the Next.js stack.
3. Define the semantic design tokens and build reusable layout, typography, and control foundations.
4. Implement the brief’s R03 hierarchy, period toggle, category breakdown, and upcoming payments.
5. Build the Overview with realistic demo records, local persistence, and derived financial summaries.
6. Run the development server. Inspect at 390 × 844 and check reflow at smaller and larger widths.
7. Verify keyboard behavior, contrast, storage persistence, and totals. Fix findings and request visual approval.

R03 and the desktop device presentation are complete and approved.

## Milestone 2 · R04 Subscriptions

- Implemented the editorial monthly commitment, active count, and six-service list at `/subscriptions`.
- Connected Overview and Subscriptions to the shared local store and bottom navigation.
- Verified live search, the All/Active/Cancelled status control, category filtering, three sort options, result counts, empty states, and keyboard interaction.
- Inspected the 402 × 874 device display and 320–430px direct mobile layouts. Verified independent scrolling and anchored navigation.
- R04 is approved. Its Add subscription entry now connects to R05.

## Milestone 3 · R07 Subscription Detail

- Implemented a dynamic detail route from Overview payments and the Subscriptions list.
- Added computed renewal dates, relative timing, annual commitments, cancelled and missing-record states, and persistent reminder preferences.
- Verified all six demo records, custom service fallback, annual billing, renewals due today, Back navigation, keyboard controls, and 320–430px mobile layouts inside the shared presentation.
- R07 is approved. Its edit, removal, and cancellation entry points are connected.

## Milestone 4 · R10 Savings

- Implemented the Savings tab with an annual-first potential savings summary, proportional monthly comparison, active subscription selection, and review availability feedback.
- Calculated scenarios in annual USD cents and converted to monthly figures for display. Kept the simulation separate from subscription records.
- Verified session selection, invalid-selection removal, annual and zero-cost data, keyboard interaction, and 320–430px mobile layouts in the existing presentation.
- R10 is approved. Its calculator also serves R11 and opens R12.

## Milestone 5 · R05 and R06 Add Subscription

- Implemented an 18-service searchable catalog, category filters, and a custom service option.
- Added a reusable USD form with inline validation, duplicate guidance, monthly and yearly annual previews, and local reminder timing preferences.
- Connected both entry points to the shared store, origin restoration, discard confirmation, and a success toast.
- Verified both entry points, updates across the core screens, refresh persistence, keyboard interaction, and mobile widths from 320px to 430px.
- R05 and R06 are complete and provide the shared form foundation for R08.

## Completion cycle · R01, R02, R08, R09, R11–R15

- Delivered first-run and empty workspaces, editing, removal confirmation, the existing calculator as R11, Savings Result, cancellation guidance, Notifications, and Settings.
- Connected shared persistence, reminder read states, exports, and confirmed reset and clear actions. Preserved existing records on first run.
- Verified the connected journeys and captured all 15 numbered views in the desktop device. See README.md for local launch instructions and product limitations.

## Final design polish and production QA

- Replaced native picker surfaces with shared mobile-first controls and improved keyboard travel, focus return, and device containment.
- Unified service marks, refined financial figure wrapping and comparison hierarchy, and corrected cancellation actions for inactive records.
- Re-inspected the 15 views, collected refreshed desktop captures, and re-ran the connected journeys and responsive checks.
