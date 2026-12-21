"use client";
import React from "react";
import * as Icons from "../components/icons";
export default function Bulletsection({
    imageSrc,
    imageAlt = "",
    title1,
    title2,
    description,
    borderColor = "#4284F4",
    borderBg = "#337BFF1A",
    points = [],
    reverse = false, // for optional layout flip
}) {
    return (
        <section className="container mx-auto py-20 px-4 sm:px-0 backdrop-blur-[35px]">
            <div>
                <div className="lg:grid lg:grid-cols-12 items-center gap-10">
                    {/* Image Side */}
                    <div
                        className={`col-span-12 lg:col-span-6 order-1 lg:order-1 lg:pl-20 ${reverse ? "lg:order-2" : "lg:order-1"
                            }`}
                    >
                        <img
                            src={imageSrc}
                            alt={imageAlt}
                            className="relative sm:w-[400px]  sm:h-[500px] 2xl:w-[650px] 2xl:h-[530px] h-[300px] w-[300px]"
                        />
                    </div>

                    {/* Content Side */}
                    <div
                        className={`col-span-12 lg:col-span-6 mb-10 p-8  order-2 ${reverse ? "lg:order-1" : "lg:order-2"
                            }`}
                        style={{ borderColor: borderBg }}
                    >
                        {title1 && <h3>{title1}</h3>}
                        {title2 && <h3>{title2}</h3>}
                        {description && <p className="mt-2">{description}</p> }
                        <div
                            className="border-b border-[4px] w-[100px] my-5"
                            style={{ borderColor }}
                        ></div>



                        <ul className=" grid lg:grid-cols-2 gap-5 ">
                            {points.map((point, i) => (
                                
                                <li className=" items-start bg-white w-full px-8 py-8 relative" key={i}>
                                    <div className=" absolute top-[-7px]  left-[-8px]">
                                        <Icons.BlueArrow />
                                    </div>
                                        <p className="">{point.heading}</p> 
                                 
                                    <p >{point.text} </p>
                                </li>
                            ))}
                        </ul>


                    </div>
                </div>
            </div>
        </section>
    )
}
