"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "./usa-healthcare-testimonials.css";

const TESTIMONIALS = [
  {
    company: "Gratiae",
    quote:
      "What set Seasia apart was their transparency and architectural rigor. They took full ownership of our eCW integration and claims automation, keeping our release milestones completely on track while saving our billing staff countless manual hours.",
    logo: "/images/testimonials-logo/testimonial-logo7.svg",
  },
  {
    company: "Quiccard",
    quote:
      "Migrating thirty years of complex multi-payer benefit logic from a desktop mainframe to microservices was critical to our operations. The Seasia engineering team executed the transformation without a single interruption to live settlements, delivering exceptional architectural stability, automated adjudication, and complete transparency.",
    logo: "/images/testimonials-logo/testimonial-logo8.svg",
  },
  {
    company: "Artha",
    quote:
      "Launching our wellness scheduling ecosystem across web and mobile was frictionless with Seasia. Their team built intuitive booking flows and seamless calendar syncs that scaled smoothly with our member intake. Their delivery discipline consistently kept our roadmaps on track.",
    logo: "/images/testimonials-logo/testimonial-logo9.svg",
  },
  {
    company: "Dr First",
    quote:
      "Finding a partner that understands clinical workflows, WebRTC video stability, and EHR sync without excessive hand-holding is rare. Seasia delivered our multi-tenant virtual care platform within months, helping us cut patient no-shows while maintaining flawless uptime.",
    logo: "/images/testimonials-logo/testimonial-logo10.svg",
  },
  {
    company: "Inner Explorer",
    quote:
      "Seasia translated our behavioral health concepts into a polished, responsive mobile product. The audio streaming architecture, offline tracking, and habit-building features perform reliably across every device. Working with their developers made navigating technical trade-offs straightforward and transparent.",
    logo: "/images/testimonials-logo/testimonial-logo11.svg",
  },
  {
    company: "Bloom",
    quote:
      "Managing longitudinal health data and multi-dependent records across five years required an exceptionally stable engineering partner. Seasia structured Bloom's centralized architecture, medication calendars, and QR health card securely, ensuring families can access critical care history without operational friction.",
    logo: "/images/testimonials-logo/testimonial-logo12.svg",
  },
];

export default function UsaHealthcareTestimonials() {
  return (
    <section
    id="client-testimonials"
      className="overflow-x-hidden px-5 py-[4.5rem] sm:px-8 lg:px-12 lg:py-20"
      style={{ background: "#e2f2f0" }}
      aria-label="Client testimonials"
    >
      <div className="mx-auto max-w-[1200px]">
        <h2 className="mt-4 mb-10 text-[clamp(28px,3.5vw,44px)] font-bold leading-[1.18] text-[#1a140c]">
          What Our Clients Say
        </h2>

        <div className="overflow-hidden">
          <Swiper
            className="usa-healthcare-testimonials-swiper"
            modules={[Autoplay]}
            slidesPerView={1}
            spaceBetween={16}
            breakpoints={{
              640: { slidesPerView: 1.35, spaceBetween: 16 },
              768: { slidesPerView: 2.15, spaceBetween: 18 },
              1100: { slidesPerView: 3.15, spaceBetween: 20 },
            }}
            loop
            speed={8000}
            allowTouchMove
            autoplay={{
              delay: 1,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
            }}
          >
            {TESTIMONIALS.map((item) => (
              <SwiperSlide key={item.company} className="!h-auto">
                <article className="flex h-full min-h-[300px] flex-col rounded-[1.15rem] border border-[#ece7df] bg-white px-[1.45rem] pb-[1.45rem] pt-[1.5rem] shadow-[0_8px_24px_rgba(40,30,16,0.05)]">
                  <QuoteMark />
                  <p className="m-0 flex-1 text-[15px] leading-[1.7] text-[#5f5953]">
                    {item.quote}
                  </p>
                  <div className="mt-6 flex items-center gap-2.5">
                    <img
                      src={item.logo}
                      alt=""
                      width={32}
                      height={32}
                      className="h-8 w-8 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-lg font-bold text-[#1a140c]">
                      {item.company}
                    </span>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

function QuoteMark() {
  return (
    <svg
      className="mb-4 block"
      width="36"
      height="28"
      viewBox="0 0 52 36"
      aria-hidden="true"
    >
      <path
        fill="#0d9488"
        fillOpacity="0.85"
        d="M0 36V16.2C0 7.2 5.6 0 16.8 0h3.4v8.4h-3.2C10.4 8.4 8.2 13.2 8.2 16.8H19V36H0zm32.6 0V16.2C32.6 7.2 38.2 0 49.4 0H52.8V8.4h-3.2c-6.6 0-8.8 4.8-8.8 8.4H52V36H32.6z"
      />
    </svg>
  );
}
