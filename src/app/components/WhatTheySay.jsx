"use client";

import dynamic from "next/dynamic";
import InView from "./InView";

const WhatTheySayCarousel = dynamic(() => import("./WhatTheySayCarousel"), {
  ssr: false,
});

export default function WhatTheySay() {
  return (
    <InView
      rootMargin="600px 0px"
      placeholder={<div className="bg-[#1B1B1B] py-20" aria-hidden />}
    >
      <WhatTheySayCarousel />
    </InView>
  );
}

