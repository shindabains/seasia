import React from "react";
import Image from "next/image";

const ReviewPlatforms = () => {
    return (
        <div className="w-full bg-[url('/images/faqBack.webp')] py-14">
            <div className="container mx-auto">

                {/* Top & Bottom Line + Dots */}
                <div className="relative w-full">

                    {/* Top Line */}
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-[#A1A1AA]" />
                    <span className="absolute left-0 top-[-4px] w-[8px] h-[8px] bg-[#A1A1AA] rounded-full"></span>
                    <span className="absolute right-0 top-[-4px] w-[8px] h-[8px] bg-[#A1A1AA] rounded-full"></span>

                    {/* Bottom Line */}
                    <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[#A1A1AA]" />
                    <span className="absolute left-0 bottom-[-4px] w-[8px] h-[8px] bg-[#A1A1AA] rounded-full"></span>
                    <span className="absolute right-0 bottom-[-4px] w-[8px] h-[8px] bg-[#A1A1AA] rounded-full"></span>

                    {/* Content */}
                    <div className="flex flex-col md:flex-row justify-between py-12 gap-10">

                        {/* Card 1 */}
                        <div className="flex-1 provenresultcard px-10 py-4">
                            <h6 className="text-[28px] font-medium mb-3">Reviewed On</h6>
                            <Image
                                src="/images/clutch-logo.svg"
                                alt="Clutch"
                                width={200}
                                height={70}
                                className="mx-auto"
                            />
                            <div className="flex justify-between items-center">
                                <p className="mt-4">Reviews</p>
                                <p className="text-yellow-400 text-xl mt-2">★★★★★</p>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="flex-1 provenresultcard px-10 py-4">
                            <h6 className="text-[28px] font-medium mb-3">Reviewed On</h6>
                            <Image
                                src="/images/techbehemoths.svg"
                                alt="Tech Behemoths"
                                width={200}
                                height={70}
                                className="mx-auto"
                            />
                            <div className="flex justify-between items-center">
                                <p className="mt-4">Reviews</p>
                                <p className="text-yellow-400 text-xl mt-2">★★★★★</p>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="flex-1 provenresultcard px-10 py-4">
                            <h6 className="text-[28px] font-medium mb-3">Reviewed On</h6>
                            <Image
                                src="/images/goodfirms.svg"
                                alt="GoodFirms"
                                width={200}
                                height={70}
                                className="mx-auto"
                            />
                            <div className="flex justify-between items-center">
                                <p className="mt-4">Reviews</p>
                                <p className="text-yellow-400 text-xl mt-2">★★★★★</p>
                            </div>

                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default ReviewPlatforms;
