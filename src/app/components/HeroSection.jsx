"use client";

import Link from "next/link";
import * as Icons from "./icons";
import AOSWrapper from "./AOSWrapper";
import Image from "next/image";

function HeroGlow({ id, className, opacity = 0.4 }) {
  const filterId = `hero-glow-filter-${id}`;
  const paintId = `hero-glow-paint-${id}`;

  return (
    <svg
      aria-hidden="true"
      width="921"
      height="393"
      viewBox="0 0 921 393"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g filter={`url(#${filterId})`}>
        <ellipse cx="703.5" cy="378.5" rx="479.5" ry="154.5" fill={`url(#${paintId})`} fillOpacity={opacity} />
      </g>
      <defs>
        <filter id={filterId} x="0" y="0" width="1407" height="757" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feGaussianBlur stdDeviation="112" result="effect1_foregroundBlur" />
        </filter>
        <linearGradient id={paintId} x1="224" y1="378.5" x2="1183" y2="378.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5DC6FC" />
          <stop offset="1" stopColor="#9FAFEA" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function HeroSection({
  imageSrc,
  title,
  paragraph,
  buttonText,
  buttonLink,
  item,
  paragraph1,
  paddingY = "143.5px",
  blurEffect = "sm:backdrop-blur-[35px] bg-white/10",
  imageClass = "object-cover",
  unoptimized = false,
  split = false,
  imageBleed = false,
  eyebrow,
  secondaryButtonText,
  secondaryButtonLink,
}) {
  const copy = (
    <div className="sm:max-w-5xl !leading-tight">
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-primary" data-aos="fade-up" data-aos-duration="800">
          {eyebrow}
        </p>
      ) : null}
      <h1
        data-aos="fade-up"
        data-aos-delay="100"
        data-aos-duration="800"
        dangerouslySetInnerHTML={{ __html: title }}
        className="!leading-tight"
      ></h1>

      <p className="mt-4" data-aos="fade-up" data-aos-delay="300" data-aos-duration="800">
        {paragraph}
      </p>

      <p className="mt-2" data-aos="fade-up" data-aos-delay="500" data-aos-duration="800">
        <span className="font-bold">{item}</span> {paragraph1}
      </p>

      <div className={`mt-5 ${secondaryButtonText && secondaryButtonLink ? "flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap" : ""}`} data-aos="zoom-in" data-aos-delay="500" data-aos-duration="800">
        <Link href={buttonLink} className="btn bg-white btn-outline">
          {buttonText}
          <span className="text-primary">
            <Icons.BtnArrow />
          </span>
        </Link>
        {secondaryButtonText && secondaryButtonLink ? (
          <Link href={secondaryButtonLink} className="btn h-auto whitespace-normal border-[#337BFF] bg-transparent btn-outline text-left text-[#141414]">
            {secondaryButtonText}
            <span className="text-primary">
              <Icons.BtnArrow />
            </span>
          </Link>
        ) : null}
      </div>
    </div>
  );

  if (split) {
    return (
      <AOSWrapper>
        <div className="relative overflow-hidden lg:flex lg:h-[calc(100vh-88px)] lg:items-stretch">
          <div
            className={`relative hidden lg:block lg:h-full lg:w-[24%] lg:shrink-0 ${imageBleed ? "overflow-visible" : "overflow-hidden"}`}
            data-aos="fade-right"
            data-aos-duration="800"
            data-aos-delay="0"
          >
            {imageBleed ? (
              <div className="absolute inset-y-0 left-0 w-[120%]">
                <Image
                  src={imageSrc}
                  alt="heroImg"
                  fill
                  sizes="40vw"
                  className={imageClass}
                  priority
                  unoptimized={unoptimized}
                />
              </div>
            ) : (
              <Image
                src={imageSrc}
                alt="heroImg"
                fill
                sizes="28vw"
                className={imageClass}
                priority
                unoptimized={unoptimized}
              />
            )}
          </div>

          <div
            className={`relative z-30 flex min-w-0 items-center lg:h-full lg:w-[76%] ${paddingY} px-8 lg:px-12 xl:px-16 bg-gradient-to-l from-white to-white/[0.88]`}
            data-aos="fade-left"
            data-aos-duration="600"
            data-aos-delay="50"
          >
            {imageBleed && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,#fff_20%)]"
              />
            )}
            <div className={imageBleed ? "relative z-10" : undefined}>{copy}</div>
          </div>
          <HeroGlow
            id="left"
            opacity={0.6}
            className="pointer-events-none absolute bottom-0 left-0 z-[9999] h-auto w-[45%] scale-x-[-1] min-[1920px]:w-[min(921px,78%)]"
          />
          <HeroGlow
            id="right"
            className="pointer-events-none absolute bottom-0 right-0 z-[9999] h-auto w-[45%] min-[1920px]:w-[min(921px,78%)]"
          />
        </div>
      </AOSWrapper>
    );
  }

  return (
    <AOSWrapper>
      <div className="relative overflow-hidden lg:h-[calc(100vh-88px)] sm:backdrop-blur-[35px]">
        <div
          className="absolute top-0 left-0 -z-10 hidden lg:block lg:h-[calc(100vh-88px)] w-full"
          data-aos="fade-right"
          data-aos-duration="800"
          data-aos-delay="0"
        >
          <div className="relative lg:h-[calc(100vh-88px)] w-full">
            <Image
              src={imageSrc}
              alt="heroImg"
              fill
              className={imageClass}
              priority
              unoptimized={unoptimized}
            />
          </div>
        </div>


        {/* Text Section */}
        <div className="flex lg:justify-end justify-start lg:h-[calc(100vh-88px)]">
          <div
            className={`heroSectionWidth ${paddingY} lg:pl-[95px] pl-8 pe-8 lg:pe-0 flex justify-start items-center ${blurEffect}`}
            data-aos="fade-left"
            data-aos-duration="600"
            data-aos-delay="50"
          >
            {copy}
          </div>
        </div>
      </div>
    </AOSWrapper>
  );
}
