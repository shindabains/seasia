"use client";

import React from "react";
import Link from "next/link";
import * as Icons from "./icons";

const SustainabilityImpact = () => {
    return (
        <section className="py-20">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* LEFT CONTENT */}
                    <div>
                        {/* Icon */}
                        <div className="mb-4">
                            <Icons.LeafHandIcon className="w-8 h-8" />
                        </div>

                        {/* Heading */}
                        <h2 className="text-[40px] leading-tight font-bold mb-6">
                            Impact Of Our <br /> Sustainability Initiative
                        </h2>

                        {/* Description */}
                        <p className=" max-w-xl mb-8">
                            At Seasia Infotech, we don’t just talk about sustainability,
                            we build it into every solution we create. Join us on this
                            path to a greener planet and a more resilient, future-proof
                            business.
                        </p>

                        {/* CTA */}
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>

                            Schedule Sustainability Now
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>

                    {/* RIGHT STATS GRID */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <StatCard
                            value="10–25%"
                            text="Reduction in Fuel Usage"
                        />
                        <StatCard
                            value="15–30%"
                            text="Lower Operating Costs from Energy Efficiencies"
                        />
                        <StatCard
                            value="Up To 40%"
                            text="Reduction in Emissions"
                        />
                        <StatCard
                            value="20–50%"
                            text="Boost in Productivity"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
};

const StatCard = ({ value, text }) => {
    return (
        <div className="bg-[#4A86F7] text-white p-8 min-h-[170px] flex flex-col justify-center shadow-[0_20px_40px_rgba(0,0,0,0.2)]">
            <h4 className="text-xl font-bold mb-3">{value}</h4>
            <p className="text-[16px] leading-snug opacity-90">
                {text}
            </p>
        </div>
    );
};

export default SustainabilityImpact;
