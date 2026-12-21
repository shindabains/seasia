import * as style from "../components/primitives/common";
import { chipsData, chipsIntro } from "./caseStudyData";

export default function ElectricFreightOutcomes() {
  return (
    <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/section-bg.png')] bg-no-repeat bg-cover bg-fixed py-20 px-3">
      <div className="container mx-auto">
        <div className={`${style.grid.base} items-start`}>
          <div className={`${style.grid.span(5)} text-white self-stretch`}>
            <div className="sticky top-[200px] max-w-[80%]">
              <h2>{chipsIntro.title}</h2>
              <p>{chipsIntro.paragraph}</p>
            </div>
          </div>
          <div className={`${style.grid.span(7)} text-white`}>
            <ul className="mt-10 xl:mt-0">
              {chipsData.map((item, index) => {
                const isFirst = index === 0;
                const isLast = index === chipsData.length - 1;
                return (
                  <li
                    key={item.title}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "42px minmax(0, 1fr)",
                      columnGap: "22px",
                    }}
                  >
                    <div style={{ position: "relative", width: "42px" }}>
                      <span
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          left: "50%",
                          width: "1px",
                          background: "#337BFF",
                          transform: "translateX(-50%)",
                          top: isFirst ? "21px" : 0,
                          bottom: isLast ? "calc(100% - 21px)" : 0,
                        }}
                      />
                      <span
                        style={{
                          position: "relative",
                          zIndex: 1,
                          display: "flex",
                          height: "42px",
                          width: "42px",
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: "9999px",
                          background: "#337BFF",
                          color: "#ffffff",
                          fontSize: "16px",
                          fontWeight: 600,
                          lineHeight: 1,
                        }}
                      >
                        {index + 1}
                      </span>
                    </div>
                    <div
                      style={{
                        borderBottom: isLast ? "none" : "1px solid #434343",
                        paddingBottom: isLast ? 0 : "28px",
                        marginBottom: isLast ? 0 : "28px",
                      }}
                    >
                      <h4 style={{ margin: 0, lineHeight: "42px" }}>{item.title}</h4>
                      {item.description ? (
                        <p style={{ margin: "8px 0 0", color: "#C9C9C9" }}>{item.description}</p>
                      ) : null}
                      {Array.isArray(item.lists) && item.lists.length > 0 ? (
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-white/90">
                          {item.lists.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
