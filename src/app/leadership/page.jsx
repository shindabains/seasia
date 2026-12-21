"use client";

import dynamic from "next/dynamic";

const LeadershipClient = dynamic(() => import("./LeadershipClient"), {
  ssr: false,
  loading: () => null,
});

export default function LeadershipPage() {
  return <LeadershipClient />;
}
