import React from "react";
import Link from "next/link";
import * as Icons from "./icons";

const gridItems = [
  { id: "ai", title: "Artificial Intelligence", Icon: Icons.Ai, link: "/artificial-intelligence-consulting" },
  { id: "cloud", title: "Cloud Modernization", Icon: Icons.Cloud, link: "/cloud-modernization-services" },
  { id: "lowcode", title: "Low Code No Code", Icon: Icons.LowCode, link: "/low-code-no-code-development" },
  { id: "infra", title: "Infrastructure Services", Icon: Icons.Infrastructure, link: "/infrastructure-services" },
  { id: "qa", title: "QA Automation", Icon: Icons.Qa, link: "/quality-engineering-services" },
  { id: "aitesting", title: "AI powered Testing Solutions", Icon: Icons.AiTesting, link: "/ai-software-testing-services" },
  { id: "solution", title: "Solution Architecture", Icon: Icons.Architecture2, link: "/system-design-architecture" },
  { id: "ux", title: "UX", Icon: Icons.Ux, link: "/ui-ux-design-services" },
];

const InnovationLabs = () => {
  return (
    <section>
      <div className="container mx-auto py-10 xl:py-30 2xl:px-12 md:px-12 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Section */}
          <div className="lg:col-span-4 flex flex-col justify-center px-4 lg:px-0">
            <div data-aos="fade-up" data-aos-duration="800">
              <Icons.Labs />
            </div>
            <h2
              className="py-5 sm:max-w-[70%]"
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay={100}
            >
              Innovation Labs and AI CoEs
            </h2>
            <p
              className="sm:max-w-[75%]"
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay={100}
            >
              When you need to de-risk emerging tech or accelerate
              proof-of-concepts, our Innovation Labs spin up
              domain-specific CoEs to validate ideas and hand them off
              to delivery teams.
            </p>
          </div>

          {/* Right Grid Section */}
          <div className="lg:col-span-8 flex justify-center items-center px-4 lg:px-0">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-5 w-full">
              {gridItems.map((item, index) => (
                <Link
                  key={item.id}
                  href={item.link}
                  target="_blank"
                >
                  <div
                    data-aos="zoom-in-right"
                    data-aos-duration="800"
                    data-aos-delay={700 + index * 100}
                    className="flex flex-col items-center justify-center py-8 border transition-all duration-300
                    border-[#CDCDCD] hover:border-blue-300 hover:shadow-md cursor-pointer h-[200px]"
                  >
                    <item.Icon />
                    <p className="text-center font-medium max-w-[60%] mt-4 !leading-tight ">
                      {item.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default InnovationLabs;
