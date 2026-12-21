import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { ArrowRight, ServiceIcon } from "@/components/icons";
import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/lib/site";

export function Services() {
  return (
    <section id="services" className="bg-background py-24 sm:py-32">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="What we build"
            title="Our"
            accent="Services"
          />
          <Button href="/products" variant="outline" className="group shrink-0">
            View all services
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Button>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Link
              key={service.title}
              href={service.href}
              className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white/[0.02] p-7 transition duration-300 hover:-translate-y-1 hover:border-brand/50 hover:bg-white/[0.04] hover:shadow-[0_24px_60px_-30px_rgb(166_0_2/0.8)]"
            >
              <div
                aria-hidden
                className="absolute -top-20 -right-20 h-44 w-44 rounded-full bg-brand/25 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100"
              />
              <div className="relative flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-brand/15 text-brand-bright transition group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                  <ServiceIcon index={index} />
                </span>
                <span className="font-mono text-xs text-white/30">
                  0{index + 1}
                </span>
              </div>
              <h3 className="relative mt-7 text-xl tracking-tight text-ink sm:text-2xl">
                {service.title}
              </h3>
              <p className="relative mt-3 flex-1 text-sm leading-6 text-muted">
                {service.description}
              </p>
              <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-bright">
                Learn more
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
