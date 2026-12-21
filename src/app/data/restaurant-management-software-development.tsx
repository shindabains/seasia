import * as SolarIcons from "../restaurant-management-software-development/solarIcons";

export const caseStudiesData = [
    {
        icon: SolarIcons.TevioIcon1,
        title: "Fragmented Vendor Operations",
        points: [
            "Restaurants, grocery sellers, food vendors, and catering providers were operating across different service models, each with its own requirements for orders, menus, inventory, reservations, promotions, and fulfillment. The platform needed to consolidate these processes without forcing every merchant into the same rigid workflow.",
        ],
    },
    {
        icon: SolarIcons.TevioIcon2,
        title: "High-Concurrency Order Management",
        points: [
            "Order activity needed to be reflected immediately across merchant interfaces. Polling-based approaches could introduce delays, stale order states, and unnecessary server load during peak operating periods.",
        ],
    },
    {
        icon: SolarIcons.TevioIcon3,
        title: "Complex Promotional Rules",
        points: [
            "Merchants required promotional tools capable of supporting off-peak campaigns, promo codes, advertising placements, and seasonal offers. These promotions also needed financial controls to prevent discounts from unintentionally eroding merchant margins.",
        ],
    },
    {
        icon: SolarIcons.TevioIcon4,
        title: "Multi-Party Payment & Settlement Complexity",
        points: [
            "Vendor earnings, platform commissions, taxes, driver payments, bank transfers, card payments, and Mobile Money introduced significant settlement complexity. Manual payout processes would not scale efficiently as merchant and transaction volumes increased.",
        ],
    },
    {
        icon: SolarIcons.TevioIcon5,
        title: "Granular Employee Permissions",
        points: [
            "Restaurant teams included employees with different responsibilities. Operational staff needed access to orders and menus, while sensitive financial, payout, and administrative settings had to remain restricted.",
        ],
    },
    {
        icon: SolarIcons.TevioIcon6,
        title: "Search Across Location-Based Inventory",
        points: [
            "Users needed fast product and restaurant discovery even when searches were incomplete, misspelled, or geographically constrained.",
        ],
    },
    {
        icon: SolarIcons.TevioIcon7,
        title: "Multi-Channel Customer & Driver Communication",
        points: [
            "The platform required reliable real-time and asynchronous communication for order updates, support interactions, notifications, and operational coordination.",
        ],
    },
];

export const chipsData = [
  {
    title: "Live Order Kanban",
    description: "Merchants can monitor and update active orders through a real-time Kanban interface with visual and audio notifications.",
  },
  {
    title: "Event-Driven Order Lifecycle",
    description: "Structured order states manage progression from placement through fulfillment, including unpaid-order cancellation and courier dispatch.",
  },
  {
    title: "Menu & Inventory Management",
    description: "A drag-and-drop catalog interface allows vendors to control items, variants, add-ons, prices, and stock availability.",
  },
  {
    title: "Catering Inquiry & Quotation",
    description: "Catering businesses can receive customer inquiries and generate quotes within the platform.",
  },
  {
    title: "Fast Fuzzy & Geospatial Search",
    description: "Typesense enables location-aware discovery along with resilient fuzzy search for restaurant and product data.",
  },
  {
    title: "Smart Promotions & Promo Codes",
    description: "Merchants can configure promotional campaigns and discount rules while backend validation helps protect margins.",
  },
  {
    title: "Advertising Placements",
    description: "The platform includes merchant advertising capabilities alongside promotional campaigns.",
  },
  {
    title: "Table Reservations & Dine-In",
    description: "Restaurant operators can manage customer reservations and dine-in activity with automated reminders.",
  },
  {
    title: "Revenue & Transaction Dashboards",
    description: "Merchants and administrators can review revenue performance, earnings breakdowns, transaction histories, and financial activity. Reports can also be exported in XLSX format.",
  },
  {
    title: "Automated Vendor & Driver Payouts",
    description: "Paystack-powered payout workflows automate supported bank and Mobile Money transfers using queue-based processing. ",
  },
  {
    title: "Employee & Permission Management ",
    description: "Granular RBAC allows merchants to assign operational roles without giving every employee access to sensitive account or financial settings. ",
  },
  {
    title: "Support & Administration  ",
    description: "The platform includes support tickets, live admin chat, support dispatch, and achievement badges. ",
  },
  {
    title: "Voice & Video Capabilities  ",
    description: "Agora SDK integration supports token generation for platform-based voice and video communication. ",
  },
];
