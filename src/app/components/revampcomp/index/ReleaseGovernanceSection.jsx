import Link from "next/link";
import AOSWrapper from "../../AOSWrapper";
import { BtnArrow } from "../../icons/home";

const highlights = [
  {
    id: "reduce-deployment-risk",
    label: (<>Reduce <br />deployment risk</>),
    iconLabel: "Reduce deployment risk",
    icon: (
      <svg width="33" height="33" viewBox="0 0 29 19" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M28.6911 9.22256V17.4199C28.6911 17.6916 28.5832 17.9522 28.391 18.1444C28.1989 18.3366 27.9382 18.4445 27.6665 18.4445H19.4692C19.1974 18.4445 18.9368 18.3366 18.7446 18.1444C18.5525 17.9522 18.4445 17.6916 18.4445 17.4199C18.4445 17.1481 18.5525 16.8875 18.7446 16.6953C18.9368 16.5032 19.1974 16.3952 19.4692 16.3952H25.1932L15.3705 6.57254L10.9722 10.9722C10.8771 11.0675 10.764 11.1431 10.6396 11.1947C10.5152 11.2463 10.3819 11.2729 10.2472 11.2729C10.1126 11.2729 9.9792 11.2463 9.8548 11.1947C9.7304 11.1431 9.6174 11.0675 9.52226 10.9722L0.300292 1.75023C0.108018 1.55796 0 1.29718 0 1.02526C0 0.753345 0.108018 0.492565 0.300292 0.300292C0.492566 0.108018 0.753345 0 1.02526 0C1.29718 0 1.55796 0.108018 1.75023 0.300292L10.2472 8.7986L14.6456 4.39894C14.7407 4.30367 14.8537 4.22808 14.9781 4.17651C15.1025 4.12494 15.2359 4.0984 15.3705 4.0984C15.5052 4.0984 15.6385 4.12494 15.7629 4.17651C15.8873 4.22808 16.0003 4.30367 16.0955 4.39894L26.6418 14.9466V9.22256C26.6418 8.9508 26.7498 8.69018 26.9419 8.49801C27.1341 8.30585 27.3947 8.1979 27.6665 8.1979C27.9382 8.1979 28.1989 8.30585 28.391 8.49801C28.5832 8.69018 28.6911 8.9508 28.6911 9.22256Z" fill="white" />
      </svg>

    ),
  },
  {
    id: "improve-release-confidence",
    label: (<>Improve <br />release confidence</>),
    iconLabel: "Improve release confidence",
    icon: (
      <svg width="33" height="33" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.52539 29.9714H11.2713V21.5963H4.52539V29.9714ZM6.06238 23.1333H9.73426V28.4344H6.06238V23.1333ZM21.5179 12.0398V29.9714H28.2637V12.0398H21.5179ZM26.7267 28.4344H23.0549V13.5768H26.7267V28.4344ZM13.0219 29.9714H19.7672V16.597H13.0219V29.9714ZM14.5589 18.134H18.2302V28.4344H14.5589V18.134ZM6.19661 19.4635L24.1221 7.25307V9.63131H25.659V4.56128H20.5895V6.09827H23.0866L5.33077 18.1929L6.19661 19.4635Z" fill="white" />
      </svg>


    ),
  },
  {
    id: "accelerate-enterprise-delivery",
    label: (<>Accelerate <br /> enterprise delivery</>),
    iconLabel: "Accelerate enterprise delivery",
    icon: (
      <svg width="33" height="33" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_218_115)">
          <path d="M26.7109 8.06784C26.6523 6.99248 25.797 6.13734 24.7217 6.07865C22.5518 5.9601 18.3058 6.07542 14.2457 8.17544C12.1759 9.24604 9.98688 11.0612 8.23996 13.1554C8.21844 13.1812 8.1975 13.2072 8.17614 13.233L4.21161 13.5393C3.55904 13.5897 2.97779 13.9318 2.61687 14.4777L-0.0878749 18.5687C-0.361606 18.9827 -0.405122 19.5008 -0.204357 19.9546C-0.00354016 20.4085 0.409092 20.7248 0.899503 20.8008L4.23964 21.3181C4.22785 21.383 4.216 21.4479 4.20516 21.5128C4.09397 22.178 4.31435 22.8619 4.79477 23.3422L9.4473 27.9948C9.8456 28.3931 10.3838 28.6127 10.9353 28.6127C11.0497 28.6127 11.1639 28.6032 11.2768 28.5844C11.3417 28.5735 11.4066 28.5617 11.4715 28.5499L11.9888 31.8901C12.0648 32.3805 12.3811 32.7932 12.8349 32.9939C13.0199 33.0761 13.22 33.1186 13.4224 33.1187C13.7065 33.1185 13.9842 33.0346 14.2209 32.8775L18.3119 30.1727C18.8578 29.8117 19.1998 29.2305 19.2501 28.578L19.5564 24.6135C19.5822 24.5921 19.6082 24.5712 19.634 24.5497C21.7283 22.8027 23.5435 20.6137 24.6141 18.5439C26.7142 14.4836 26.8293 10.2375 26.7109 8.06784ZM17.4371 28.8495L13.5238 31.4368L13.0196 28.1816C14.6735 27.6953 16.3096 26.9164 17.8682 25.8731L17.6688 28.4557C17.6629 28.5347 17.639 28.6113 17.5988 28.6796C17.5586 28.7479 17.5033 28.806 17.4371 28.8495ZM10.5689 26.8732L5.91634 22.2206C5.79764 22.1018 5.74275 21.935 5.76967 21.7743C5.90799 20.9472 6.12292 20.1599 6.38899 19.4181L13.3699 26.3991C12.4791 26.7182 11.6811 26.9085 11.0152 27.0199C10.8542 27.0466 10.6876 26.9919 10.5689 26.8732ZM4.33381 15.1208L6.91641 14.9213C5.87298 16.48 5.09414 18.1161 4.60786 19.77L1.35269 19.2659L3.94005 15.3525C3.98353 15.2863 4.04165 15.231 4.10993 15.1908C4.17821 15.1506 4.2548 15.1267 4.33381 15.1208ZM18.6181 23.3315C17.3368 24.4002 16.093 25.1733 14.9466 25.7326L7.05663 17.8426C7.78937 16.3461 8.68363 15.0999 9.45803 14.1715C11.0747 12.2334 13.0853 10.5615 14.9745 9.58433C18.7008 7.6569 22.6267 7.5531 24.6353 7.66245C24.7636 7.66929 24.8847 7.7233 24.9755 7.8141C25.0663 7.9049 25.1203 8.02607 25.1271 8.15429C25.2366 10.1629 25.1326 14.0888 23.2052 17.8151C22.2281 19.7042 20.5562 21.7148 18.6181 23.3315Z" fill="white" />
          <path d="M18.2151 18.5378C19.2304 18.5377 20.2461 18.1512 21.0191 17.3782C21.7681 16.6292 22.1805 15.6334 22.1805 14.5742C22.1805 13.515 21.768 12.5192 21.0191 11.7702C19.4729 10.224 16.9571 10.2241 15.4111 11.7702C14.6621 12.5192 14.2496 13.515 14.2496 14.5742C14.2496 15.6334 14.6621 16.6292 15.4111 17.3782C16.1842 18.1513 17.1994 18.5379 18.2151 18.5378ZM16.5326 12.8918C16.9964 12.4279 17.6057 12.196 18.215 12.196C18.8243 12.196 19.4336 12.4279 19.8974 12.8918C20.3468 13.3412 20.5942 13.9386 20.5942 14.5741C20.5942 15.2096 20.3468 15.8072 19.8974 16.2566C18.9697 17.1842 17.4602 17.1842 16.5325 16.2566C16.0832 15.8072 15.8357 15.2097 15.8357 14.5742C15.8357 13.9387 16.0832 13.3412 16.5326 12.8918ZM0.479904 28.3563C0.68289 28.3563 0.885875 28.2789 1.04069 28.124L3.63011 25.5346C3.93985 25.2248 3.93985 24.7227 3.63011 24.4129C3.32043 24.1032 2.81823 24.1032 2.50849 24.4129L-0.0808823 27.0023C-0.390621 27.3121 -0.390621 27.8142 -0.0808823 28.124C-0.00732788 28.1977 0.0800818 28.2562 0.176321 28.2961C0.272561 28.336 0.375733 28.3564 0.479904 28.3563ZM6.00317 26.786C5.69349 26.4762 5.19129 26.4762 4.88155 26.786L-0.0967975 31.7644C-0.406536 32.0741 -0.406536 32.5763 -0.0967975 32.886C0.0580719 33.0409 0.261004 33.1183 0.463989 33.1183C0.666974 33.1183 0.86996 33.0409 1.02478 32.886L6.00312 27.9076C6.31291 27.5979 6.31291 27.0957 6.00317 26.786ZM7.25461 29.159L4.66518 31.7485C4.35545 32.0582 4.35545 32.5604 4.66518 32.8701C4.82005 33.025 5.02304 33.1024 5.22597 33.1024C5.4289 33.1024 5.63194 33.025 5.78676 32.8701L8.37618 30.2807C8.68592 29.9709 8.68592 29.4688 8.37618 29.159C8.06649 28.8493 7.56429 28.8493 7.25461 29.159Z" fill="white" />
        </g>
        <defs>
          <clipPath id="clip0_218_115">
            <rect width="32.7892" height="32.7892" fill="white" />
          </clipPath>
        </defs>
      </svg>

    ),
  },

];

const metrics = [
  {
    value: "92%",
    title: "Release Confidence",
    description:
      "Confidence score generated from test coverage, code quality signals, and dependency stability before deployment.",
  },
  {
    value: "Low",
    title: "Deployment Risk",
    description:
      "Risk classification based on infrastructure health, recent change velocity, rollback coverage, and release readiness.",
  },
  {
    value: "Ship",
    title: "Release Recommendation",
    description:
      "A go/no-go recommendation supported by engineering intelligence, not gut feel.",
  },
];

const ReleaseGovernanceSection = () => {
  return (
    <section
      data-scroll-section
      aria-label="Release governance and delivery intelligence"
      className="relative z-[1] isolate overflow-hidden bg-[url('/revamp/releasebg.webp')]  bg-cover bg-no-repeat  image-blur  bg before:content-[''] before:absolute before:w-[40%] before:ml-auto before:inset-0
      before:bg-[rgba(0,0,0,0.51)] before:backdrop-blur-[17.5px] image-blur"
    >
      {/* overflow-hidden on this node clips backdrop-filter bleed */}
      <div
        aria-hidden
        className="w-full pointer-events-none absolute inset-y-0 right-0 z-0 xl:w-[44%] overflow-hidden bg-[rgba(0,0,0,0.51)] backdrop-blur-[17.5px]"
      />
      <div className="container relative z-10 mx-auto 2xl:px-12 md:px-12 px-4 py-20">
        <AOSWrapper>
          <div className="grid grid-cols-12 items-center gap-10 lg:gap-8 xl:gap-12">
            <div className="col-span-12 lg:col-span-6">
              <h2
                data-aos="fade-up"
                className="sm:max-w-[520px] max-w-[360px] text-[28px] font-semibold  tracking-tight text-white sm:text-[34px] lg:text-[38px] xl:text-[42px] !leading-tight"
              >
               We Don't Just Deploy Software. We Govern How It Releases.
              </h2>
              <p
                data-aos="fade-up"
                data-aos-delay="80"
                className="mt-5 sm:max-w-[480px] max-w-[360px] text-white sm:text-sm"
              >
                Every Seasia engagement generates release intelligence that helps
                decision-makers move from developer updates to data-backed
                go/no-go decisions.
              </p>

              <div
                data-aos="fade-up"
                data-aos-delay="140"
                className="mt-5"
              >

                <Link href="/contact" className="btn btn-outline text-white 2xl:px-5 px-2 2xl:text-lg text-sm">

                  See How Governance Works
                  <BtnArrow className="h-[24px] w-[24px] text-white" />
                </Link>
              </div>

              <ul
                data-aos="fade-up"
                data-aos-delay="200"
                className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 sm:mt-12 w-full sm:max-w-[480px] max-w-[360px]"
              >
                {highlights.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-col sm:flex-col gap-2.5 rounded-md w-full border border-white/30 bg-black/80 px-3 py-4"
                  >
                    <span
                      className="text-white"
                      role="img"
                      aria-label={item.iconLabel}
                    >
                      {item.icon}
                    </span>
                    <span className="text-md font-medium italic leading-tight text-white sm:text-sm">
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-12 h-full gap-5 lg:col-span-6 lg:pl-6 xl:pl-10 ">
              <ul className="flex h-full flex-col justify-between gap-8">
                {metrics.map((metric, index) => (
                  <li
                    key={metric.title}
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                    className="flex items-stretch gap-4 sm:gap-5"
                  >
                    <div className="flex h-[84px] w-[84px] self-center  shrink-0 items-center justify-center rounded bg-[#337BFF] text-xl font-bold text-white sm:h-[92px] sm:w-[92px] sm:text-[20px]">
                      {metric.value}
                    </div>

                    <div className="flex min-w-0 flex-1 border-l border-white/40 pl-4 sm:pl-5 2xl:py-2.5 py-0">
                      <div>
                        <h5 className="text-lg font-bold text-white sm:text-xl">
                          {metric.title}
                        </h5>

                        <p className="mt-2 !text-[14px] leading-[1.65] text-white/80 !text-[16px] 2xl:!text-[18px] w-[80%]">
                          {metric.description}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </AOSWrapper>
      </div>
    </section>
  );
};

export default ReleaseGovernanceSection;
