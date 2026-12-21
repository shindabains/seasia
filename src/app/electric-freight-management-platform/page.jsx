import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import ElectricFreightHero from "./ElectricFreightHero";
import ElectricFreightOverview from "./ElectricFreightOverview";
import ElectricFreightChallenges from "./ElectricFreightChallenges";
import ElectricFreightSolution from "./ElectricFreightSolution";
import ElectricFreightTechStack from "./ElectricFreightTechStack";
import ElectricFreightOutcomes from "./ElectricFreightOutcomes";
import ElectricFreightCta from "./ElectricFreightCta";

export default function ElectricFreightManagementPlatformCaseStudy() {
  return (
    <main>
      <ElectricFreightHero />
      <ElectricFreightOverview />
      <ElectricFreightChallenges />
      <ElectricFreightSolution />
      <ElectricFreightTechStack />
      <ElectricFreightOutcomes />
      <ElectricFreightCta />
      <section className="cotainer mx-auto">
        <WhatTheySay />
      </section>
      <section className="container mx-auto">
        <InsightsResources />
      </section>
    </main>
  );
}
