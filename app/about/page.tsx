import type { Metadata } from "next";
import { AboutSection } from "@/components/AboutSection";
import { CompanyStats } from "@/components/CompanyStats";
import { CoreValues } from "@/components/CoreValues";
import { GroupBanner } from "@/components/GroupBanner";
import { ORBIT_TAG_POSITIONS } from "@/components/GlassTag";
import { OrbitEmblem } from "@/components/HeroVisuals";
import { PageHeader } from "@/components/PageHeader";
import { WorkshopTeam } from "@/components/WorkshopTeam";
import { ESTABLISHED_YEAR, experienceYears, site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: `About Imran Brothers · Bus Body Fabrication Lahore Since ${ESTABLISHED_YEAR}`,
  },
  description:
    `Imran Brothers Bus Body Makers, Lahore: bus body design, fabrication, assembly and finishing since ${ESTABLISHED_YEAR}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumb="About"
        title="About Imran Brothers"
        highlight="Bus Body Makers"
        description={`A Lahore-based bus body manufacturer with experience dating back to ${ESTABLISHED_YEAR}.`}
        visual={
          <OrbitEmblem
            tags={[
              {
                label: site.workshop.label,
                detail: "Workshop",
                className: ORBIT_TAG_POSITIONS[0],
              },
              {
                label: `${experienceYears()} years`,
                detail: "Manufacturing experience",
                className: ORBIT_TAG_POSITIONS[1],
              },
              {
                label: `${site.workforce} employees`,
                detail: "Workshop team",
                className: ORBIT_TAG_POSITIONS[2],
              },
            ]}
          >
            <p className="font-mono text-[10px] tracking-[0.22em] text-gold uppercase sm:text-xs">
              Since
            </p>
            <p className="font-serif text-5xl leading-none text-white sm:text-6xl">
              {ESTABLISHED_YEAR}
            </p>
          </OrbitEmblem>
        }
      />
      <AboutSection />
      <CompanyStats variant="bar" />
      <WorkshopTeam />
      <CoreValues />
      <GroupBanner />
    </>
  );
}
