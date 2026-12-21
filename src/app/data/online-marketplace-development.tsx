
import * as SolarIcons from "../online-marketplace-development/solarIcons";

export const caseStudiesData = [
    {
        icon: SolarIcons.BidJonesIcon1,
        title: "Supporting Multiple Marketplace Models",
        points: [
            "Users needed to be able to buy, sell, trade, or give away products within the same ecosystem. Each model required different listing behaviors, transaction states, user actions, and fulfillment expectations.",
        ],
    },
    {
        icon: SolarIcons.BidJonesIcon2,
        title: "Reliable Auction & Bidding Workflows",
        points: [
            "The platform needed to support auction creation, bid placement, bid validation, acceptance, status updates, and post-bid workflows without creating inconsistent transaction states.",
        ],
    },
    {
        icon: SolarIcons.BidJonesIcon3,
        title: "Managing The 7-Day Re-Bidding Process",
        points: [
            "BidJones required a defined follow-up workflow that allowed bidding activity to continue within a seven-day window based on transaction status and seller decisions.",
        ],
    },
    {
        icon: SolarIcons.BidJonesIcon4,
        title: "Real-Time Buyer-Seller Communication",
        points: [
            "Marketplace users needed a direct way to discuss listings, offers, product availability, and transactions without relying on external communication channels.",
        ],
    },
    {
        icon: SolarIcons.BidJonesIcon5,
        title: "Location-Based Product Discovery",
        points: [
            "Users needed to search for products based on location and configurable search radius, with support for both kilometers and miles.",
        ],
    },
    {
        icon: SolarIcons.BidJonesIcon6,
        title: "Product Availability Alerts",
        points: [
            "The system also needed to notify users when relevant products became available within their preferred geographic radius.",
        ],
    },
    {
        icon: SolarIcons.BidJonesIcon7,
        title: "Marketplace-Wide Notifications",
        points: [
            "Events such as new bids, accepted offers, listing activity, product availability, and transaction updates required immediate user notification across the application.",
        ],
    },
    {
        icon: SolarIcons.BidJonesIcon8,
        title: "Content Moderation",
        points: [
            "Seller-uploaded images needed an additional layer of screening to identify potentially vulgar or inappropriate content before it could affect marketplace quality.",
        ],
    },
    {
        icon: SolarIcons.BidJonesIcon9,
        title: "Secure Payment Processing",
        points: [
            "Online transactions required a reliable payment workflow integrated directly into the marketplace experience.",
        ],
    },
];

export const chipsData = [
  {
    title: "Multi-Mode Product Transactions",
    description: "Users can buy, sell, trade, or give away products without switching between separate platforms or experiences.",
  },
  {
    title: "Product & Seller Management",
    description: "The platform supports structured product listings, categories, seller profiles, listing administration, and transaction-related marketplace states.",
  },
  {
    title: "Auction Creation & Bidding",
    description: "Sellers can run auctions while buyers can submit validated bids and track their status through defined auction workflows.",
  },
  {
    title: "Seven-Day Re-Bidding Workflow",
    description: "Bid follow-up and re-bidding rules provide a structured mechanism for continuing marketplace negotiations after initial bidding activity.",
  },
  {
    title: "Advanced Product Discovery",
    description: "Users can search using keywords, categories, geographic location, worldwide availability, and distance-based filters.",
  },
  {
    title: "Kilometer & Mile-Based Radius Selection",
    description: "Location search can adapt to regional preferences by supporting both kilometers and miles.",
  },
  {
    title: "Product Availability Notifications",
    description: "Users can receive alerts when products matching their interests become available within a selected radius.",
  },
  {
    title: "Real-Time Buyer-Seller Messaging",
    description: "Firebase-powered communication enables buyers and sellers to interact directly around listings and transactions.",
  },
  {
    title: "App-Wide Push Notifications",
    description: "Firebase Cloud Messaging keeps users informed about bids, acceptances, availability changes, and other marketplace events.",
  },
  {
    title: "AI-Powered Content Moderation",
    description: "AI-assisted screening helps detect potentially inappropriate seller images as part of the listing ecosystem.",
  },
  {
    title: "Integrated PayPal Payments",
    description: "Users can complete supported online transactions through a secure PayPal payment workflow.",
  },
  {
    title: "Web, Android & iOS Availability",
    description: "BidJones provides a consistent marketplace experience across desktop and mobile environments while relying on shared backend services.",
  },
];
