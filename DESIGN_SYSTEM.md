# Reclaim design system

Lumina informs the editorial typographic hierarchy, fine linework, forest-green focal surfaces, and warm neutral canvas. Reclaim will use its own composition and identity.

| Token | Color | Role |
| --- | --- | --- |
| Canvas | #F5F3EF | Warm ivory background |
| Surface | #FFFFFF | Grouped content |
| Subtle surface | #EAE7E2 | Warm grey |
| Ink | #171A17 | Primary text |
| Muted ink | #666D65 | Secondary text |
| Forest | #0B291C | Financial focal surface and primary action |
| Secondary green | #285640 | Interactive emphasis and focus |
| On forest | #F5F3EF | Primary text on forest |
| Sage | #B3CBAA | Secondary text and chart accent |
| Lime | #DCE7A0 | Selected accent |
| Divider | #DCDDD5 | Decorative separation |
| Amber | #E9B44C | Chart accent |
| Lavender | #C9C1DE | Chart accent |
| Error | #B83B3B | Feedback |

Use Instrument Serif for 48–56px financial figures, 32–36px page headings, and 24–28px section headings. Use Manrope for 14–16px body text, 13–14px support text, and 12px captions. Use tabular numerals for financial figures where supported.

Use a 4px base, an 8px layout grid, 24px mobile gutters, 28–40px section spacing, and 16–24px panel padding. Use 6–8px radii for small elements, 10–12px for controls, 12–16px for cards, and 24px top corners for sheets. Use shading and dividers sparingly.

Use Lucide at 24px for primary icons and 16–20px for supporting icons, with a 1.5px stroke. Give icon controls accessible names and hide decorative icons from assistive technology. Use 150–250ms transitions, with reduced-motion support.

Target 4.5:1 contrast for normal text and 3:1 for large text and essential control boundaries. Provide 44px touch targets where practical, visible keyboard focus, and reduced-motion support. Preserve reading order and reflow at 320 CSS pixels. Communicate status through text alongside color.

## Desktop device presentation

Use a centered iPhone 16 Pro-inspired enclosure around a 402 × 874 CSS pixel display. Fit the complete device to the available height proportionally, capped at 1×. Use the existing Warm Grey token (#EAE7E2) for the solid stage and keep the display on the Warm Ivory canvas. Hardware details use a fine black bezel, dark titanium edge, restrained shadow, and discreet side buttons. The simulated 9:41 status bar, Dynamic Island, and home indicator are decorative.

Reserve 56px above and 20px below the internal app for simulated screen furniture. The app body scrolls independently, with bottom navigation outside the scrolling region and sheets visually confined to the display. Hide the scrollbar while preserving touch, wheel, and keyboard scrolling. At widths below 768px or on touch-primary devices, render directly with native safe-area insets.

## Subscriptions list

Use an open monthly commitment summary, a visible search outline, and 40px brand tiles within a flat divided list. Use the stronger control-border token (#858B80) for search and filter boundaries. Status selection uses a forest underline and native radio semantics. The filter sheet stages category and sort changes until Apply.

The six local service marks are sourced from [Simple Icons](https://github.com/simple-icons/simple-icons) and [Vector Logos](https://github.com/gilbarbara/logos) for Figma.

## Subscription detail

Use the 64px service tile and centered editorial price above a compact forest renewal panel. Present account information as aligned label–value rows with separators. Keep the secondary header available while scrolling and omit primary tabs in detail views. Management actions progress from solid forest to outline to destructive text. Reminder switches use a 44px hit area and explicit local-preference copy.

## Savings

Use a forest summary with an annual-first period control, a 48–56px financial figure, and a slim reduction meter. Pair labeled amounts with proportional bars in the open comparison section. Keep the active-service selector in a divided list with native checkbox semantics, full-row hit areas, and visible focus. Place Review subscriptions after the selection summary in normal scroll flow, above the fixed navigation. Label projected amounts and distinguish selection from cancellation.

## Add Subscription

Use a centered step label and a two-segment progress line in the flow header. Keep the primary tabs out of the flow. Give each catalog row a 40px local service tile, a named category, and a 44px or larger target. Put visible labels above native, custom-styled USD, date, and select controls. Present field errors inline, focus the first invalid field on submit, and show the annual commitment on a sage surface. Keep the save button in the scrolling form and use a contained sheet for discarding drafts.

The expanded catalog uses brand marks from [Simple Icons](https://github.com/simple-icons/simple-icons), [Vector Logos](https://github.com/gilbarbara/logos), and [Wikimedia Commons](https://commons.wikimedia.org/).

## Completion screens

Welcome uses the forest canvas and a geometric motif, with a lime first action. Empty Overview retains the existing financial summary and gives the first-add action a clear place below it. Edit reuses the annual preview and labeled fields from Add Subscription. Results use a sage financial summary and the same labeled comparison bars as Savings. Notifications and Settings use grouped, divided rows. Destructive confirmations keep a distinct error-colored action and a visible way to keep the current record or workspace.

## Final polish

Use the financial figure utility for prominent USD amounts so long values wrap within their container. Use one local service mark component across catalog, payment, notification, savings, and detail views. Keep category markers secondary to their text labels.

Add and Edit use a monthly/yearly radio segment and device-contained calendar, category, and reminder timing sheets. Settings reuses the reminder sheet. Calendar supports arrow keys, Home/End, and Page Up/Page Down. Dialogs constrain keyboard focus and return it to the invoking control. Keep sheet content independently scrollable, with a dedicated simulated home-indicator area on desktop and native safe-area padding on mobile.

Motion uses a 200ms screen and figure entrance, a 250ms sheet entrance, 120ms press feedback, and reduced-motion overrides. Desktop toasts occupy the right side of the simulated status strip, outside the app’s action and navigation areas.
