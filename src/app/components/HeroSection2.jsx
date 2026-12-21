"use client";

import Link from "next/link";
import * as Icons from "./icons";
import AOSWrapper from "./AOSWrapper";

export default function HeroSection({
  imageSrc,
  title,
  paragraph,
  buttonText,
  buttonLink,
}) {
  return (
    <div>
      <div className="relative lg:h-[calc(100vh-88px)]">
        <div  className=" absolute top-0 left-0 -z-10  lg:h-[calc(100vh-88px)] hidden lg:block">
          <img src={imageSrc} alt="heroImg" className="lg:h-[calc(100vh-88px)] "/>
        </div>
        <div  className=" flex justify-end lg:h-[calc(100vh-88px)]">
          <div className="heroSectionWidth  2xl:py-7 py-16 pl-2 sm:pl-[95px] flex justify-start items-center backdrop-blur-[35px] bg-white/10 ">
            <div className="sm:max-w-5xl  ">
              <h1
                className="!leading-tight"
                dangerouslySetInnerHTML={{ __html: title }}
              ></h1>

              <p className="mt-4">{paragraph}</p>
              <div className="  mt-5">
                <Link href={buttonLink} className="btn bg-white  btn-outline">
                  {buttonText}
                  <span className="text-primary">
                    <Icons.BtnArrow />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
