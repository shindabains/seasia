import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import PlatooningHero from "./PlatooningHero";
import PlatooningOverview from "./PlatooningOverview";
import PlatooningChallenges from "./PlatooningChallenges";
import PlatooningSolution from "./PlatooningSolution";
import PlatooningTechStack from "./PlatooningTechStack";
import PlatooningOutcomes from "./PlatooningOutcomes";
import PlatooningCta from "./PlatooningCta";

export default function AutonomousTruckPlatooningPlatformCaseStudy() {
  return (
    <main>
      <PlatooningHero />
      <PlatooningOverview />
      <PlatooningChallenges />
      <PlatooningSolution />
      <PlatooningTechStack />
      <PlatooningOutcomes />
      <PlatooningCta />
      <section className="cotainer mx-auto">
        <WhatTheySay />
      </section>
      <section className="container mx-auto">
        <InsightsResources />
      </section>
    </main>
  );
}
