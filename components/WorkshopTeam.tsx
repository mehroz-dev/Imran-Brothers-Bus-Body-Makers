import { Container } from "@/components/Container";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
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
          <MediaPlaceholder className="aspect-[4/3] w-full" />
        </div>
      </Container>
    </section>
  );
}
