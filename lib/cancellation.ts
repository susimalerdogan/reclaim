export const cancellationGuides: Record<string, { text: string; href: string }> = {
  netflix: { text: "Sign in to Netflix, open your membership settings, and finish the cancellation. If a partner bills you, follow the billing instructions in your Netflix account.", href: "https://help.netflix.com/en/node/407" },
  spotify: { text: "Open Manage your plan in your Spotify account and choose to cancel. For partner-billed plans, check the payment section for the partner’s contact information.", href: "https://support.spotify.com/us/article/cancel-premium/" },
  adobe: { text: "If Adobe bills you directly, sign in and open Manage plan. Review the cancellation terms before confirming with Adobe.", href: "https://helpx.adobe.com/account/individual/subscriptions-and-plans/renewals-and-cancellations/cancel-adobe-subscription.html" },
  figma: { text: "For a Professional plan, open the team’s Admin settings and find the plan controls. Follow the instructions for your team’s plan before confirming.", href: "https://help.figma.com/hc/en-us/articles/360046216313-Upgrade-or-downgrade-your-plan" },
  notion: { text: "Open the workspace’s Billing settings and review Change plan. Confirm the downgrade with Notion or use the app store that bills you.", href: "https://www.notion.com/help/plan-downgrade" },
  icloud: { text: "Review your current iCloud storage before changing plans. Apple’s steps vary by device and software version.", href: "https://support.apple.com/en-us/108318" },
  "apple-music": { text: "If Apple bills you, open Subscriptions in your Apple Account settings and select Apple Music. Follow Apple’s instructions to cancel.", href: "https://support.apple.com/en-us/118428" },
};
