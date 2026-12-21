"use client";
import * as HealthIcons from "../health-benefits-management-software/healthIcons"
export default function ComplianceSection() {
    const cards = [
        {
            title:
                "Architecture Designed To Support Compliance With Applicable Canadian Regulatory And Privacy Frameworks",
                icon:<HealthIcons.Card1 />
        },
        {
            title:
                "Secure Data Handling Practices With Enterprise-Grade Controls",
                icon:<HealthIcons.Card2 />
        },
        {
            title:
                "Role-Based Access Control, Audit Logging, And Data Traceability For Regulatory Reporting",
                icon:<HealthIcons.Card3 />
        },
        {
            title:
                "Cloud Security Best Practices Including Encryption Of Data",
                icon:<HealthIcons.Card4 />
        },
    ];

    return (
        <section className="2xl:mb-16 mb-8">
            <div className="container mx-auto bg-white/50 backdrop-blur-lg sm:py-16 2xl:px-16 px-8">
                {/* Heading */}
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
                    Compliance, Security & Government Readiness (Canada)
                </h2>

                {/* Subtitle */}
                <p className="text-[#242424] max-w-4xl mx-auto mb-12 text-center">
                    The software was designed to align with Canadian government and industry
                    regulatory requirements, ensuring enterprise and public-sector readiness.
                </p>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {cards.map((card, index) => (
                        <div
                            key={index}
                            className="bg-[#2253D7] text-white p-6 shadow-md min-h-[180px] flex flex-col items-start"
                        >
                            {/* Icon */}
                           <div className="text-3xl mb-3">{card.icon}</div>

                            {/* Text */}
                            <p className="text-sm leading-relaxed">{card.title}</p>
                        </div>
                    ))}
                </div>

                {/* Bottom text */}
                <p className="text-[#242424] max-w-4xl mx-auto mt-12 text-center">
                    This compliance-first approach enables Quikcard to confidently support enterprise
                    clients, regulated industries, and government-aligned organizations across Canada.
                </p>
            </div>
        </section>
    );
}
