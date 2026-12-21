import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { manufacturingSteps } from "@/lib/site";

export function ManufacturingProcess() {
  return (
    <section id="process" className="bg-background py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Production"
          title="Our Manufacturing"
          accent="Process"
          description="Every stage is handled by our own workshop team, from chassis inspection to final handover."
        />

        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {manufacturingSteps.map((step, index) => (
            <li
              key={step.title}
              className="group relative rounded-[1.75rem] border border-line bg-white/[0.02] p-6 transition hover:border-brand/50 hover:bg-white/[0.04] sm:p-7"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand/15 font-mono text-sm text-brand-bright transition group-hover:bg-brand group-hover:text-white">
                0{index + 1}
              </span>
              <h3 className="mt-6 text-xl tracking-tight text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
