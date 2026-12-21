import * as ZohoIcons from "../zoho-crm-automation-services/zohoIcons";

export default function ZohoCapabilities() {
  const data = [
    {
      title: "Zoho CRM Consulting & Solution Design",
      icon: ZohoIcons.Assessment,
      points: [
        "We don’t just configure Zoho CRM—we engineer a CRM system aligned with your revenue motion, operating model, and reporting needs.",
        "Process discovery workshops (sales, marketing, service, ops)",
        "CRM requirement mapping and gap analysis",
        "Automation feasibility analysis (quick wins + phase roadmap)",
        "CRM architecture planning (roles, territories, multi-branch, scalability)",
      ],
    },
    {
      title: "Zoho CRM Implementation & Custom Configuration",
      icon: ZohoIcons.AIStrategy,
      points: [
        "End-to-end CRM setup and environment hardening",
        "Custom modules, fields, layouts, and page rules",
        "Role hierarchy, profiles, permissions, and access controls",
        "Territory management and multi-location setup",
        "Multi-currency and global sales support (where applicable)",
      ],
    },
    {
      title: "Advanced Workflow Automation & Blueprints",
      icon: ZohoIcons.Architecture,
      points: [
        "Risk process consistency, faster cycle times, and fewer “missed” deals due to execution gaps.",
        "Lead routing logic (geo/industry/source/priority-based)",
        "Stage-gated processes using Blueprints (sales discipline at scale)",
        "Approvals (discounts, contracts, exceptions)",
        "SLA alerts, escalations, and ownership transitions",
      ],
    },
    {
      title: "Sales Automation & Revenue Acceleration",
      icon: ZohoIcons.Prioritization,
      points: [
        "Higher rep productivity & predictable pipeline visibility.",
        "Lead scoring (rules + behavior signals)",
        "Lead-to-deal conversion logic and qualification steps",
        "Forecasting structure (stages, probability, weighted pipeline)",
        "Auto-creation of next-best activities",
      ],
    },
    {
      title: "Omnichannel CRM & Communication Automation",
      icon: ZohoIcons.AIEthics,
      points: [
        "A CRM that reflects your customer interactions—without manual updating.",
        "Email automation and templates",
        "Telephony integrations (PhoneBridge + supported partners)",
        "WhatsApp and chat flows (where applicable)",
        "SalesIQ live chat and conversation scripts",
      ],
    },
    {
      title: "Custom Functions, Deluge & API Integrations",
      icon: ZohoIcons.MVP,
      points: [
        "Build a connected system—not a siloed database.",
        "Deluge scripting for custom business logic",
        "API integrations with 3rd party tools (two-way sync)",
        "ERP/billing/helpdesk/portal integrations",
        "Custom automation beyond standard Zoho workflows",
      ],
    },
    {
      title: "Zoho Ecosystem Integration For End-to-End Automation",
      icon: ZohoIcons.Workflow,
      points: [
        "Connect modules across sales, service, finance & operations.",
        "Zoho Desk (support automation + CRM sync)",
        "Zoho Books / Invoice (commercial ops alignment)",
        "Zoho Creator (custom apps/workflows beyond CRM)",
        "Zoho Analytics (advanced BI dashboards)",
      ],
    },
    {
      title: "Data Migration, CRM Cleanup & Optimization",
      icon: ZohoIcons.Blueprint,
      points: [
        "Reliable data. Better adoption. Cleaner reporting.",
        "Migration from Salesforce, HubSpot, Pipedrive, spreadsheets & legacy CRMs",
        "Data cleanup, deduplication & normalization",
        "Field mapping, validation & governance",
        "Automation audits & governance tuning",
      ],
    },
    {
      title: "Post-Implementation Support & CRM Governance",
      icon: ZohoIcons.Customization,
      points: [
        "A CRM that evolves with your business—without breaking processes.",
        "Ongoing support, enhancements & automation monitoring",
        "User training, onboarding & enablement materials",
        "Governance model (roles, permissions, QA, release discipline)",
      ],
    },
  ];

  return (
    <section className="py-16 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-semibold mb-12">
          Zoho CRM Capabilities Seasia Skillfully Delivers
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-gray-200 shadow-sm p-6 hover:shadow-md transition rounded-lg"
              >
                {/* ICON */}
                {Icon && (
                  <div className="w-12 h-12 mb-4">
                    <Icon className="w-full h-full text-primary" />
                  </div>
                )}

                {/* Title */}
                <h6 className="text-lg font-semibold text-gray-900 mb-4">
                  {item.title}
                </h6>

                {/* First Point */}
                <p className="text-gray-700 !text-base mb-3">
                  {item.points[0]}
                </p>

                {/* Remaining Points */}
                <ul className="text-gray-600 text-base space-y-2 pl-4 list-disc">
                  {item.points.slice(1).map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
