import type { ERPGuide } from "./erp-guides";

const changelog = { label: "Meta: WhatsApp Business Platform changelog, 19 November 2026", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/changelog/" };
const calling = { label: "Meta: business-initiated calls, calling quality rating", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/calling/business-initiated-calls#calling-quality-rating" };
const numbers = { label: "Meta: get calling quality rating with Phone Numbers API", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/phone-numbers#get-calling-quality-rating" };
const webhook = { label: "Meta: account_update webhook reference", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/reference/account_update" };

export const callingQualityRatingGuide: ERPGuide = {
  slug: "whatsapp-calling-quality-rating-november-2026",
  title: "WhatsApp calling quality rating: read the signal and webhook",
  description: "Meta added a separate calling quality rating on 19 November 2026. Learn how to read GREEN, YELLOW and RED, query a number, and interpret webhook transitions.",
  intro: "Meta's 19 November 2026 changelog added a calling quality rating for business phone numbers that make business-initiated calls. It is a daily, directional signal based on several factors, including user blocks and reports. Teams can read the field through the Phone Numbers API and subscribe to account_update for changes. A rating is an early warning; it does not itself restrict calling.",
  cover: {
    src: "/images/blog/whatsapp-calling-quality-rating-november-2026/cover-editorial-2026-11-watermarked.webp",
    width: 1200, height: 630,
    alt: "Green illustrated business calling phone with three quality indicators and a notification bell",
    caption: "Illustration: a calling quality signal helps a team review a number before a restriction occurs.",
  },
  sections: [
    {
      id: "announcement-and-scope",
      heading: "Start with the 19 November announcement and the actual number",
      paragraphs: [
        "Meta added calling_quality_rating and the CALLING_QUALITY_UPDATE account_update event to its WhatsApp Business Platform changelog on 19 November 2026. The linked Phone Numbers API and webhook references document how to retrieve and observe the rating. The announcement does not establish a separate future effective date or prove that every phone number already has a rating.",
        "Meta says the field is omitted when a phone number has not made enough business-initiated calls to be rated. WhatsApp Manager can show Not available for an unrated number. Treat a missing field as unrated, not GREEN, and check the exact number before making an operational decision. The earlier quality-based calling eligibility rollout is a separate question about whether and how that number may initiate calls.",
      ],
      table: { caption: "Keep the evidence separate", headers: ["Evidence", "What it establishes", "What it does not establish"], rows: [
        ["19 Nov changelog", "Meta documented the rating and transition event", "A rating for every connected number"],
        ["Phone Numbers API", "Current returned rating for an eligible, rated number", "Reason for a particular score"],
        ["account_update event", "A transition between ratings", "A call restriction by itself"],
      ] },
      links: [changelog, calling, { label: "Quality-based calling eligibility guide", href: "/blog/whatsapp-quality-based-business-calling-november-2026" }],
    },
    {
      id: "read-the-rating",
      heading: "Interpret GREEN, YELLOW and RED as a separate call signal",
      paragraphs: [
        "Meta defines GREEN as high quality, YELLOW as medium quality with a possible early warning, and RED as low quality with a risk that the phone number may be paused. It evaluates calling quality daily using multiple signals, including WhatsApp user feedback such as blocks and reports. Meta does not publish a simple formula in the cited guide; avoid inventing one or claiming a specific call caused a transition.",
        "The calling_quality_rating field is separate from the phone number's messaging quality_rating. Do not use a healthy messaging score to dismiss a calling warning. Conversely, RED is not itself a pause: Meta explicitly says the rating alone does not restrict calling. Review actual calling restrictions and the account's current state before describing an outage to operators or customers.",
      ],
      table: { caption: "Rating and response", headers: ["Rating", "Meta's meaning", "Practical review"], rows: [
        ["GREEN", "High calling quality", "Keep observing the exact number"],
        ["YELLOW", "Medium quality; early warning possible", "Review user feedback and calling practices"],
        ["RED", "Low quality; risk of pause", "Escalate review and confirm actual restrictions separately"],
      ] },
      links: [calling, { label: "Meta: calling restrictions and user feedback", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/calling/call-settings#calling-restrictions-for-user-feedback" }],
    },
    {
      id: "api-and-webhook",
      heading: "Read the field, then capture transitions",
      image: { src: "/images/blog/whatsapp-calling-quality-rating-november-2026/quality-monitor-editorial-2026-11-watermarked.webp", width: 1440, height: 810, alt: "Green business phone connected to three quality cards and a webhook notification", caption: "Illustration: combine the current number rating with a recorded transition event." },
      paragraphs: [
        "For a Messaging account, Meta documents GET /<WABA_ID>/phone_numbers?fields=calling_quality_rating using an access token with whatsapp_business_management permission. The field can also appear in the default response. Keep the phone number ID with the result and allow for the field to be absent on an unrated number. The API response is a point-in-time view, not a complete change history.",
        "Subscribe to the Messaging account's account_update webhook field for CALLING_QUALITY_UPDATE. Meta's example identifies the business phone number and gives calling_quality_info.current_rating and previous_rating. The calling_quality_info object is omitted if the app lacks whatsapp_business_management for that account. Preserve the event timestamp and number, and reconcile a transition against a fresh API read before alerting an operator.",
      ],
      steps: [
        "Confirm the exact Messaging account, business phone number and app permission.",
        "Query calling_quality_rating; record an absent field as unrated.",
        "Subscribe to account_update and inspect CALLING_QUALITY_UPDATE transitions for the same number.",
        "Review any actual restriction and calling practice before deciding on an operator response.",
      ],
      links: [numbers, webhook, { label: "Cloud API setup and delivery guide", href: "/blog/whatsapp-cloud-api-complete-guide-2026" }],
    },
    {
      id: "whats91-scope",
      heading: "Keep Whats91 account support and rollout claims specific",
      paragraphs: [
        "This article describes Meta's Platform documentation. No Whats91 customer account, Calling API configuration, webhook subscription or live call was inspected for this article. The Meta changelog alone does not show that a Whats91 dashboard exposes the rating, that an alert has been enabled, or that a given customer number has enough call history to be rated.",
        "For a production monitoring request, confirm the account owner, number, app permissions, webhook destination, operator response and supported Whats91 service scope in writing. Use a limited, authorized test to compare the API value, a transition event when one occurs, and the actual account restriction state. Do not generate unwanted calls to force a rating.",
      ],
      links: [{ label: "Discuss a scoped calling setup", href: "/contact?source=calling-quality-rating-guide" }, { label: "Whats91 calling overview", href: "/whatsapp-business-calling" }],
    },
  ],
  faqs: [
    { question: "Is calling quality the same as messaging quality?", answer: "No. Meta documents calling_quality_rating separately from the phone number's messaging quality_rating." },
    { question: "Does RED automatically block business calls?", answer: "No. Meta says RED means low quality and risk of a pause, while the rating itself does not restrict calling. Check the number's actual restriction state." },
    { question: "Why is calling_quality_rating missing from my API response?", answer: "Meta omits it for phone numbers without enough business-initiated calls to be rated. Also confirm that the access token has whatsapp_business_management for the account." },
    { question: "Will Whats91 alert me on a rating change?", answer: "This article does not establish that Whats91 has enabled that feature for your account. Confirm your supported integration and webhook handling before relying on an alert." },
  ],
};
