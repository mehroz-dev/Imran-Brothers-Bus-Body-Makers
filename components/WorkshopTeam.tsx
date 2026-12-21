import { Container } from "@/components/Container";
import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/lib/site";

export function WorkshopTeam() {
  return (
    <section id="team" className="bg-background py-24 sm:py-32">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            eyebrow="Our people"
            title="Our Workshop"
            accent="Team"
            description={`${site.workforce} skilled employees across fabrication, panelling, painting, interior fitting and electrical work.`}
          />
          <div className="relative aspect-[4/3] w-full">
            <Image
              src="/images/about/workshop-welder.jpg"
              alt="Workshop team member welding"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="rounded-[1.75rem] border border-white/10 object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
