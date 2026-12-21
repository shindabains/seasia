import React from "react";

const InfoSection = ({ image, title, points }) => {
  return (
    <section className="container mx-auto py-20 px-4 sm:px-2 bg-[#FFFFFF82] backdrop-blur-[10px]">
      <div className="grid grid-cols-12 items-center">
        {/* Left Image */}
        <div className="col-span-12 lg:col-span-6 order-1 lg:order-1 lg:pl-20">
          <img src={image} alt={title} className="sm:w-full h-auto" />
        </div>

        {/* Right Content */}
        <div className="col-span-12 lg:col-span-6 border-[12px] border-[#337BFF1A] bg-[#FFFFFF82] backdrop-blur-[35px] shadow-[0_4px_54px_0_#0000000D] p-9 relative left-0 lg:left-[-3%] order-2 md:order-2 ">

          <h3 className="text-xl font-semibold">{title}</h3>

          <div className="border-b-[4px] border-[#4284F4] w-[100px] my-5"></div>

          <ul className="list-disc pl-6 space-y-3">
            {points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
};

export default InfoSection;
