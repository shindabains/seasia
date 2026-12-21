import Image from "next/image";
import AOSWrapper from "../components/AOSWrapper";
import { overviewContent } from "./caseStudyData";

function DurationValue({ value }) {
  const match = value.match(/^(.+?)\s*\((.+?)\)$/);
  if (!match) {
    return <div className="text-[24px] text-primary font-[800] leading-tight">{value}</div>;
  }

  return (
    <>
      <div className="text-[24px] text-primary font-[800] leading-tight">{match[1].trim()}</div>
      <div className="text-[16px] text-primary font-semibold mt-1">({match[2]})</div>
    </>
  );
}

export default function ElectricFreightOverview() {
  const {
    title,
    paragraphs,
    industryLabel,
    industryName,
    durationLabel,
    durationValue,
    mainImage,
  } = overviewContent;

  return (
    <AOSWrapper>
      <section className="px-2 xl:px-10">
        <div className="container mx-auto xl:px-10 xl:pt-16 pb-10 relative">
          <div className="flex flex-col bg-[#1B1B1B] text-white lg:hidden">
            <h4 className="text-center my-4">{title}</h4>
            <div className="relative w-full h-[280px] sm:h-[360px] md:h-[420px]">
              <Image src={mainImage} alt="" fill className="object-cover" />
            </div>
            <div className="flex flex-col md:flex-row justify-center gap-4 p-5">
              <div className="bg-white text-black px-6 py-10 flex-1 text-center">
                <div className="text-[16px] font-[800] mb-2">{industryLabel}</div>
                <div className="text-xl text-primary font-[800] leading-tight whitespace-pre-line">{industryName}</div>
              </div>
              <div className="bg-white text-black px-6 py-6 flex-1 text-center">
                <div className="text-[16px] font-[800] mb-2">{durationLabel}</div>
                <DurationValue value={durationValue} />
              </div>
            </div>
            <div className="max-w-[600px] mx-auto text-center">
              {paragraphs.map((paragraph) => (
                <p key={paragraph} className="mb-4 px-5">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="hidden lg:grid lg:grid-cols-2">
            <div className="bg-[#1a1a1a] p-8 xl:p-12 flex flex-col justify-center">
              <div className="text-white">
                <h4 className="mb-6">{title}</h4>
                {paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-gray-300 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <div className="relative min-h-[560px]">
              <div className="relative w-full h-full min-h-[560px] overflow-hidden bg-white">
                <Image src={mainImage} alt="" fill className="object-cover object-center" />
                <div className="grid grid-cols-2 gap-3 absolute bottom-0 inset-x-0 z-10">
                  <div className="bg-white px-6 py-6 min-h-[136px]">
                    <div className="text-[14px] font-[800] mb-2 uppercase tracking-wide text-black">
                      {industryLabel}
                    </div>
                    <div className="text-[24px] text-primary font-[800] leading-tight whitespace-pre-line">
                      {industryName}
                    </div>
                  </div>
                  <div className="bg-gray-100 px-6 py-6 min-h-[136px]">
                    <div className="text-[14px] font-[800] mb-2 tracking-wide text-black">
                      {durationLabel}
                    </div>
                    <DurationValue value={durationValue} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AOSWrapper>
  );
}
