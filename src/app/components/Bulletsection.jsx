"use client";
import React from "react";
import Image from "next/image";
import * as Icons from "../components/icons";

export default function Bulletsection({
  imageSrc,
  imageAlt = "",
  title1,
  title2,
  title3,
  endpara,
  para,
  description,
  item,
  borderColor = "#4284F4",
  borderBg = "#337BFF1A",
  points = [],
  reverse = false,
}) {
  return (
    <section
      className="py-10 2xl:px-4 lg:px-5 sm:px-6 sm:backdrop-blur-[35px]"
      data-aos="fade-up"
      data-aos-duration="600"
    >
      <div className="container mx-auto">
        <div className="lg:grid lg:grid-cols-12 items-stretch gap-10">

          {/* ===== Text Section ===== */}
          <div
            className={`col-span-12 lg:col-span-6 sm:p-8 p-6 order-1 flex flex-col ${
              reverse ? "lg:order-1" : "lg:order-2"
            }`}
            style={{ borderColor: borderBg }}
            data-aos={reverse ? "fade-right" : "fade-up"}
            data-aos-delay="500"
          >
            {title1 && <h3 className="font-bold mb-1">{title1}</h3>}
            {title2 && <h3 className="font-bold mb-1">{title2}</h3>}
            {para && <p className="mt-4">{para}</p>}
            {title3 && <h5 className="font-semibold mb-1">{title3}</h5>}
            {description && <p className="mt-2">{description}</p>}
            {item && <p className="mt-2 font-bold">{item}</p>}

            {/* ✅ Blue border stays with heading */}
            <div
              className="border-b border-[4px] w-[100px] my-5"
              style={{ borderColor }}
            />

            {/* ===== Mobile Image (after heading + border) ===== */}
            <div className="block lg:hidden my-6">
              <div className="relative w-full h-[280px]">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  fill
                  className="object-fill"
                  priority
                />
              </div>
            </div>

            {/* === Points === */}
            <ul className="grid lg:grid-cols-2 gap-5">
              {points.map((point, i) => (
                <li
                  key={i}
                  className="items-start bg-white w-full px-8 py-8 relative shadow-md"
                  data-aos="fade-up"
                  data-aos-delay={i * 300}
                  data-aos-duration="500"
                >
                  <div className="absolute top-[-7px] left-[-8px]">
                    <Icons.BlueArrow />
                  </div>
                  <p className="text-base font-bold">{point.heading}</p>
                  <p>{point.text}</p>
                </li>
              ))}
            </ul>

            {endpara && <p className="mt-6">{endpara}</p>}
          </div>

          {/* ===== Desktop Image ONLY – height matches text block ===== */}
          <div
            className={`hidden lg:flex col-span-12 lg:col-span-6 order-2 lg:pl-20 items-stretch ${
              reverse ? "lg:order-2" : "lg:order-1"
            }`}
            data-aos={reverse ? "fade-left" : "fade-up"}
            data-aos-delay="100"
          >
            <div className="relative w-full h-full min-h-0 mx-auto lg:mx-0">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
