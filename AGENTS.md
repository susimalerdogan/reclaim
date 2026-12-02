# Reclaim project instructions

Reclaim is a mobile-first subscription finance app for a professional design portfolio. Use PLAN.md for milestones, DESIGN_SYSTEM.md for design decisions, and USER_FLOWS.md for screen scope and navigation. The supplied Reclaim master brief governs product requirements.

Implement only approved product scope. The completion brief authorizes R01–R15 in one implementation cycle, with R11 integrated into R10. R03, R04, R07, R10, R05, and R06 establish the approved visual direction.

Use Lumina as direction for editorial serif typography, outline icons, warm neutral surfaces, and forest green. Create an original Reclaim composition and identity. Use whitespace and type for hierarchy. Reserve boxes and borders for meaningful grouping. Avoid generic dashboards, default shadcn styling, emoji icons, and unapproved features.

Keep the MVP manual and local. Exclude banking integrations, payment processing, automatic cancellation, and AI features. Use USD and distinguish removing a record from cancelling an external subscription.

Use Next.js App Router, TypeScript, Tailwind CSS, Lucide React, Instrument Serif, and Manrope. Prefer reusable components and semantic CSS tokens. Store subscription data locally with versioned, validated persistence. Calculate financial summaries from records using integer minor units and explicit billing intervals.

Target WCAG 2.2 AA. Verify keyboard navigation, contrast, visible focus, responsive reflow, and actual interactions. Inspect R03 at 390 × 844 before closing the milestone.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Device presentation

Use a shared desktop-only iPhone 16 Pro-inspired presentation shell with a 402 × 874 CSS pixel screen, proportional height fitting, a thin titanium frame, and a solid Warm Grey stage. Keep simulated chrome decorative and separate from the live application. The app scrolls within the stationary screen, with anchored navigation and dialog geometry contained by the display. Narrow and touch-primary viewports render the app directly with native safe areas. Verify both modes before requesting approval.

Use the existing picker sheets and shared switch track for subscription controls. Keep keyboard and pointer activation equivalent, preserve focus on close, and test the smallest screen and short desktop frame. Do not seed or reset existing records without user action.
