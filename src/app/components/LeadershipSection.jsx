"use client";

import Image from "next/image";
import Link from "next/link";
import React, { createContext } from "react";


import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";


const LeadershipSection = ({
    headingText = "Insights from Our Leaders",
}) => {
    const profiles = [
        {
            img: "/images/image copy.png",
            name: "Mr. Amardeep Pundir",
            role: "Delivery Head",
            article: "Tech Talent 2030: The Skills That Will Define The Future",
        },
        // ADD MORE PROFILES HERE
        {
            img: "/images/image copy.png",
            name: "John Smith",
            role: "CTO",
            article: "AI & Automation: Decoding the Future",
        },
        {
            img: "/images/image copy.png",
            name: "Priya Sharma",
            role: "VP Engineering",
            article: "The Rise of Cloud-Native Leadership",
        },
    ];

    return (
        <section className="relative h-auto lg:h-[562px] bg-cover bg-center bg-no-repeat bg-[url('/images/leader2.webp')] sm:bg-[url('/images/leadership.webp')]">

            {/* ---------------------- DESKTOP ---------------------- */}
            <div className="hidden lg:block relative h-full">
                <div className="absolute top-[20%] left-[23%]">
                    <h2 className="text-white max-w-[60%] leading-tight!">{headingText}</h2>
                </div>

                <div className="absolute left-[48%] grid grid-cols-1 sm:grid-cols-3 max-w-[630px] top-[50%] translate-y-[-50%] bg-white px-6 py-10 gap-3 h-[calc(100%+52px)]">

                    {/* Right Quote */}
                    <div className="relative w-full h-[340px] flex justify-center items-center -bottom-[2%]">
                        <Image src="/images/quotes-right.svg" alt="Right Quote" fill className="object-contain" />
                    </div>

                    {/* Left Quote */}
                    <div className="relative w-full h-[340px] flex justify-center items-center top-[34%]">
                        <Image src="/images/quotes-left.svg" alt="Left Quote" fill className="object-contain" />
                    </div>

                    {/* ---- PROFILE SWIPER DESKTOP ---- */}
                    <Swiper
                        modules={[Autoplay, Navigation]}
                        spaceBetween={20}
                        slidesPerView={1}
                        observer={false}
                        observeParents={false}
                        loop={true}
                        navigation={true}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                        className="self-center w-full"
                    >
                        {profiles.map((person, index) => (
                            <SwiperSlide key={index} className="text-center">
                                <Image
                                    src={person.img}
                                    alt={person.name}
                                    height={166}
                                    width={166}
                                    className="object-cover mx-auto"
                                />
                                <p className="font-semibold mt-4">{person.name}</p>
                                <p className="font-semibold">{person.role}</p>
                            </SwiperSlide>
                        ))}
                    </Swiper>





                    <Link href="/" className="text-primary font-bold absolute bottom-[2%] right-[7%] mb-5">
                        READ ARTICLE
                    </Link>

                    {/* ---- ARTICLE TITLE + LINK (AUTO SWIPER) ---- */}
                    <div className="absolute right-[7%] top-[10%] w-[360px] pl-8">

                        <Swiper
                            modules={[Autoplay]}
                            slidesPerView={1}
                            observer={false}
                            observeParents={false}
                            loop={true}
                            autoplay={{
                                delay: 2500,
                                disableOnInteraction: false,
                            }}
                            className="w-full"
                        >
                            {profiles.map((person, index) => (
                                <SwiperSlide key={index}>
                                    <h4 className="font-semibold leading-[100%]">
                                        {person.article}
                                    </h4>
                                </SwiperSlide>
                            ))}
                        </Swiper>


                    </div>

                </div>
            </div>

            {/* ---------------------- MOBILE ---------------------- */}
            <div className="lg:hidden  pt-10">

                <h3 className="text-white text-center px-5 text-2xl font-bold mb-6">
                    Insights from Our Leaders
                </h3>

                <div className="  bg-white h-[390px] w-[342px] mx-auto py-10">





                    {/* ---- ARTICLE TITLE + LINK (AUTO SWIPER) ---- */}
                    <div className="top-[3%] mb-5 w-[216px] mx-auto">
                        <Swiper
                            modules={[Autoplay]}
                            slidesPerView={1}
                        observer={false}
                        observeParents={false}
                            loop={true}
                            autoplay={{
                                delay: 2500,
                                disableOnInteraction: false,
                            }}
                            className="w-full"
                        >
                            {profiles.map((person, index) => (
                                <SwiperSlide key={index}>
                                    <h4 className="font-semibold !text-lg !leading-normal text-center">
                                        {person.article}
                                    </h4>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>

                    {/* ---- SWIPER MOBILE ---- */}
                    <Swiper
                        modules={[Autoplay, Navigation]}
                        spaceBetween={20}
                        slidesPerView={1}
                        observer={false}
                        observeParents={false}
                        loop={true}
                        navigation={true}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                        className="self-center w-full"
                    >
                        {profiles.map((person, index) => (
                            <SwiperSlide key={index} className="text-center">
                                <Image
                                    src={person.img}
                                    alt={person.name}
                                    height={166}
                                    width={166}
                                    className="object-cover mx-auto"
                                />
                                <p className="font-semibold mt-4">{person.name}</p>
                                <p className="font-semibold">{person.role}</p>
                            </SwiperSlide>
                        ))}
                    </Swiper>


                </div>
            </div>

        </section>
    );
};

export default LeadershipSection;
