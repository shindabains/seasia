"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "./ae-healthcare-testimonials.css";

const TESTIMONIALS = [
  {
    company: "Gratiae",
    logo: "/images/testimonials-logo/testimonial-logo7.svg",
    quote:
      "What set Seasia apart was their transparency and architectural rigor. They took full ownership of our eCW integration and claims automation, keeping our release milestones completely on track while saving our billing staff countless manual hours.",
  },
  {
    company: "Quikcard",
    logo: "/images/testimonials-logo/testimonial-logo8.svg",
    quote:
      "Migrating thirty years of complex multi-payer benefits and track logic from a desktop monolith to microservices was critical to our operations. The Seasia engineering team executed the transformation without a single interruption to live settlements, delivering exceptional architectural stability, automated adjudication, and complete transparency.",
  },
  {
    company: "Artha",
    logo: "/images/testimonials-logo/testimonial-logo9.svg",
    quote:
      "Launching our wellness scheduling ecosystem across web and mobile was frictionless with Seasia. Their team built intuitive booking flows and seamless calendar syncs that scaled smoothly with our member intake. Their delivery discipline consistently kept our roadmaps on track.",
  },
  {
    company: "Dr.First",
    logo: "/images/testimonials-logo/testimonial-logo10.svg",
    quote:
      "Finding a partner that understands clinical workflows, WebRTC video stability, and EHR sync without extensive hand-holding is rare. Seasia delivered our multi-tenant virtual care platform within months, helping us cut patient no-shows while maintaining flawless uptime.",
  },
  {
    company: "Inner Explorer",
    logo: "/images/testimonials-logo/testimonial-logo11.svg",
    quote:
      "Seasia translated our behavioral health concepts into a polished, responsive mobile product. The audio streaming architecture, offline tracking, and habit-building features perform reliably across every device. Working with their developers made navigating technical trade-offs straightforward and transparent.",
  },
  {
    company: "Bloom",
    logo: "/images/testimonials-logo/testimonial-logo12.svg",
    quote:
      "Managing longitudinal health data and multi-dependent records across five years required an exceptionally stable engineering partner. Seasia structured Bloom's centralized architecture, medication calendars, and QR health-card security, ensuring families can access critical care history without operational friction.",
  },
];

export default function AeHealthcareTestimonials() {
  return (
    <section
      id="client-testimonials"
      className="ae-healthcare-testimonials"
      aria-label="Client testimonials"
    >
      <div className="ae-healthcare-testimonials-inner">
        <h2 className="ae-healthcare-testimonials-title">What Our Clients Say</h2>
        <div className="ae-healthcare-testimonials-track">
          <Swiper
            className="ae-healthcare-testimonials-swiper"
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
                <article className="ae-healthcare-testimonials-card">
                  <QuoteMark />
                  <p className="ae-healthcare-testimonials-quote">{item.quote}</p>
                  <div className="ae-healthcare-testimonials-byline">
                    <img
                      src={item.logo}
                      alt=""
                      width={36}
                      height={36}
                      className="ae-healthcare-testimonials-avatar"
                      aria-hidden="true"
                    />
                    <span>{item.company}</span>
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
    <svg className="ae-healthcare-testimonials-mark" width="34" height="26" viewBox="0 0 52 36" aria-hidden="true">
      <path
        fill="#D1E1F6"
        d="M0 36V16.2C0 7.2 5.6 0 16.8 0h3.4v8.4h-3.2C10.4 8.4 8.2 13.2 8.2 16.8H19V36H0zm32.6 0V16.2C32.6 7.2 38.2 0 49.4 0H52.8V8.4h-3.2c-6.6 0-8.8 4.8-8.8 8.4H52V36H32.6z"
      />
    </svg>
  );
}

