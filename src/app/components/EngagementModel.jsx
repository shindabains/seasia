import React from 'react';
import * as Icons from './icons';
const engagementItems = [
    {
        heading: 'Dedicated ',
        heading2: ' Agile Squad',
        sections: [
            {
                badge: 'Ideal for',
                text: 'Evolving product roadmaps that demand continuous innovation and iterative releases.',
            },
            {
                badge: 'What you get',
                text: 'Cross-functional Seasia team embedded in your workflows, sprint planning driven by shared OKRs, and transparent velocity metrics.',
            },
        ],
    },
    {
        heading: 'Fixed-Scope ',
        heading2: 'Project',
        sections: [
            {
                badge: 'Ideal for',
                text: 'Clearly defined deliverables, timelines, and budgets where outcomes are locked in up front.',
            },
            {
                badge: 'What you get',
                text: 'Milestone-based plan, committed timelines, and outcome-based pricing.',
            },
        ],
    },
];

export default function EngagementModel() {
    return (
        <section className="bg-[#4284F4] bg-[url('/images/engagement1.webp')] bg-no-repeat  bg-cover bg-fixed overflow-hidden">
            <div className="container mx-auto  text-white 2xl:px-12 md:px-10 px-4">
                <div className="grid md:grid-cols-3 gap-20  items-center ">
                    <div className="flex flex-col ">
                        <h2 className="max-w-[244px] mt-4 sm:mt-0" data-aos="fade-top" data-aos-duration="800"  >Our Engagement Model</h2>
                        <p className="mt-4 max-w-[320px]" data-aos="fade-top" data-aos-duration="800" data-aos-delay="100">
                        Choose from flexible and fixed engagement models designed to match your project scope, timeline, and business objectives.
                        </p>
                    </div>
                    {engagementItems.map((item, idx) => (
                        <div key={idx} data-aos="fade-bottom" data-aos-delay={800} data-aos-duration="1000" className="text-center bg-[#000000]/30 backdrop-blur-md h-full py-10" >

                            <h4 className=" font-bold  text-white mb-2" data-aos="fade-down" data-aos-delay={800} data-aos-duration="1000">
                                {item.heading}
                            </h4>
                            <h4 className="text-xl font-bold text-white " data-aos="fade-down" data-aos-delay={800} data-aos-duration="1000">
                                {item.heading2}
                            </h4>
                            <div data-aos="fade-down" data-aos-delay={1700} data-aos-duration="1000">
                                <Icons.LongArrowWhite className="mx-auto my-6 text-gray-400" />
                            </div>

                            {item.sections.map((section, secIdx) => (
                                <div key={secIdx} className="mt-6  " data-aos="fade-down" data-aos-delay={1200} data-aos-duration="1000">

                                    {section.badge && (
                                        <div className="inline-block bg-blue-500 text-white px-4 py-2 font-semibold">
                                            {section.badge}
                                        </div>
                                    )}


                                    <p className="mt-3 text-center mx-auto max-w-[230px]">{section.text}</p>


                                    {secIdx < item.sections.length - 1 && (
                                        <Icons.LongArrowWhite className="mx-auto my-6 text-gray-400" />
                                    )}
                                </div>
                            ))}
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}
