import * as style from "../components/primitives/common";
import FlexiCard from "../components/FlexiCard";
import { solutionContent } from "./caseStudyData";

const remainder = solutionContent.items.length % 3;
const lastRowStart =
  remainder === 0
    ? solutionContent.items.length - 3
    : solutionContent.items.length - remainder;

export default function SchoolMentalHealthSolution() {
  return (
    <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
      <div className="container mx-auto">
        <div className="backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
          <h2 className="text-center text-white">{solutionContent.title}</h2>
          <p className="text-center text-white sm:mx-auto max-w-6xl">
            {solutionContent.summary}
          </p>
          <div className={`${style.grid.base} smhp-solution-grid mt-1 xl:mt-20 legacy`}>
            {solutionContent.items.map((item, index) => {
              const inLastRow = index >= lastRowStart;
              const pairSide = inLastRow ? "" : "border-b border-[#434343]";
              return (
                <div
                  key={item.title}
                  className={`${style.grid.span(4)} text-white legacy-item ${pairSide}`}
                >
                  <FlexiCard
                    title={item.title}
                    description={item.description}
                    icon={
                      <img
                        src={item.icon}
                        alt=""
                        width={60}
                        height={60}
                      />
                    }
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
