"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const TESTIMONIALS = [
  {
    company: "Tevio",
    quote:
      "Seasia helped us bring several complex vendor workflows into one platform without making the experience difficult for merchants. The team handled real-time orders, payouts, permissions, and integrations well while staying responsive as the product continued to evolve.",
    logo: "/images/testimonials-logo/testimonial-logo1.svg",
  },
  {
    company: "VeniVibe",
    quote:
      "The team understood that ticketing was only one part of the platform. They helped us build around payments, refunds, organizer workflows, subscriptions, and reporting, while keeping the experience reliable for both event organizers and customers across different markets.",
    logo: "/images/testimonials-logo/testimonial-logo2.svg",
  },
  {
    company: "Galetti",
    quote:
      "Seasia handled the real-time auction requirements with a strong understanding of how sensitive bidding workflows can be. The platform brought together online bidders, floor activity, live streaming, payments, and automated auction states in a much more controlled way.",
    logo: "/images/testimonials-logo/testimonial-logo3.svg",
  },
  {
    company: "BidJones",
    quote:
      "What stood out was the team's ability to support multiple marketplace models within one ecosystem. Buy, sell, trade, auctions, location-based discovery, chat, and payments all had different workflows, but the final experience felt connected and easy to manage.",
    logo: "/images/testimonials-logo/testimonial-logo4.svg",
  },
  {
    company: "Uniform Builder Tool",
    quote:
      "Seasia translated a highly visual customization process into a practical online experience. Users could personalize uniforms, preview their selections, and move directly into ordering, which made the journey much smoother for both customers and our internal team.",
    logo: "/images/testimonials-logo/testimonial-logo5.svg",
  },
  {
    company: "Virtual Dressing Room",
    quote:
      "The virtual try-on experience gave us a more engaging way to help customers evaluate products online. Seasia brought together the front-end experience, visual technology, and shopping flow in a way that felt practical rather than gimmicky.",
    logo: "/images/testimonials-logo/testimonial-logo6.svg",
  },
];

export default function DubaiUaeTestimonials() {
  return (
    <section
      className="overflow-x-hidden px-5 py-[4.5rem] sm:px-8 lg:px-12 lg:py-20" id="client-testimonials"
      style={{
        background:
          "radial-gradient(circle at 92% 0%, rgba(245, 214, 150, 0.38), transparent 42%), #fffbf7",
      }}
      aria-label="Client testimonials"
    >
      <div className="mx-auto max-w-[1200px]">
       
        <h2 className="mt-4 mb-10 text-[clamp(28px,3.5vw,44px)] font-bold leading-[1.18] text-[#1a140c]">
          What Our Clients Say
        </h2>

        <div className="overflow-hidden">
          <Swiper
            className="dubai-uae-testimonials-swiper"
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
                    <span className="text-base font-bold text-[#1a140c]">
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
        fill="#E8B44A"
        fillOpacity="0.85"
        d="M0 36V16.2C0 7.2 5.6 0 16.8 0h3.4v8.4h-3.2C10.4 8.4 8.2 13.2 8.2 16.8H19V36H0zm32.6 0V16.2C32.6 7.2 38.2 0 49.4 0H52.8V8.4h-3.2c-6.6 0-8.8 4.8-8.8 8.4H52V36H32.6z"
      />
    </svg>
  );
}

