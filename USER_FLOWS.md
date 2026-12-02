# Reclaim user flows

Primary navigation connects Overview, Subscriptions, and Savings. Overview also provides Notifications, Settings, and Add subscription entry points.

| Screen | Name | Role |
| --- | --- | --- |
| R01 | Welcome | Supporting |
| R02 | Empty Overview | Supporting |
| R03 | Overview | Core · approved |
| R04 | Subscriptions | Core · approved |
| R05 | Select a Service | Supporting · milestone 5 |
| R06 | Add Subscription | Supporting · milestone 5 |
| R07 | Subscription Detail | Core · approved |
| R08 | Edit Subscription | Supporting |
| R09 | Remove Subscription Confirmation | Bottom sheet |
| R10 | Savings | Core · approved |
| R11 | Savings Calculator | Supporting |
| R12 | Savings Result | Supporting |
| R13 | Cancellation Guide | Bottom sheet |
| R14 | Notifications | Supporting |
| R15 | Settings | Supporting |

## Journeys

- Overview → switch between monthly spending and yearly equivalent → review category shares and upcoming renewals.
- Welcome → Empty Overview → Select a Service → Add Subscription → populated Overview.
- Overview or Subscriptions → Select a Service → choose an existing or custom service → Add Subscription → save → return to source.
- Subscriptions → Subscription Detail → Edit Subscription → save.
- Subscription Detail → Remove Subscription Confirmation → confirm → refreshed Subscriptions.
- Subscription Detail → Cancellation Guide → follow provider instructions → confirm cancellation in Reclaim → updated status.
- Savings → select active subscriptions → compare hypothetical monthly expenses → switch between monthly and yearly savings → Review subscriptions. Review opens R12, where each selected record can open its R13 cancellation guide. Selections stay in the tab session and affect only the simulation.
- Notifications → select upcoming payment → Subscription Detail.

R03 opens directly with demo data for portfolio review. Its bottom navigation links to R04, where users can search, filter by status and category, and sort the same subscription records. R03 and R04 open R05. R05 preserves search and category when revisiting the catalog, and R06 preserves drafts while choosing a service. Successful saves return to the origin with a toast. Closing changed drafts requires confirmation. Overview payment rows and Subscriptions rows open the same R07 detail route. Back returns to the originating screen, restoring its in-app context. A directly opened detail link falls back to Subscriptions. Reminder preferences generate in-app notifications during the saved renewal window.

- First visit → Welcome → Get started for an empty workspace or Explore demo for the six demo subscriptions. Existing workspaces open directly in Overview.
- Overview → Notifications → mark a renewal read individually by opening its detail, or mark all visible renewal reminders read.
- Overview → Settings → save reminder preferences, export JSON, or confirm a demo reset or clear. Clearing opens an empty Overview on return.
- R11 is the calculator within R10. R09 is a confirmation sheet within R07. R13 can return to either R07 or R12.

Add and Edit date, category, and reminder controls open inside the current screen as bottom sheets. Escape returns to the originating field. Changing the month preserves the draft until a date is chosen. Already-cancelled detail records retain Edit and Remove while omitting the redundant cancellation entry.
