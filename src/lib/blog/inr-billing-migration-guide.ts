import type { ERPGuide } from "./erp-guides";

const metaPricing = { label: "Meta: WhatsApp Business Platform pricing and India billing localization", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/" };
const metaMigration = { label: "Meta: Change a Messaging Account's billing currency", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/change-billing-currency/" };
const metaAccount = { label: "Meta: Messaging Account model", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/account-model-evolution/messaging/" };

export const inrBillingMigrationGuide: ERPGuide = {
  slug: "whatsapp-inr-billing-migration-december-2026",
  title: "WhatsApp INR billing migration: the 31 December 2026 India deadline",
  description: "Eligible India businesses must move every WhatsApp Messaging Account to INR by 31 December 2026. Check scope, cloned assets, funding and delivery before cutover.",
  intro: "Meta's India billing-localization rule has a delivery consequence. Eligible customers must migrate every Messaging Account in their business portfolio to INR by 31 December 2026; from 1 January 2027, Meta says it will no longer deliver messages from their non-INR Messaging Accounts. This guide helps an account owner establish eligibility, plan the account clone and verify the cutover without assuming that a particular Whats91 customer is affected.",
  cover: {
    src: "/images/blog/whatsapp-inr-billing-migration-december-2026/cover-refined-2026-12-watermarked.webp",
    width: 1200,
    height: 630,
    alt: "Green illustration of a WhatsApp business phone beside a payment card moving to an INR billing card",
    caption: "Illustration: confirm account eligibility and funding before switching the billing currency.",
  },
  sections: [
    {
      id: "dates-and-eligibility",
      heading: "Check the dates and the exact eligible accounts",
      paragraphs: [
        "Meta launched India billing localization on 1 January 2026 for Solution Providers and directly integrated businesses whose Sold-To country in Billing Hub is India. Meta made its Currency Migration API available on 1 June 2026. Those dates describe launch and API availability; the separate 31 December 2026 deadline is the last day for eligible customers to migrate all Messaging Accounts in the portfolio. The non-INR delivery cutoff starts 1 January 2027.",
        "Begin with the business portfolio and Billing Hub Sold-To country, then list its Messaging Accounts and current billing currencies. A phone number's country code, an Indian audience or an INR price table alone does not establish this rule's eligibility. Ask the account owner or Solution Provider to confirm an ambiguous portfolio rather than scheduling a migration from a general article.",
      ],
      table: {
        caption: "Meta's four dates have different meanings",
        headers: ["Date", "Meaning", "What to verify"],
        rows: [
          ["1 January 2026", "India billing localization launched", "Sold-To country and customer type"],
          ["1 June 2026", "Currency Migration API available", "Account and payment-method eligibility"],
          ["31 December 2026", "Migration deadline", "Every eligible portfolio Messaging Account is INR"],
          ["1 January 2027", "Non-INR delivery cutoff begins", "Successful delivery from the funded INR account"],
        ],
      },
      links: [metaPricing, { label: "How WhatsApp and Messaging Accounts differ", href: "/blog/whatsapp-account-model-messaging-accounts-october-2026" }],
    },
    {
      id: "what-migration-copies",
      heading: "Know what the currency migration does and does not copy",
      paragraphs: [
        "Meta's migration API clones the source Messaging Account into the target currency. It copies templates and template-linked Flows, but not standalone Flows or insights. Template IDs change in the cloned account. The phone numbers stay with the WhatsApp Account; this is a billing and Messaging Account transition, not a number-porting instruction.",
        "Meta excludes Coexistence and Authorized Agents Messaging Accounts from this API path. Their owners should use the documented support or provider route instead of trying the API. For an eligible account, verify administrator access, required token permissions and the funding method before initiating a change. A line-of-credit migration needs its credit line ID; a card-funded clone needs a payment method attached and verified before completion.",
      ],
      table: {
        caption: "Asset review before approving the cloned account",
        headers: ["Item", "Meta-documented behavior", "Owner check"],
        rows: [
          ["Phone number", "Remains on the WhatsApp Account", "Confirm the same number and integration mapping"],
          ["Templates", "Copied; template IDs change", "Compare names, categories and new identifiers"],
          ["Flows", "Template-linked copied; standalone not copied", "Inventory every standalone Flow separately"],
          ["Insights", "Not copied", "Keep access to old account reporting"],
          ["Funding", "New account must have usable payment method", "Verify line of credit or card before cutover"],
        ],
      },
      links: [metaMigration, metaAccount],
    },
    {
      id: "migration-checklist",
      heading: "Plan the clone and cutover with a named owner",
      image: {
        src: "/images/blog/whatsapp-inr-billing-migration-december-2026/migration-checks-editorial-2026-12-watermarked.webp",
        width: 1440,
        height: 810,
        alt: "Illustrated path from an old payment card through verified templates and Flow to an INR billing card while the phone stays in place",
        caption: "Illustration: inspect copied assets and funding before completing the billing switch.",
      },
      paragraphs: [
        "The API begins by setting a payment-method migration intent on the source Messaging Account with INR as target currency. Meta returns a migration ID. Poll that migration until it is READY_TO_COMPLETE, then review the cloned account before the documented resume-migration operation. Completion switches billing and the old Messaging Account can no longer send. Treat that final operation as a production cutover with an approved owner and a planned window.",
        "Inventory applications, users, permissions, template references, linked and standalone Flows, reporting jobs and every sender that uses the old account ID. If one token can access multiple Messaging Accounts for a number, Meta documents the messaging_account_id field for send selection. Check your actual integration contract before changing an ID or assuming a default account. Keep a record of the old and new IDs, source and target currency, funding, approver and observed message status.",
      ],
      steps: [
        "Confirm the Sold-To country, portfolio, all affected Messaging Accounts and the correct migration path with the account owner or provider.",
        "Record source IDs, payment setup, templates, Flows, app installation, permissions and reports; select a cutover window and a limited consented test.",
        "Start the documented migration intent, wait for READY_TO_COMPLETE, and compare the clone's templates, linked Flows and access. Recreate or separately handle standalone Flows.",
        "Attach and verify the INR funding method, update account-ID mappings where required, then have the authorized owner complete the cutover.",
        "Send a limited test and check accepted response, later delivery status, current billing and reporting under the new account before wider traffic.",
      ],
      links: [metaMigration, metaAccount, { label: "Cloud API setup and delivery basics", href: "/blog/whatsapp-cloud-api-complete-guide-2026" }],
    },
    {
      id: "after-cutover",
      heading: "Reconcile delivery, billing and historical reports",
      paragraphs: [
        "A successful migration response is not evidence of delivered customer messages. Inspect a consented test end to end: the send request, subsequent status events, receiving number and charge in the INR account. Check each scheduled sender and template reference. Meta says historical analytics remain with the old Messaging Account ID while new activity belongs to the new one, so preserve both IDs in reports and avoid interpreting the new account's empty history as lost traffic.",
        "Review the actual INR price and commercial terms separately. Currency migration does not, by itself, prove a specific message rate, tax treatment or Whats91 product configuration. Use the pricing guide and your provider or Meta billing view for account-specific charges.",
      ],
      links: [metaMigration, { label: "India WhatsApp pricing guide", href: "/blog/meta-whatsapp-pricing-october-2026-india" }, { label: "Whats91 pricing information", href: "/pricing" }],
    },
    {
      id: "sources-and-limits",
      heading: "Sources and limits of this guide",
      paragraphs: [
        "This guide was checked on 11 December 2026 against Meta's pricing and Currency Migration API documentation. Meta's pricing page states the eligibility rule and 2027 delivery consequence; its migration guide describes the clone, excluded assets, funding prerequisites and completion. A recent independent summary was checked for corroboration, but Meta's documentation controls the dates and steps here. These are published rules and availability dates, not evidence of a fresh December feature launch or a universal rollout to every account.",
        "No Whats91 or customer Billing Hub, Messaging Account, payment method, migration request, message or invoice was inspected. The account owner and provider must verify the exact eligible portfolio, account type, funding and production behavior. This article is guidance for that review, not a claim that Whats91 has migrated an account or offers a one-click currency switch.",
      ],
      links: [metaPricing, metaMigration, { label: "Independent December 2026 update summary", href: "https://convcart.ai/blog/whatsapp-business-updates-december-2026" }],
    },
  ],
  faqs: [
    { question: "Does every Indian WhatsApp number need this migration?", answer: "No. Meta's published rule applies to eligible Solution Providers and directly integrated businesses with India as the Sold-To country in Billing Hub. Check the portfolio and each Messaging Account's billing currency; a +91 phone number alone is insufficient." },
    { question: "What happens if an eligible non-INR account is still used on 1 January 2027?", answer: "Meta says it will no longer deliver messages from eligible customers' non-INR Messaging Accounts from that date. Confirm your exact account status with Meta or your provider before the deadline." },
    { question: "Will the migration move my phone number and all Flows?", answer: "No. The phone number stays with the WhatsApp Account. Meta says template-linked Flows are copied with templates, but standalone Flows and insights are not copied. Review the clone and retain the old account ID for historical reporting." },
    { question: "Can I finish the migration without a payment method on the new account?", answer: "No. Meta requires a usable funding method on the cloned Messaging Account before completion. The exact line-of-credit or card steps depend on your account setup." },
  ],
};
