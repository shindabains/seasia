"use client";
import Image from "next/image";
import Link from "next/link";

export default function IndustriesPage() {
    return (
        <section>
            <div className="relative bg-[url('/images/herosection.webp')] bg-cover bg-center px-2 2xl:px-0 2xl:h-[calc(100vh-300px)] xl:h-[calc(100vh-250px)] md:h-[calc(100vh-200px)]">
                <div
                    className=" container mx-auto"
                >

                    {/* Content */}
                    <div className="z-1 relative flex flex-col items-center justify-center text-center px-4 2xl:pt-30 pt-20 lg:pb-0 pb-8">
                        <h1 className="text-3xl md:text-5xl font-bold text-black mb-4">
                            Our Industries
                        </h1>

                        <h6 className="text-black text-xl">Revolutionizing every Industry with Tech Ingenuity</h6>
                    </div>
                </div>
            </div>


            {/* CONTENT */}
            <div className="relative container mx-auto px-5 lg:px-3 lg:mb-32 mb-8 lg:pt-0 pt-8">
                <div className="2xl:-mt-48 xl:-mt-36 lg:-mt-10 mt-10">
                    {/* INDUSTRIES GRID SECTION */}
                    <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">

                        {/* Manufacturing */}
                        <Link href="/manufacturing-software-development" className="block group bg-white shadow hover:shadow-lg transition">
                            <Image
                                src="/images/industries/manufacturing.webp"
                                width={500}
                                height={300}
                                className="object-cover w-full h-70"
                                alt="Manufacturing"
                            />
                            <div className="p-4">
                                <h5 className="mt-4 font-semibold text-lg flex items-center justify-between">
                                    Manufacturing <span>→</span>
                                </h5>
                                <p className="text-sm text-gray-600 mt-1">
                                    We build Industry 4.0 solutions—automation, IoT systems, and predictive analytics—to improve efficiency.
                                </p>
                            </div>
                        </Link>

                        {/* Telecom */}
                        <Link href="/telecom-software-development" className="block group bg-white shadow hover:shadow-lg transition">
                            <Image
                                src="/images/industries/telecom.webp"
                                width={500}
                                height={300}
                                className="object-cover w-full h-70"
                                alt="Telecom"
                            />
                            <div className="p-4">
                                <h5 className="mt-4 font-semibold text-lg flex items-center justify-between">
                                    Telecom <span>→</span>
                                </h5>
                                <p className="text-sm text-gray-600 mt-1">
                                    We create telecom platforms for network automation, customer experience, and scalable connectivity.
                                </p>
                            </div>
                        </Link>

                        {/* EdTech */}
                        <Link href="/education-software-development" className="block group bg-white shadow hover:shadow-lg transition">
                            <Image
                                src="/images/industries/edtech.webp"
                                width={500}
                                height={300}
                                className="object-cover w-full h-70"
                                alt="EdTech"
                            />
                            <div className="p-4">
                                <h5 className="mt-4 font-semibold text-lg flex items-center justify-between">
                                    EdTech <span>→</span>
                                </h5>
                                <p className="text-sm text-gray-600 mt-1">
                                    We develop learning platforms, virtual classrooms, and assessment tools for modern education.
                                </p>
                            </div>
                        </Link>

                        {/* BFSI */}
                        <Link href="/bfsi" className="block group bg-white shadow hover:shadow-lg transition">
                            <Image
                                src="/images/industries/bfsi.webp"
                                width={500}
                                height={300}
                                className="object-cover w-full h-70"
                                alt="BFSI"
                            />
                            <div className="p-4">
                                <h5 className="mt-4 font-semibold text-lg flex items-center justify-between">
                                    BFSI <span>→</span>
                                </h5>
                                <p className="text-sm text-gray-600 mt-1">
                                    We build secure banking, payment, lending, and compliance-ready fintech solutions.
                                </p>
                            </div>
                        </Link>

                        {/* Healthcare */}
                        <Link href="/healthcare-software-development" className="block group bg-white shadow hover:shadow-lg transition">
                            <Image
                                src="/images/industries/healthcare.webp"
                                width={500}
                                height={300}
                                className="object-cover w-full h-70"
                                alt="Healthcare"
                            />
                            <div className="p-4">
                                <h5 className="mt-4 font-semibold text-lg flex items-center justify-between">
                                    Healthcare <span>→</span>
                                </h5>
                                <p className="text-sm text-gray-600 mt-1">
                                    We design telemedicine apps, EHR systems, and AI health tools for better clinical efficiency.
                                </p>
                            </div>
                        </Link>

                        {/* Retail & Consumer Goods */}
                        <Link href="/ecommerce-software-development" className="block group bg-white shadow hover:shadow-lg transition">
                            <Image
                                src="/images/industries/health&ecommerce.webp"
                                width={500}
                                height={300}
                                className="object-cover w-full h-70"
                                alt="Retail & Consumer Goods"
                            />
                            <div className="p-4">
                                <h5 className="mt-4 font-semibold text-lg flex items-center justify-between">
                                    Retail & Consumer Goods <span>→</span>
                                </h5>
                                <p className="text-sm text-gray-600 mt-1">
                                    We build e-commerce systems, personalized retail experiences, and inventory platforms.
                                </p>
                            </div>
                        </Link>

                        {/* Government & Public Sector */}
                        <Link href="/government-public-sector" className="block group bg-white shadow hover:shadow-lg transition">
                            <Image
                                src="/images/industries/publicSector.webp"
                                width={500}
                                height={300}
                                className="object-cover w-full h-70"
                                alt="Government & Public Sector"
                            />
                            <div className="p-4">
                                <h5 className="mt-4 font-semibold text-lg flex items-center justify-between">
                                    Government & Public Sector <span>→</span>
                                </h5>
                                <p className="text-sm text-gray-600 mt-1">
                                    We deliver secure e-governance systems, portals, and automation solutions.
                                </p>
                            </div>
                        </Link>

                        {/* Real Estate */}
                        <Link href="/real-estate-software-solutions" className="block group bg-white shadow hover:shadow-lg transition">
                            <Image
                                src="/images/industries/realEstate.webp"
                                width={500}
                                height={300}
                                className="object-cover w-full h-70"
                                alt="Real Estate"
                            />
                            <div className="p-4">
                                <h5 className="mt-4 font-semibold text-lg flex items-center justify-between">
                                    Real Estate <span>→</span>
                                </h5>
                                <p className="text-sm text-gray-600 mt-1">
                                    We build PropTech solutions—property portals, virtual tours, and CRM tools.
                                </p>
                            </div>
                        </Link>

                        {/* Communication & Media */}
                        <Link href="/communication-media-technology" className="block group bg-white shadow hover:shadow-lg transition">
                            <Image
                                src="/images/industries/communication.webp"
                                width={500}
                                height={300}
                                className="object-cover w-full h-70"
                                alt="Communication & Media"
                            />
                            <div className="p-4">
                                <h5 className="mt-4 font-semibold text-lg flex items-center justify-between">
                                    Communication & Media <span>→</span>
                                </h5>
                                <p className="text-sm text-gray-600 mt-1">
                                    We build OTT, streaming, and digital publishing platforms.
                                </p>
                            </div>
                        </Link>

                        {/* Travel & Hospitality */}
                        <Link href="/travel-hospitality-software-development" className="block group bg-white shadow hover:shadow-lg transition">
                            <Image
                                src="/images/industries/travel&hospitality.webp"
                                width={500}
                                height={300}
                                className="object-cover w-full h-70"
                                alt="Travel & Hospitality"
                            />
                            <div className="p-4">
                                <h5 className="mt-4 font-semibold text-lg flex items-center justify-between">
                                    Travel & Hospitality <span>→</span>
                                </h5>
                                <p className="text-sm text-gray-600 mt-1">
                                    We build booking engines, travel portals, and guest-experience apps.
                                </p>
                            </div>
                        </Link>

                        {/* Logistics */}
                        <Link href="/logistics" className="block group bg-white shadow hover:shadow-lg transition">
                            <Image
                                src="/images/industries/logistics.webp"
                                width={500}
                                height={300}
                                className="object-cover w-full h-70"
                                alt="Logistics"
                            />
                            <div className="p-4">
                                <h5 className="mt-4 font-semibold text-lg flex items-center justify-between">
                                    Logistics <span>→</span>
                                </h5>
                                <p className="text-sm text-gray-600 mt-1">
                                    We develop fleet, warehouse, and shipment-tracking systems.
                                </p>
                            </div>
                        </Link>

                        {/* EV */}
                        <Link href="/electric-vehicle-software-development" className="block group bg-white shadow hover:shadow-lg transition">
                            <Image
                                src="/images/industries/ev.webp"
                                width={500}
                                height={300}
                                className="object-cover w-full h-70"
                                alt="EV"
                            />
                            <div className="p-4">
                                <h5 className="mt-4 font-semibold text-lg flex items-center justify-between">
                                    EV <span>→</span>
                                </h5>
                                <p className="text-sm text-gray-600 mt-1">
                                    We create EV charging, telematics, and energy management platforms.
                                </p>
                            </div>
                        </Link>

                        {/* Fintech */}
                        <Link href="/fintech-software-development" className="block group bg-white shadow hover:shadow-lg transition">
                            <Image
                                src="/images/industries/fintech.webp"
                                width={500}
                                height={300}
                                className="object-cover w-full h-70"
                                alt="Fintech"
                            />
                            <div className="p-4">
                                <h5 className="mt-4 font-semibold text-lg flex items-center justify-between">
                                    Fintech <span>→</span>
                                </h5>
                                <p className="text-sm text-gray-600 mt-1">
                                    We build payments, wallets, lending, and reg-tech platforms.
                                </p>
                            </div>
                        </Link>

                    </div>


                </div>
            </div>
        </section>
    );
}
