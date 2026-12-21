import Image from "next/image";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ESTABLISHED_YEAR } from "@/lib/site";

export function AboutSection() {
  return (
    <section id="about" className="bg-background py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="About us"
          title="A Legacy of"
          accent="Bus Body Manufacturing"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="relative min-h-[18rem] lg:col-span-7">
            <Image
              src="/images/about/welding-steel-frame.jpg"
              alt="Welder fabricating a steel frame in the workshop"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="rounded-[2rem] border border-white/10 object-cover"
            />
            <div className="absolute bottom-5 left-5 rounded-xl bg-gold px-5 py-3 text-background shadow-lg">
              <p className="font-serif text-xl leading-snug">
                Since {ESTABLISHED_YEAR}
              </p>
            </div>
          </div>

          <article className="rounded-[2rem] border border-line bg-white/[0.02] p-8 sm:p-10 lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.18em] text-gold uppercase">
              01 / Who we are
            </p>
            <h3 className="mt-5 text-3xl tracking-tight text-ink">
              Who We Are
            </h3>
            <p className="mt-5 text-base leading-7 text-muted">
              Imran Brothers Bus Body Makers is a Lahore-based bus body
              manufacturing company with manufacturing experience dating back
              to {ESTABLISHED_YEAR}.
            </p>
            <p className="mt-4 text-base leading-7 text-muted">
              Our company specializes in the design, fabrication, assembly and
              finishing of bus bodies for a wide range of transportation
              applications.
            </p>
            <p className="mt-4 text-base leading-7 text-muted">
              Every transport business has different requirements, so we offer
              customized bus body solutions based on passenger capacity,
              vehicle chassis, route conditions, comfort requirements and
              customer preferences.
            </p>
          </article>

          <article className="relative isolate overflow-hidden rounded-[2rem] border border-brand/30 bg-linear-to-br from-brand/25 via-panel to-panel p-8 sm:p-10 lg:col-span-5">
            <div
              aria-hidden
              className="absolute -right-24 -bottom-24 -z-10 h-72 w-72 rounded-full bg-brand/40 blur-[90px]"
            />
            <p className="font-mono text-xs tracking-[0.18em] text-gold uppercase">
              02 / What we do
            </p>
            <h3 className="mt-5 text-3xl tracking-tight text-white">
              Our Manufacturing Capabilities
            </h3>
            <p className="mt-5 text-base leading-7 text-white/65">
              Our workshop supports multiple stages of bus body production,
              including structural fabrication, body frame assembly, exterior
              panelling, painting, interior fitting, seating installation,
              electrical work and final inspection. We work with transport
              operators, private companies, institutions and fleet owners to
              develop bus bodies according to their requirements.
            </p>
          </article>

          <div className="relative min-h-[18rem] lg:col-span-7">
            <Image
              src="/images/about/cutting-steel-tubes.jpg"
              alt="Steel tubes being cut for a bus body frame"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="rounded-[2rem] border border-white/10 object-cover"
            />
          </div>

          {[
            {
              label: "03 / Mission",
              title: "Our Mission",
              text: "To manufacture dependable, high-quality bus bodies that provide value, durability and comfort for our customers.",
            },
            {
              label: "04 / Vision",
              title: "Our Vision",
              text: "To become a trusted bus body manufacturing brand in Pakistan and expand our presence in domestic and international markets.",
            },
          ].map((card) => (
            <article
              key={card.title}
              className="rounded-[2rem] border border-line bg-white/[0.02] p-8 sm:p-10 lg:col-span-6"
            >
              <p className="font-mono text-xs tracking-[0.18em] text-gold uppercase">
                {card.label}
              </p>
              <h3 className="mt-5 text-3xl tracking-tight text-ink">
                {card.title}
              </h3>
              <p className="mt-5 text-base leading-7 text-muted">{card.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
