import * as SolarIcons from "../real-estate-auction-platform-development/solarIcons";

export const caseStudiesData = [
    {
        icon: SolarIcons.GalettiIcon1,
        title: "Real-Time Bid Synchronization ",
        points: [
            "High bidding volumes created the potential for latency, race conditions, and inconsistent auction states across connected bidders. The platform needed to reliably determine bid order and immediately propagate changes across all active participants. ",
        ],
    },
    {
        icon: SolarIcons.GalettiIcon2,
        title: "Preventing Last-Second Bid Sniping",
        points: [
            "Fixed auction closing times could allow bidders to submit bids immediately before expiry, leaving other legitimate participants without enough time to respond.",
        ],
    },
    {
        icon: SolarIcons.GalettiIcon3,
        title: "Synchronizing Online and Physical Auctions ",
        points: [
            "The platform needed to bring together online bidders, physical auctioneers, floor bidders, vendor bids, live video and audio, and digital auction controls. All of these interactions had to remain synchronized around the same lot and auction state. ",
        ],
    },
    {
        icon: SolarIcons.GalettiIcon4,
        title: "Managing Automated Bidding ",
        points: [
            "Buyers required the ability to specify maximum bid limits while allowing the system to automatically compete on their behalf without exceeding those limits. ",
        ],
    },
    {
        icon: SolarIcons.GalettiIcon5,
        title: "Payment & Deposit Workflows",
        points: [
            "The platform required regional payment processing, deposit verification, invoice creation, receipt generation, and customer communication around financial transactions. ",
        ],
    },
    {
        icon: SolarIcons.GalettiIcon6,
        title: "Automated Auction Lifecycle Management ",
        points: [
            "Lots needed to transition reliably between scheduled, active, extended, sold, passed, and completed states without depending entirely on manual intervention. ",
        ],
    },
    {
        icon: SolarIcons.GalettiIcon7,
        title: "Enterprise Multi-Tenant Operations ",
        points: [
            "The system also needed to manage multiple clients, bidders, auction assets, verification states, paddles, media files, and transaction records while maintaining clear separation between tenants. ",
        ],
    },
];

export const chipsData = [
  {
    title: "Real-Time Live Bidding ",
    description: "Bid activity is synchronized across connected participants, helping maintain a consistent auction state throughout competitive bidding. ",
  },
  {
    title: "Proxy Auto-Bidding ",
    description: "Registered bidders can define maximum bid limits and allow the platform to respond automatically to competing bids. ",
  },
  {
    title: "Soft-Closing Protection ",
    description: "Last-minute qualifying bids can trigger automatic time extensions, reducing bid sniping and allowing active participants an opportunity to respond. ",
  },
  {
    title: "Hybrid Auction Support ",
    description: "Live video, online bids, physical floor bids, and auctioneer activity can operate together within the same auction workflow. ",
  },
  {
    title: "Bidder Verification & Paddle Management ",
    description: "Verification and paddle assignment provide controlled participation for registered and approved bidders. ",
  },
  {
    title: "Automated Lot Lifecycle ",
    description: "Scheduled workflows manage lot progression and auction-state transitions, reducing dependency on manual operational intervention. ",
  },
  {
    title: "Payment & Deposit Integration ",
    description: "Peach Payments and Ozow support regional payment workflows associated with auction participation and transactions. ",
  },
  {
    title: "Automated Documentation ",
    description: "The system generates PDF invoices and distributes invoices and receipts digitally through automated communication workflows. ",
  },
  {
    title: "Multi-Tenant Client & Asset Management  ",
    description: "Administrators can manage multiple commercial real estate clients, assets, bidders, and auction operations through a centralized platform. ",
  },
  {
    title: "Intelligent Media Handling  ",
    description: "HEIC files uploaded from iOS devices are automatically converted to web-compatible image formats, simplifying property and asset media management. ",
  },
  {
    title: "Multi-Environment Deployment",
    description: "The application was configured across Local, Development, UAT, Production, Fred, and Kagiso environments to support enterprise development, testing, release, and deployment workflows. ",
  },
  
];
