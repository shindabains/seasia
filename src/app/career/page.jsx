"use client";
import * as style from "../components/primitives/common.js";
import * as Icons from "../components/icons.jsx";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import * as Icons1 from "../components/icons.jsx";
import DeliveryOptions from "../components/DeliveryOptions.jsx";
import Corevalue from "../components/Corevalue.jsx";
import ContactForm from "../components/ContactForm.tsx";
const caseStudiesData = [
  {
    title: "Software Engineer – Development Team",
    description: <>Experience: Fresher / Mid-Leve</>,

    url: "/case-studies/fixed-price",
    buttonText: "Apply Now",
  },
  {
    title: "UI/UX Designer – Design Team",
    description: <>Experience: 2–4 Years</>,

    url: "/case-studies/fixed-price",
    buttonText: "Apply Now",
  },
  {
    title: "Project Manager – Delivery Team",
    description: <>Experience: 5+ Years</>,

    url: "/case-studies/fixed-price",
    buttonText: "Apply Now",
  },
];
const corevalue = [
  {
    icon: Icons1.Healthcare1,
    title: "Benefits That Matter",
    description:
      "Comprehensive health insurance, flexible working hours, paid time off, and employee wellness initiatives to support work-life balance.  ",
  },
  {
    icon: Icons1.Healthcare2,
    title: "A Culture of Innovation",
    description:
      "At Seasia, we thrive on collaboration and creativity. We celebrate diversity and encourage every individual to bring unique perspectives that spark innovation.  ",
  },
  {
    icon: Icons1.Healthcare3,
    title: "Growth at Every Step",
    description:
      "Whether you’re a fresher or a seasoned professional, we provide mentorship programs, ongoing training, and career progression opportunities to help you achieve your goals. ",
  },
];
export default function OurBlog() {
  return (
    <main className="bg-[#F9F9F9] ">
      {/* Hero Section */}
      <section className="bg-[url('/images/career.webp')] bg-no-repeat bg-center bg-cover h-[600px]">
        <div className="container mx-auto text-center">
          <h1 className="text-white font-bold! max-w-[60%] text-center mx-auto pt-40 mb-2.5">
            Build the Future with Us- Join Seasia Infotech
          </h1>
          <div className="text-center  mt-2 mb-10">
            <Link href="/contact" className="btn bg-white text-lg btn-outline">
              Explore Open Roles
              <span className="text-primary">
                <Icons.BtnArrow />
              </span>
            </Link>
          </div>
          <div className="max-w-[1033px] bg-[#FFFFFFE5] border backdrop-blur-md border-[#F4F4F4] rounded-[20px] mx-auto shadow-2xl">
            <p className="mx-auto py-10 px-25 text-2xl!">
              At Seasia Infotech, we believe in creating opportunities for
              people to grow, innovate, and leave an impact. With a culture
              rooted in collaboration, diversity, and continuous learning, we’re
              shaping the future of digital transformation together. 
            </p>
          </div>
        </div>
      </section>
      <section className="container mx-auto py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="grid grid-cols-1">
            <div className="mx-auto h-[721px] overflow-hidden hover:[&_img]:scale-110 [&_img]:transition-all [&_img]:duration-500">
              <Image
                src={"/images/career/company-img-1.png"}
                alt={"Company Image"}
                width={734}
                height={734}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 h-[721px] ">
            <div className=" ">
              <div className="mx-auto overflow-hidden hover:[&_img]:scale-110 h-[350px] [&_img]:transition-all [&_img]:duration-500">
                <Image
                  src={"/images/career/company-img-2.png"}
                  alt={"Company Image"}
                  width={734}
                  height={734}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mx-auto overflow-hidden hover:[&_img]:scale-110 h-[350px] [&_img]:transition-all [&_img]:duration-500 mt-5 ">
                <Image
                  src={"/images/career/company-img-3.png"}
                  alt={"Company Image"}
                  width={734}
                  height={734}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-0">
        <div className="container mx-auto items-center px-20">
          <h2 className="font-bold  text-center">
            Why Work With Us? / Life at Seasia
          </h2>

          <div className="mt-10">
            <div
              className={`${style.corevalue.base} [&_h5]:text-[20px] [&_p]:text-base`}
            >
              {corevalue.map((item, index) => (
                <Corevalue isTwoCards={true} key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="md:bg-[url('/images/career/why-secbg.webp')] -mt-40 md:bg-no-repeat md:bg-cover px-2 sm:px-0 sm:pt-60 py-10 sm:py-20">
        <DeliveryOptions
          title="Open Positions / Opportunities "
          linkText="Explore Client Success Stories"
          linkHref="#"
          caseStudies={caseStudiesData}
        />
      </section>

      <section className="">
        <div className="bg-[url('/images/career/contact-bg.webp')] py-15 bg-no-repeat bg-cover relative">
          <div className="container mx-auto">
            <h4 className="text-[52px]! text-center mb-2.5 leading-relaxed! font-bold text-white">
              Didn’t Find a Role That Fits? 
            </h4>
            <p className="text-lg! text-center mx-auto max-w-[897px] mb-7 leading-relaxed! text-white">
              We’re always on the lookout for passionate individuals. If you
              don’t see a role that matches your skills right now, send us your
              CV and we’ll reach out when the right opportunity comes up.  
            </p>
            <p className="text-[28px]! text-center leading-relaxed! mb-7 font-bold text-white">
              Direct Email: Seasiahrteam@seasiainfotech.com 
              <br /> HR Queries: +91- 7717300295
            </p>

            <div className="text-center  mt-2 mb-10">
              <Link
                href="/contact"
                className="btn bg-white text-lg btn-outline"
              >
                Explore Open Roles
                <span className="text-primary">
                  <Icons.BtnArrow />
                </span>
              </Link>
            </div>
          </div>
        </div>
        <div className="container mx-auto xl:-mt-10 w-full z-20 bg-white/30 backdrop-blur-md shadow-[0_4px_54px_0_rgba(0,0,0,0.05)] p-6 sm:p-12 lg:px-10 lg:py-20 left-1/2 transform mb-10">
          {/* Heading */}
          <div className="mb-10">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 leading-tight! mb-2 xl:mb-4">
              Apply for Opportunities
            </h1>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
