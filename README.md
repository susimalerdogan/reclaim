# Reclaim

Reclaim is a mobile-first portfolio application for tracking recurring expenses and exploring potential savings. Desktop displays the same live interface inside a 402 × 874 iPhone-inspired frame.

## Run locally

Use Node.js 20.9 or later. The project uses the npm lockfile and requires no environment variables.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Choose **Get started** for an empty workspace or **Explore demo** for six sample subscriptions. Existing data opens directly in Overview.

```sh
npm run typecheck
npm run build
npm start
```

## What’s included

| Views | Function |
| --- | --- |
| R01–R04 | Welcome, empty and populated Overview, Subscriptions |
| R05–R09 | Service catalog, create, detail, edit, removal confirmation |
| R10–R13 | Savings with integrated R11 calculator, result, cancellation guide |
| R14–R15 | In-app renewal reminders and Settings with JSON export, reset, and clear |

[View the 15 device screenshots](./screenshots/) and [read the user journeys](./USER_FLOWS.md).

SubscriptionForm serves creation and editing. Financial calculations share USD cent-based utilities. AppSheet, ConfirmationSheet, ServiceBrand, and the shared mobile shell provide consistent layouts and controls.

## Data and limitations

Records and preferences stay in this browser’s local storage. Savings selections live in session storage. This portfolio application supports USD, manual tracking, and in-app reminders. It has no accounts, sync, payments, push delivery, or automatic external cancellation. Provider guides are linked where verified. Other services receive general billing-provider guidance.

## Final QA

The final pass covered the live device preview plus 320px, 375 × 667, 390 × 844, 402 × 874, and 430px layouts in Chromium. Browser checks covered onboarding, creation, duplicate handling, edits, removal, external cancellation recording, search/filter/sort, Savings, notifications, export, reset and clear, persistence, invalid routes, and back navigation. Keyboard checks included month and day navigation, modal focus trapping and return, and reduced motion. Automated accessibility scans were run on representative screens and dialogs. The project currently exposes TypeScript and production build scripts. It has no separate lint or test scripts.

Official guidance is available from the [Netflix Help Center](https://help.netflix.com/en/node/407), [Spotify Support](https://support.spotify.com/us/article/cancel-premium/), [Adobe Help](https://helpx.adobe.com/account/individual/subscriptions-and-plans/renewals-and-cancellations/cancel-adobe-subscription.html), [Figma Help](https://help.figma.com/hc/en-us/articles/360046216313-Upgrade-or-downgrade-your-plan), [Notion Help](https://www.notion.com/help/plan-downgrade), [Apple Support](https://support.apple.com/en-us/118428), and [Google Play Help](https://support.google.com/googleplay/answer/7018481?hl=en).
