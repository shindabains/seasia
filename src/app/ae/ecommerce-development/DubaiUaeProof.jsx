import Image from "next/image";
import Link from "next/link";

const PROJECTS = [
  {
    title: "Tevio",
    category: "Restaurant Operations Hub",
    description:
      "Multi-service restaurant management platform with live orders, inventory, and automated payments.",
    image: "/images/dubai/dubai-img1.png",
    href: "/restaurant-management-software-development",
  },
  {
    title: "VeniVibe",
    category: "Event Ticketing Platform",
    description:
      "Multi-market event ticketing with payments, digital tickets, and analytics.",
    image: "/images/dubai/dubai-img2.png",
    href: "/event-ticketing-platform-development",
  },
  {
    title: "Galetti",
    category: "Real Estate Auctions",
    description:
      "Enterprise asset auction platform with live bidding and payment automation.",
    image: "/images/dubai/dubai-img3.png",
    href: "/real-estate-auction-platform-development",
  },
  {
    title: "BidJones",
    category: "Marketplace & Auctions",
    description:
      "C2C marketplace with auctions, location discovery, and secure payments.",
    image: "/images/dubai/dubai-img4.png",
    href: "/online-marketplace-development",
  },
  {
    title: "Uniform Builder Tool",
    category: "Uniform Customization Tool",
    description:
      "Web-based uniform personalisation for sports teams and businesses.",
    image: "/images/dubai/dubai-img5.png",
    href: "/online-uniform-builder-tool",
  },
  {
    title: "Virtual Dressing Room",
    category: "Virtual Try-On",
    description:
      "AR-powered virtual try-on with AI body mapping for apparel.",
    image: "/images/dubai/dubai-img6.png",
    href: "/virtual-dressing-room-app",
  },
];

function ArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.5 10.5L10.5 3.5M10.5 3.5H5.25M10.5 3.5V8.75"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function DubaiUaeProof() {
  return (
    <section
      id="proof-of-work"
      className="overflow-x-hidden px-5 py-[4.5rem] sm:px-8 lg:px-12 lg:py-20"
      style={{ background: "#0c1017" }}
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mx-auto mb-10 max-w-[720px] text-center">
         
          <h2 className="mt-4 mb-3 text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.18] text-white">
            Commerce Builds Our Clients Can Point To.
          </h2>
          <p className="m-0 text-base leading-normal text-white/55">
            Real projects. Confirmed outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {PROJECTS.map((project) => (
            <article
              key={project.title}
              className="group relative min-h-[280px] w-full min-w-0 max-w-full aspect-[16/10] overflow-hidden rounded-[18px] bg-[#151a24] md:min-h-[300px]"
            >
              <Link
                href={project.href}
                className="absolute inset-0 block max-w-full no-underline"
                aria-label={`View ${project.title} case study`}
              >
                <span className="absolute inset-0 block overflow-hidden">
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-black/45 to-black/90"
                  aria-hidden="true"
                />
                <span
                  className="absolute top-4 right-4 z-[2] inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-sm transition group-hover:bg-white/30"
                  aria-hidden="true"
                >
                  <ArrowIcon />
                </span>
                <div className="absolute inset-x-0 bottom-0 z-[2] box-border w-full p-5 sm:p-6">
                  <h3 className="m-0 mb-1 break-words text-[clamp(22px,2.2vw,28px)] font-bold leading-tight text-white">
                    {project.title}
                  </h3>
                  <p className="m-0 mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-white/90">
                    {project.category}
                  </p>
                  <p className="m-0 max-w-full text-sm leading-relaxed text-white/65">
                    {project.description}
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
