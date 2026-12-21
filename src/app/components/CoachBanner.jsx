"use client";

import { LazyMotion, domAnimation, m, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import AOSWrapper from "./AOSWrapper";

const CoachBanner = ({ title, subTitle, description, imageName }) => {

    const ref = useRef(null);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const x = useTransform(scrollYProgress, [0, 1], [0, -40]);

    return (
        <LazyMotion features={domAnimation}>
            {/* RIGHT DECORATIVE IMAGE + BLUR BLOCKS */}

            {/* MAIN SECTION */}
            <section
                ref={ref}
                className="relative w-full bg-white overflow-hidden 2xl:pt-5 pt-2 pb-0 lg:h-[calc(100vh-88px)]"
            >
                <div className="relative h-full">
                    {/* <m.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute top-0 right-0 w-[38%] h-full hidden lg:block pointer-events-none"
                    >
                        <m.div
                            style={{ x }}
                            className="absolute -right-[1%] bottom-[10%] z-[1] w-[55%] aspect-square mix-blend-darken brightness-[1.02]"
                            aria-hidden
                        >
                            <Image
                                src="/images/rightcorner-img.webp"
                                alt="Brain"
                                fill
                                sizes="(min-width: 1024px) 21vw, 0px"
                                className="object-contain"
                            />
                        </m.div>

                        <div
                            className="hidden lg:block absolute right-0 bottom-0 h-full w-[200px] 2xl:w-[300px] bg-[rgba(255,255,255,0.51)] backdrop-blur-[80px] shadow-[0px_4px_154px_0px_#0000000A] z-10"
                        />
                    </m.div> */}

                    <div className="container mx-auto h-full flex flex-col">
                        <div className="px-4 max-w-6xl text-center relative z-20 mx-auto">
                            <AOSWrapper>
                                <m.h1
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6 }}
                                    className="text-[36px] font-bold text-black"
                                >
                                    {title}
                                </m.h1>

                                {subTitle && (
                                    <m.p
                                        initial={{ opacity: 0, y: 40 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.6, delay: 0.15 }}
                                        className="text-base text-gray-700 font-semibold"
                                    >
                                        {subTitle}
                                    </m.p>
                                )}

                                <m.p
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.3 }}
                                    className="text-[15px] mt-4 text-gray-600 leading-relaxed"
                                    dangerouslySetInnerHTML={{ __html: description }}
                                />
                            </AOSWrapper>
                        </div>

                        <m.div
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="flex justify-center lg:items-end h-full"
                        >
                            <div className="mx-auto relative banner-img aspect-[16/9]">
                                <Image
                                    src={imageName}
                                    alt="CoachX Interface"
                                    fill
                                    sizes="(min-width: 1536px) 1040px, (min-width: 1024px) 80vw, 100vw"
                                    className="object-contain"
                                />
                            </div>
                        </m.div>
                    </div>
                </div>
            </section>
        </LazyMotion>
    );
};

export default CoachBanner;
