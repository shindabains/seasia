
"use client";
import { useMediaQuery } from "react-responsive";
import { LazyMotion, domAnimation, m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Scaled from "./Scaled";
import { BtnArrowBlue } from "./icons/home";
import { useRef } from "react";
import BoxReveal from "../components/BoxReveal"
import AnimatedBorderButton from "./ui/AnimatedBorderButton";
const IndexBanner = () => {
    const ref = useRef(null);
    const reduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });
    const y = useTransform(scrollYProgress, [0, 1], [-50, 0]);

    const isSmall = useMediaQuery({ maxWidth: 768 });
    return (
        <LazyMotion features={domAnimation}>

            <h1 className="sr-only hidden">
                Enterprise AI Solutions, Engineered for Impact
            </h1>
<m.div
  initial={{ opacity: 0, x: isSmall ? 20 : 100, y: isSmall ? 40 : 0 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{
    duration: 0.55,
    ease: "easeOut",
    delay: reduceMotion ? 0 : 0.2,
  }}
  className="
    hidden lg:block absolute
    2xl:bottom-10 2xl:right-10
    bottom-5 right-8
    z-20 p-3 2xl:p-7
    bg-[#FFFFFF98]
    min-h-[96px]
    max-w-[250px] 2xl:max-w-[340px]
    shadow-sm
    backdrop-blur-[35px]
    border-[12px] border-[#337BFF1A]
  "
>
  <div className="2xl:text-lg 2xl:leading-snug text-[#242424]">
    <span>
      For 25+ years, we have shipped enterprise software across every layer of
      the stack. Now, that depth powers AI-native Pods: domain-expert teams
      structured around governance, intelligence, and outcomes from day one.
    </span>
  </div>

</m.div>
            <div ref={ref} className="container mx-auto 2xl:px-12 md:px-12 px-4">
                {/* Fixed min-height + no AOS above the fold: avoids CLS and AOS layout thrash on LCP */}
                <div className="min-h-[280px] sm:min-h-[320px] lg:h-[400px] w-[70%] max-w-[920px] text-center text-left px-2">
                    <Scaled />
                    <BoxReveal boxColor="#4284F4" duration={0.5}>
                        <div className="text-[32px] xl:text-[52px] 2xl:text-[72px] font-black 2xl:leading-[90px] leading-tight mb-4 2xl:mb-8">
                            <span className="text-primary"> AI-Native </span>
                            <br />
                           Engineering for
                            <br /> Enterprise Transformation
                        </div>
                    </BoxReveal>


                    <div className="mt-6 w-fit min-h-[68px] flex flex-col sm:flex-row gap-4">
                        
                        
                         <AnimatedBorderButton
                            href="/contact"
                            text="Talk to an Expert"
                            icon={<BtnArrowBlue />}
                            strokeColor="black"
                            duration={3}
                            className="bg-white rounded-full scale-[.95] sm:scale-[1]"
                        />
                    </div>
                </div>
            </div>
        </LazyMotion>
    );
}

export default IndexBanner;