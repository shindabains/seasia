import * as style from "../components/primitives/common";
import { solutionContent } from "./caseStudyData";

const remainder = solutionContent.items.length % 3;
const lastRowStart =
  remainder === 0
    ? solutionContent.items.length - 3
    : solutionContent.items.length - remainder;

export default function ElectricFreightSolution() {
  return (
    <section className="efmp-solution bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
      <style>{`
        .efmp-solution .efmp-solution-last {
          padding: 50px 34px;
        }
        @media (min-width: 1280px) {
          .efmp-solution .efmp-solution-last {
            grid-column: 5 / span 4;
            border-left: 1px solid #434343;
            border-right: 1px solid #434343;
          }
        }
      `}</style>
      <div className="container mx-auto">
        <div className="backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
          <h2 className="text-center text-white">{solutionContent.title}</h2>
          <p className="text-center text-white sm:mx-auto max-w-6xl">
            {solutionContent.summary}
          </p>
          <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
            {solutionContent.items.map((item, index) => {
              const inLastRow = index >= lastRowStart;
              const isCenteredLast = inLastRow && remainder === 1;
              return (
                <div
                  key={item.title}
                  className={`${style.grid.span(4)} efmp-item text-white ${
                    isCenteredLast ? "efmp-solution-last" : "legacy-item"
                  } ${inLastRow ? "" : "border-b border-[#434343]"}`}
                >
                  <img src={item.icon} alt="" width={60} height={60} className="mb-4 h-[60px] w-[60px]" />
                  <h5 className="mb-3 !font-[700] text-white">{item.title}</h5>
                  <p className="text-white">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
