import type { ERPGuide } from "./erp-guides";

const changelog = {
  label: "Meta: WhatsApp Business Platform changelog, 6 November 2026",
  href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/changelog/",
};
const callingGuide = {
  label: "Meta: business-initiated calls and Calling API flow",
  href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/calling/business-initiated-calls/",
};

export const qualityBasedCallingGuide: ERPGuide = {
  slug: "whatsapp-quality-based-business-calling-november-2026",
  title: "WhatsApp quality-based business calls: eligibility and user control",
  description: "Meta documented quality-based business-initiated calling on 6 November 2026. Check enrollment, user controls and account limits before changing a Calling API flow.",
  intro: "Meta's 6 November 2026 changelog describes a quality-based model for eligible business phone numbers in specific countries. It can allow a business-initiated call without an earlier call-permission request, subject to the user's permanent-permission choices and tier-based calling limits. The entry does not say every number or country has access.",
  cover: {
    src: "/images/blog/whatsapp-quality-based-business-calling-november-2026/cover-editorial-2026-11-watermarked.webp",
    width: 1200,
    height: 630,
    alt: "Green business call phone beside a customer control card and three illustrated calling tiers",
    caption: "Illustration: check enrollment, customer calling controls and the applicable limit before placing a call.",
  },
  sections: [
    {
      id: "announcement-and-rollout",
      heading: "Separate the changelog date from account availability",
      paragraphs: [
        "On 6 November 2026, Meta added quality-based business-initiated calling to its WhatsApp Business Platform changelog. It says eligible business phone numbers in specific countries are automatically enrolled when Calling API is enabled, and existing eligible numbers with Calling API already enabled are automatically migrated. This is a documented rollout condition, not a universal launch date or a promise about an individual Whats91 customer number.",
        "The business-initiated calls guide displayed an update date of 2 November when checked on 9 November. It still describes obtaining call permission before initiating a call. Read that earlier general flow together with the later, narrower changelog entry: first establish whether the specific phone number is enrolled in the quality-based model. Do not remove an existing permission step solely because a new changelog entry exists.",
      ],
      table: {
        caption: "What the two Meta documents establish",
        headers: ["Evidence", "Date shown", "Scope to use"],
        rows: [
          ["Business-initiated calls guide", "Updated 2 Nov 2026", "General Calling API flow and permission prerequisite"],
          ["Quality-based calling changelog", "6 Nov 2026", "Automatic enrollment or migration for eligible numbers in specific countries"],
          ["Your business phone number", "Check in your account", "Actual model, country access, user state and current limit"],
        ],
      },
      links: [changelog, callingGuide, { label: "Cloud API operating guide", href: "/blog/whatsapp-cloud-api-complete-guide-2026" }],
    },
    {
      id: "user-control",
      heading: "Keep the WhatsApp user's calling choice central",
      paragraphs: [
        "For an enrolled number, Meta says the quality-based model allows business-initiated calls without prior approval unless the WhatsApp user has declined permanent call permission or revoked previously granted permission. The user remains in control. 'No earlier request' does not mean 'call everyone': a declined or revoked state must stop the call attempt, and the business should respect the customer's communication preference and applicable policy.",
        "The documented Calling API flow still requires enabling calling on the business phone number and subscribing to the calls webhook field. A successful API request starts signaling; it is not evidence that the user answered. Use the call-status and termination events to distinguish ringing, acceptance, rejection and the final outcome. The November changelog does not establish that a Whats91 inbox or every connected channel has changed its calling behavior.",
      ],
      table: {
        caption: "Decisions before a business-initiated call",
        headers: ["Check", "Evidence to inspect", "Safe decision"],
        rows: [
          ["Enrollment", "Actual business phone number and country", "Use the quality-based path only when eligibility is confirmed"],
          ["User control", "Current declined or revoked permanent-permission state", "Do not call when the user's choice disallows it"],
          ["Call result", "Calls API response and later calls webhooks", "Record ringing, accepted, rejected and terminated separately"],
        ],
      },
      links: [changelog, callingGuide, { label: "Whats91 calling overview", href: "/whatsapp-business-calling" }],
    },
    {
      id: "limits-and-pilot",
      heading: "Confirm the tier limit before a bounded pilot",
      image: {
        src: "/images/blog/whatsapp-quality-based-business-calling-november-2026/calling-checks-editorial-2026-11-watermarked.webp",
        width: 1440,
        height: 810,
        alt: "Green illustrated phone, user permission card and ascending call limit blocks connected in sequence",
        caption: "Illustration: validate number access, user control and observed calling capacity in order.",
      },
      paragraphs: [
        "Meta says quality-based calling has tier-based calling limits, but the 6 November changelog entry does not give a universal number of calls for every account. Do not copy a messaging limit, a test number's allowance or another country's rollout into a production calling plan. Ask the account owner to confirm the actual tier and any quality restriction for the intended business phone number.",
        "Pilot with a permitted test recipient and an agreed stop condition. Capture the number's Calling API setting, enrollment evidence, user permission state, API response, call-status events, termination event and any limit error. A ringing event, an answered call and a completed termination record are different evidence. Reconcile those records before increasing volume or changing an operator workflow.",
      ],
      steps: [
        "Confirm Calling API is enabled and the intended business phone number is in the eligible country and model.",
        "Check the recipient's current call-permission choice and the account's applicable calling tier.",
        "Run one authorized test, record signaling and calls webhooks, then review rejection or limit errors.",
        "Agree operator handling and recovery before any wider calling pilot.",
      ],
      links: [changelog, callingGuide, { label: "WhatsApp account-model guide", href: "/blog/whatsapp-account-model-messaging-accounts-october-2026" }],
    },
    {
      id: "whats91-scope",
      heading: "Verify the Whats91 service scope separately",
      paragraphs: [
        "This article explains Meta's documented platform change. No Whats91 customer account, phone number, Calling API configuration, user permission record or live call was inspected for it. The changelog alone does not establish that Whats91 has enabled quality-based calling for a customer, what a plan includes, or when a particular country and number will be enrolled.",
        "If calling is part of an implementation discussion, bring the number and account ownership, intended country, operator workflow, recipient-permission handling, expected call volume and exception path. Confirm the supported feature and commercial scope in writing, then test the exact account before relying on the new model.",
      ],
      links: [{ label: "Discuss a scoped calling setup", href: "/contact?source=quality-based-calling-guide" }, { label: "Cloud API setup and delivery guide", href: "/blog/whatsapp-cloud-api-complete-guide-2026" }],
    },
  ],
  faqs: [
    { question: "Can every business now call a WhatsApp user without asking first?", answer: "No. Meta's 6 November entry limits automatic enrollment or migration to eligible business phone numbers in specific countries. The user's declined or revoked permanent-permission choice also matters." },
    { question: "Does the new model remove the user's control over calls?", answer: "No. Meta explicitly excludes calls when the user has declined permanent call permission or revoked a previously granted permission." },
    { question: "What is the quality-based calling limit?", answer: "Meta says tier-based limits apply, but the changelog entry does not provide one universal number. Check the intended phone number's current tier and errors in its own account." },
    { question: "Is my Whats91 number already enrolled?", answer: "This article does not inspect a customer account or number. Confirm Calling API status, country eligibility and enrollment for the exact number before changing a calling workflow." },
  ],
};
