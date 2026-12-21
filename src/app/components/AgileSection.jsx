import Image from "next/image";
import Link from "next/link";
import * as Icons from "../components/icons";

// Reusable Agile Section Component
export default function AgileSection({
    image,
    title,
    highlight,
    description,
    description2,
    reverse = false,
    btnText,
    listItems = [],
    listHeading,
    line = false,
    features = []   // <-- NEW PROP
}) {
    return (
        <section className="py-14 bg-white">
            <div
                className={`container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center 2xl:px-10 md:px-12 px-6  ${reverse ? "lg:flex-row-reverse" : ""
                    }`}
            >
                {/* Image Side */}
                <div className="w-full h-full">
                    <Image
                        src={image}
                        alt="Agile section image"
                        width={400}
                        height={400}
                        className="w-full h-auto object-cover"
                    />
                </div>

                {/* Content Side */}
                <div className="border-12 border-[#337BFF1A] bg-white 2xl:p-7 p-5 shadow-sm lg:-ml-24">
                    <h3 className="text-sm md:text-3xl font-bold leading-snug mb-4">
                        {title} <span className="text-primary">{highlight}</span>
                        {line && <div className="border-b-4 border-[#4284F4] 2xl:w-[70px] w-[50px]"></div>}
                    </h3>

                    {description && <p className="text-sm text-gray-700 leading-relaxed mb-3">{description}</p>}

                    {description2 && (
                        <p className="text-sm text-gray-700 leading-relaxed mb-6">{description2}</p>
                    )}
                    {listItems.length > 0 && (
                        <>
                            <p className="text-sm text-gray-700 font-semibold leading-relaxed mb-2">{listHeading}</p>
                            <ul className="list-disc ps-6 space-y-2 text-gray-700 text-sm mb-6">
                                {listItems.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </>
                    )}

                    {/* ⭐ FEATURE CARDS GRID (NEW) */}
                    {features.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                            {features.map((item, index) => (
                                <div
                                    key={index}
                                    className="bg-white p-3 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.05)] relative"
                                >
                                    <div className="flex items-start gap-3">
                                        {/* Blue Check Icon */}
                                        <span className="text-primary absolute -top-4 -left-4">
                                            <Icons.BlueArrow />
                                        </span>

                                        {/* Text */}
                                        <p className="text-sm text-gray-700 leading-relaxed">
                                            {item}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {btnText && <Link
                        className="btn btn-lg bg-white btn-outline text-[#2C2C2C] mt-6"
                        href={"/contact"}
                    >
                        {btnText}
                        <Icons.BtnArrowBlue className="ms-2 [&_path]:fill-[#337BFF]" />
                    </Link>}
                </div>
            </div>
        </section>
    );
}
