
import * as SolarIcons from "../event-ticketing-platform-development/solarIcons";

export const caseStudiesData = [
    {
        icon: SolarIcons.VeniIcon1,
        title: "Fragmented Event Operations",
        points: [
            <>Organizers traditionally relied on separate systems for event publishing, ticketing, promotions, payments, customer communication, and reporting. The client wanted these capabilities unified within one event management platform.</>,
        ],
    },
    {
        icon: SolarIcons.VeniIcon2,
        title: "Complex Ticketing Requirements",
        points: ["Different events required different ticket categories, pricing structures, promotional rules, cancellation policies, sponsorship models, and refund conditions."],
    },
    {
        icon: SolarIcons.VeniIcon3,
        title: "Multi-Market Payment Processing",
        points: ["Organizers operating in Ghana and the US required different settlement models. Ghana-based transactions needed Paystack and local currency support, while US organizers required Stripe-based USD settlements."],
    },
    {
        icon: SolarIcons.VeniIcon4,
        title: "Regulatory Settlement Requirements",
        points: ["The payment architecture had to accommodate regulatory requirements governing how organizer funds were collected and settled in Ghana without introducing additional complexity into the customer checkout experience."],
    },
    {
        icon: SolarIcons.VeniIcon5,
        title: "Mobile Money Support",
        points: ["Mobile Money needed to operate as a first-class payment method alongside card transactions, including OTP-based authorization and reliable transaction verification."],
    },
    {
        icon: SolarIcons.VeniIcon6,
        title: "Reliable Recurring Billing",
        points: ["Sponsored event listings and advertisement subscriptions required automated billing, activation, renewal, lifecycle management, and expiry processes without duplicate subscription creation."],
    },
    {
        icon: SolarIcons.VeniIcon7,
        title: "Secure And Consistent Refund Processing",
        points: ["Refunds could originate from organizer cancellations, customer requests, or access-pass cancellations. The platform required one consistent refund workflow regardless of whether Stripe or Paystack had processed the original transaction."],
    },
];

export const chipsData = [
  {
    title: "Multi-Vendor Event Management",
    description: "Organizers can independently create events, configure ticket options, define refund policies, manage payouts, promote listings, and monitor event performance.",
  },
  {
    title: "Flexible Ticket Configuration",
    description: "The system supports customizable ticket types, pricing structures, event categories, and attendee-specific configurations.",
  },
  {
    title: "Integrated Global Payments",
    description: "The event ticketing platform with payment integration supports Stripe for USD transactions and Paystack for Ghanaian Cedi transactions, including Mobile Money.",
  },
  {
    title: "Automated Settlement Workflows",
    description: "Regional payment logic routes organizer earnings through the appropriate payment and settlement infrastructure without exposing the underlying complexity to customers.",
  },
  {
    title: "Unified Refund Management",
    description: "One policy-driven workflow handles multiple refund scenarios across both Stripe and Paystack.",
  },
  {
    title: "Event Promotions & Sponsorships",
    description: "Organizers can purchase sponsored placements and advertisement subscriptions supported by automated recurring billing.",
  },
  {
    title: "Digital Ticket Generation",
    description: "Customers receive digitally generated event tickets with barcodes and downloadable PDF formats.",
  },
  {
    title: "Real-Time Notifications",
    description: "Attendees and organizers receive updates through email, SMS, push notifications, and real-time application alerts.",
  },
  {
    title: "Customer Support",
    description: "A built-in support ticketing capability with live chat helps centralize customer assistance within the platform.",
  },
  {
    title: "Analytics & Reporting",
    description: "Event organizers gain visibility into performance through dashboards and downloadable Excel and PDF reports.",
  },
  {
    title: "AI-Powered Data Insights",
    description: "A dedicated AI/ML layer provides the architecture required to generate data-driven insights as platform capabilities continue to expand.",
  },
];
