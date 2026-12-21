import { caseStudiesData, challengesIntro } from "./caseStudyData";

function ChallengeCard({ item, raised, className = "" }) {
  const Icon = item.icon;

  return (
    <article
      className={`relative z-10 px-4 py-8 text-center lg:px-5 ${
        raised ? "bg-white shadow-[0_4px_54px_0_rgba(0,0,0,0.06)]" : ""
      } ${className}`}
    >
      <div className="mb-4 flex justify-center text-black">
        <Icon />
      </div>
      <h5 className="!font-[700] !text-[18px] xl:!text-[20px] !leading-snug">{item.title}</h5>
      <p className="mt-3 text-[16px] leading-relaxed text-[#6A6A6A]">{item.points[0]}</p>
    </article>
  );
}

export default function ElectricFreightChallenges() {
  const firstCards = caseStudiesData.slice(0, 3);
  const lastCards = caseStudiesData.slice(3);

  return (
    <section className="bg-[url('/images/feature-bg.webp')]">
      <style>{`
        .efmp-challenges-scroll {
          scroll-snap-type: x mandatory;
          scrollbar-width: thin;
          scrollbar-color: #c8c8c8 transparent;
        }
      `}</style>
      <div className="py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto">
        <h2 className="text-center">{challengesIntro.title}</h2>
        <p className="text-center mt-4 max-w-4xl mx-auto px-4 text-[#5F5F5F]">
          {challengesIntro.summary}
        </p>
        <p className="text-center mt-4 font-semibold">{challengesIntro.lead}</p>

        <div className="container mx-auto mt-8">
          <div className="efmp-challenges-scroll flex snap-x snap-mandatory overflow-x-auto px-2 pb-6 pt-4 lg:hidden">
            {caseStudiesData.map((item, index) => (
              <ChallengeCard
                key={item.title}
                item={item}
                raised={index === 1}
                className="w-[88vw] shrink-0 snap-start"
              />
            ))}
          </div>

          <div className="efmp-challenges-scroll hidden overflow-x-auto px-2 pb-6 pt-4 lg:block">
            <div className="flex w-[200%]">
              <div className="grid w-1/2 shrink-0 snap-start grid-cols-3">
                {firstCards.map((item, index) => (
                  <ChallengeCard key={item.title} item={item} raised={index === 1} />
                ))}
              </div>
              <div className="grid w-1/2 shrink-0 snap-start grid-cols-3">
                {lastCards.map((item) => (
                  <ChallengeCard key={item.title} item={item} raised={false} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
