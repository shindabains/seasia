"use client";

import dynamic from "next/dynamic";

const SkillMatrixClient = dynamic(
  () => import("./SkillMatrixClient"),
  { ssr: false, loading: () => null }
);

export default function SkillMatrixPage() {
  return <SkillMatrixClient />;
}
