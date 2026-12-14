import type { EditorialVisual } from "@/components/blog/EditorialGuideArticle";

const images = "/images/blog";

export const inrBillingMigrationVisual: EditorialVisual = {
  eyebrow: "Cloud API billing guide",
  heroSquare: `${images}/whatsapp-inr-billing-migration-december-2026/cover-hero-square-2026-12-watermarked.webp`,
  quickLinks: ["dates-and-eligibility", "what-migration-copies", "migration-checklist"],
  focusSectionId: "migration-checklist",
  figureEyebrow: "INR migration review",
  figureTitle: "Check the clone before switching billing",
  figureIntro: "Keep the phone mapping, copied assets and new payment method visible at cutover.",
  mobileFigure: `${images}/whatsapp-inr-billing-migration-december-2026/body-mobile-refined-2026-12-watermarked.webp`,
  cards: [
    { title: "Scope", text: "Confirm Sold-To country and every affected Messaging Account." },
    { title: "Clone", text: "Compare templates, Flows, permissions and identifiers." },
    { title: "Deliver", text: "Verify INR funding and actual message delivery after cutover." },
  ],
};

export const callingQualityRatingVisual: EditorialVisual = {
  eyebrow: "Calling API monitoring guide",
  heroSquare: `${images}/whatsapp-calling-quality-rating-november-2026/cover-hero-square-editorial-2026-11-watermarked.webp`,
  quickLinks: ["announcement-and-scope", "read-the-rating", "api-and-webhook"],
  focusSectionId: "api-and-webhook",
  figureEyebrow: "Calling quality monitor",
  figureTitle: "Read the number, then review the change",
  figureIntro: "A rating transition is an early signal; verify the current API value and any actual restriction.",
  mobileFigure: `${images}/whatsapp-calling-quality-rating-november-2026/quality-monitor-mobile-editorial-2026-11-watermarked.webp`,
  cards: [
    { title: "Read", text: "Check the exact number's current calling quality rating." },
    { title: "Observe", text: "Capture account_update transitions for that number." },
    { title: "Review", text: "Check feedback and restriction state before responding." },
  ],
};

export const qualityBasedCallingVisual: EditorialVisual = {
  eyebrow: "Calling API eligibility guide",
  heroSquare: `${images}/whatsapp-quality-based-business-calling-november-2026/cover-hero-square-editorial-2026-11-watermarked.webp`,
  quickLinks: ["announcement-and-rollout", "user-control", "limits-and-pilot"],
  focusSectionId: "limits-and-pilot",
  figureEyebrow: "Calling readiness",
  figureTitle: "Check access, user choice and limit",
  figureIntro: "The new model applies only to an enrolled number and still depends on the user's calling controls.",
  mobileFigure: `${images}/whatsapp-quality-based-business-calling-november-2026/calling-checks-mobile-editorial-2026-11-watermarked.webp`,
  cards: [
    { title: "Enroll", text: "Confirm the exact phone number and country are eligible for quality-based calling." },
    { title: "Respect", text: "Check whether the user declined or revoked permanent call permission." },
    { title: "Observe", text: "Record the applicable tier and separate ringing from an answered call." },
  ],
};

export const conversationAnalyticsSunsetVisual: EditorialVisual = {
  eyebrow: "Cloud API reporting guide",
  heroSquare: `${images}/whatsapp-conversation-analytics-sunset-november-2026/cover-hero-square-editorial-2026-10-watermarked.webp`,
  quickLinks: ["dates-and-scope", "which-field-to-use", "migration-checklist"],
  focusSectionId: "migration-checklist",
  figureEyebrow: "Reporting migration",
  figureTitle: "Audit the old field, then compare evidence",
  figureIntro: "Conversation counts and delivered-message pricing need different labels, units and checks.",
  mobileFigure: `${images}/whatsapp-conversation-analytics-sunset-november-2026/reporting-migration-mobile-editorial-2026-10-watermarked.webp`,
  cards: [
    { title: "Inventory", text: "Find every scheduled query that requests conversation_analytics." },
    { title: "Select", text: "Choose message activity or pricing metrics for each report." },
    { title: "Reconcile", text: "Compare the new unit and approximate cost with billing evidence." },
  ],
};

export const marketingMessagesMigrationVisual: EditorialVisual = {
  eyebrow: "Cloud API migration guide",
  heroSquare: `${images}/whatsapp-cloud-api-marketing-messages-sunset-2027/cover-hero-square-editorial-2026-10-watermarked.webp`,
  quickLinks: ["announcement-and-dates", "scope-by-category", "migration-plan"],
  focusSectionId: "migration-plan",
  figureEyebrow: "Marketing send migration",
  figureTitle: "Inventory, pilot, then move campaigns",
  figureIntro: "Keep the two 2027 dates, template category and observed delivery outcome visible in one plan.",
  mobileFigure: `${images}/whatsapp-cloud-api-marketing-messages-sunset-2027/migration-path-mobile-editorial-2026-10-watermarked.webp`,
  cards: [
    { title: "Inventory", text: "Locate each account and marketing sender that still uses Cloud API." },
    { title: "Route", text: "Use Meta's latest template category to choose the send endpoint." },
    { title: "Verify", text: "Compare API response, delivery events and billing before rollout." },
  ],
};

export const accountModelVisual: EditorialVisual = {
  eyebrow: "Cloud API account guide",
  heroSquare: `${images}/whatsapp-account-model-messaging-accounts-october-2026/cover-hero-square-editorial-2026-10-watermarked.webp`,
  quickLinks: ["timeline-and-scope", "two-account-roles", "safe-review"],
  focusSectionId: "multiple-integrations",
  figureEyebrow: "Account and routing map",
  figureTitle: "One number, separate messaging accounts",
  figureIntro: "Check the number owner, each integration's templates and billing, and the inbound responder.",
  mobileFigure: `${images}/whatsapp-account-model-messaging-accounts-october-2026/account-routing-mobile-editorial-2026-10-watermarked.webp`,
  cards: [
    { title: "Identity", text: "Confirm the WhatsApp Account that holds the business phone number." },
    { title: "Messaging", text: "Check each integration's templates, payment method and account ID." },
    { title: "Routing", text: "Verify who receives and replies to each incoming conversation." },
  ],
};

export const directSendVisual: EditorialVisual = {
  eyebrow: "Cloud API eligibility guide",
  heroSquare: `${images}/whatsapp-direct-send-utility-eligibility-2026/cover-hero-square-editorial-2026-10-watermarked.webp`,
  quickLinks: ["what-changed", "eligibility-check", "pilot-checklist"],
  focusSectionId: "pilot-checklist",
  figureEyebrow: "Direct Send pilot",
  figureTitle: "Check access, category and outcome",
  figureIntro: "A messaging limit is only a starting signal. Confirm the account banner and test one suitable utility message.",
  mobileFigure: `${images}/whatsapp-direct-send-utility-eligibility-2026/eligibility-check-mobile-editorial-2026-10-watermarked.webp`,
  cards: [
    { title: "Eligibility", text: "Confirm the intended account's Direct Send banner in WhatsApp Manager." },
    { title: "Content", text: "Use a permitted, genuinely transactional Utility message and supported format." },
    { title: "Outcome", text: "Check the API response and later delivery evidence separately." },
  ],
};

export const mcpNewsVisual: EditorialVisual = {
  eyebrow: "Cloud API setup guide",
  heroSquare: `${images}/whatsapp-business-tools-mcp-onboarding-2026/cover-hero-square-editorial-2026-10-watermarked.webp`,
  quickLinks: ["announcement-and-availability", "before-connecting", "pilot-and-proof"],
  focusSectionId: "before-connecting",
  figureEyebrow: "Setup review",
  figureTitle: "Keep a person responsible for each change",
  figureIntro: "Define the target account, permitted action and expected result before an agent-assisted test.",
  mobileFigure: `${images}/whatsapp-business-tools-mcp-onboarding-2026/review-checklist-mobile-editorial-2026-10-watermarked.webp`,
  cards: [
    { title: "Target", text: "Confirm the intended business, app, WhatsApp account and test number." },
    { title: "Permission", text: "Review the operator role and approve each asset change or test send." },
    { title: "Outcome", text: "Compare the response and later events with the expected result." },
  ],
};

export const sheetsVisual: EditorialVisual = {
  eyebrow: "Import & validation guide",
  heroSquare: `${images}/busy-erp-google-sheets-integration-complete-guide/cover-hero-square-2026-10-watermarked.webp`,
  quickLinks: ["choose-input", "csv-import", "validate-data"],
  focusSectionId: "validate-data",
  figureEyebrow: "Evidence illustration",
  figureTitle: "Validate the reporting copy against its source",
  figureIntro: "A successful import is only a starting state. Compare the rows and totals before relying on a dashboard.",
  mobileFigure: `${images}/busy-erp-google-sheets-integration-complete-guide/body-mobile-refined-2026-10-watermarked.webp`,
  cards: [
    { title: "Source", text: "Keep the original export, company and financial-year context available." },
    { title: "Match", text: "Check row counts, dates, amounts and duplicates against that export." },
    { title: "Freshness", text: "Record when the copy was produced and who reviews exceptions." },
  ],
};

export const graphMigrationVisual: EditorialVisual = {
  eyebrow: "Migration field guide",
  heroSquare: `${images}/whatsapp-graph-api-v24-to-v25-transition-guide/cover-hero-square-2026-10-watermarked.webp`,
  quickLinks: ["version-evidence", "feature-comparison", "migration-pilot"],
  focusSectionId: "migration-pilot",
  figureEyebrow: "Migration decision map",
  figureTitle: "Evidence before a limited pilot",
  figureIntro: "A version label does not establish feature support. Keep the current contract and recovery route in view.",
  mobileFigure: `${images}/whatsapp-graph-api-v24-to-v25-transition-guide/body-mobile-refined-2026-10-watermarked.webp`,
  cards: [
    { title: "Document", text: "Record the current integration and the supported target contract." },
    { title: "Rehearse", text: "Use synthetic events to check the consumers a change could affect." },
    { title: "Recover", text: "Set stop and rollback criteria before the limited pilot." },
  ],
};

export const usernameVisual: EditorialVisual = {
  eyebrow: "Identity readiness guide",
  heroSquare: `${images}/whatsapp-username-system-2026-complete-guide/cover-hero-square-2026-10-watermarked.webp`,
  quickLinks: ["announcement", "addressability", "identity-mapping"],
  focusSectionId: "identity-mapping",
  figureEyebrow: "Identity decision map",
  figureTitle: "Keep ambiguous customer matches unresolved",
  figureIntro: "A handle, phone reference and internal customer record need their own source and scope.",
  mobileFigure: `${images}/whatsapp-username-system-2026-complete-guide/body-mobile-refined-2026-10-watermarked.webp`,
  cards: [
    { title: "Source", text: "Preserve where each external identifier came from." },
    { title: "Scope", text: "Confirm the documented namespace and account rollout before joining records." },
    { title: "Review", text: "Keep uncertain matches separate and reversible." },
  ],
};

export const plusVisual: EditorialVisual = {
  eyebrow: "Subscription decision guide",
  heroSquare: `${images}/whatsapp-plus-launch-2026-premium-subscription-guide/cover-hero-square-2026-10-watermarked.webp`,
  quickLinks: ["announcement", "benefits", "price-and-plan"],
  focusSectionId: "price-and-plan",
  figureEyebrow: "Offer review",
  figureTitle: "Read the offer that is actually shown to you",
  figureIntro: "An announcement does not settle local availability, included features or renewal terms.",
  mobileFigure: `${images}/whatsapp-plus-launch-2026-premium-subscription-guide/body-mobile-refined-2026-10-watermarked.webp`,
  cards: [
    { title: "Availability", text: "Check the genuine account offer in the app." },
    { title: "Included terms", text: "Compare features against your actual use, not a preview." },
    { title: "Renewal", text: "Read the local price, billing period and cancellation terms before buying." },
  ],
};

export const webMigrationVisual: EditorialVisual = {
  eyebrow: "Migration planning guide",
  heroSquare: `${images}/whatsapp-web-6-hour-logout-unofficial-api-migration-guide/cover-hero-square-2026-10-watermarked.webp`,
  quickLinks: ["migration-session-dependency", "guide-platform-conditions", "migration-cutover"],
  focusSectionId: "migration-cutover",
  figureEyebrow: "Cutover decision map",
  figureTitle: "Assess, rehearse and retain a recovery path",
  figureIntro: "A browser-linked dependency needs an inventory and stop criteria before any separately authorized migration.",
  mobileFigure: `${images}/whatsapp-web-6-hour-logout-unofficial-api-migration-guide/body-mobile-refined-2026-10-watermarked.webp`,
  cards: [
    { title: "Assess", text: "Record the current session dependency, number state and supported path." },
    { title: "Rehearse", text: "Test synthetic failures and uncertain delivery without customer traffic." },
    { title: "Recover", text: "Set an operator pause and rollback criteria before a pilot." },
  ],
};

export const logoutRuleVisual: EditorialVisual = {
  eyebrow: "Historical rule explainer",
  heroSquare: `${images}/whatsapp-web-6-hour-logout-rule-india-2026/cover-hero-square-2026-10-watermarked.webp`,
  quickLinks: ["historical-announcement", "current-status", "session-recovery"],
  focusSectionId: "session-recovery",
  figureEyebrow: "Investigation map",
  figureTitle: "Observe the interruption before naming its cause",
  figureIntro: "A dated direction does not prove why a particular browser-linked session disconnected today.",
  mobileFigure: `${images}/whatsapp-web-6-hour-logout-rule-india-2026/body-mobile-refined-2026-10-watermarked.webp`,
  cards: [
    { title: "Observe", text: "Record the connection, device and client state at the time of interruption." },
    { title: "Separate", text: "Keep historical announcements apart from current account evidence." },
    { title: "Recover", text: "Give staff a safe route to resume work without a guessed timer." },
  ],
};

export const busyBenefitsVisual: EditorialVisual = {
  eyebrow: "Workflow evaluation guide",
  heroSquare: `${images}/busy-accounting-whatsapp-integration-benefits/cover-hero-square-2026-10-watermarked.webp`,
  quickLinks: ["choose-workflow", "invoice-delivery", "implementation"],
  focusSectionId: "invoice-delivery",
  figureEyebrow: "Invoice workflow",
  figureTitle: "Review the document, recipient and permission",
  figureIntro: "A candidate accounting workflow still needs source records, an authorized recipient and an outcome path.",
  mobileFigure: `${images}/busy-accounting-whatsapp-integration-benefits/body-mobile-refined-2026-10-watermarked.webp`,
  cards: [
    { title: "Document", text: "Confirm the final invoice and the correct business record." },
    { title: "Recipient", text: "Check the customer mapping and messaging permission." },
    { title: "Outcome", text: "Retain a pause and human path for failed or unknown delivery." },
  ],
};

export const octoberPricingVisual: EditorialVisual = {
  eyebrow: "India pricing guide",
  heroSquare: `${images}/meta-whatsapp-pricing-october-2026/cover-hero-square-2026-10-watermarked.webp`,
  quickLinks: ["october-changes", "india-list-rates", "service-free-entry"],
  focusSectionId: "service-free-entry",
  figureEyebrow: "Allowance and eligibility",
  figureTitle: "Keep two free-message mechanisms separate",
  figureIntro: "The monthly Service allowance and a confirmed free-entry window have different conditions and evidence.",
  mobileFigure: `${images}/meta-whatsapp-pricing-october-2026/body-mobile-refined-2026-10-watermarked.webp`,
  cards: [
    { title: "Allowance", text: "Track the Service amount remaining for the business phone number." },
    { title: "Free entry", text: "Confirm the eligible entry, business response and active window for the customer." },
    { title: "Evidence", text: "Keep unmatched or unverified deliveries in the budget until reconciled." },
  ],
};
