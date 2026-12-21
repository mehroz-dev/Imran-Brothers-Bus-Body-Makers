import { Container } from "@/components/Container";
import { ValueIcon } from "@/components/icons";
import { SectionHeading } from "@/components/SectionHeading";
import { coreValues } from "@/lib/site";

export function CoreValues() {
  return (
    <section
      id="values"
      className="border-y border-white/5 bg-surface/40 py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          eyebrow="Core values"
          title="Principles we"
          accent="build on."
        />

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {coreValues.map((value, index) => (
            <article
              key={value.title}
              className="group relative bg-background p-7 transition-colors duration-300 hover:bg-[#120a0a] sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-brand/15 text-brand-bright transition group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                  <ValueIcon index={index} className="h-6 w-6" />
                </span>
                <span className="font-mono text-xs text-white/30">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-7 text-2xl tracking-tight text-ink">
                {value.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
