import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { BusVisual } from "@/components/HeroVisuals";
import { ArrowRight, PhoneIcon } from "@/components/icons";
import { InfoTabs } from "@/components/InfoTabs";
import { PageHeader } from "@/components/PageHeader";
import { ProductGallery } from "@/components/ProductGallery";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getProduct, productHref } from "@/lib/products";
import {
  type Project,
  projectNumber,
  projects,
  similarBusHref,
} from "@/lib/projects";
import { manufacturingSteps, primaryPhone, site } from "@/lib/site";

/** Hero tag positions over the wireframe bus. */
const TAG_POSITIONS = [
  "left-[8%] top-[8%]",
  "right-[6%] top-[22%]",
  "bottom-[6%] right-[10%]",
];

/** Detail page for one completed project, in the bus detail page style. */
export function ProjectDetail({ project }: { project: Project }) {
  const busType = getProduct(project.category);
  const number = projectNumber(project);
  const others = projects.filter((item) => item !== project).slice(0, 3);
  const client = project.specs.find((spec) => spec.label === "Client");
  const facts = project.specs.filter((spec) => spec !== client).slice(0, 4);

  return (
    <>
      <PageHeader
        crumb={project.title}
        trail={[{ label: "Projects", href: "/#work" }]}
        title={project.title}
        description={project.description}
        visual={
          <BusVisual
            tags={project.specs.slice(0, 3).map((spec, index) => ({
              label: spec.label.replace(/^./, (c) => c.toUpperCase()),
              detail: spec.value,
              className: TAG_POSITIONS[index],
            }))}
          />
        }
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href={similarBusHref(project)} className="group">
            Request a Similar Bus
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Button>
          <WhatsAppButton />
        </div>
      </PageHeader>

      {/* Gallery and project information */}
      <section className="border-y border-white/5 bg-surface/40 py-20 sm:py-28">
        <Container className="grid items-start gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <ProductGallery
            name={project.title}
            images={project.images}
            className="lg:sticky lg:top-28"
          />

          <div className="min-w-0">
            {/* Title block */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-brand/40 bg-brand/15 px-3 py-1 font-mono text-[11px] tracking-wide text-brand-bright uppercase">
                {number}
              </span>
              {busType ? (
                <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] tracking-wide text-white/70 uppercase">
                  {busType.shortName}
                </span>
              ) : null}
            </div>
            <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
              {project.title}
            </h2>
            <p className="mt-2 text-sm text-muted">
              {client ? `For ${client.value} · ` : `${project.name} · `}
              Built by{" "}
              <Link
                href="/about"
                className="text-brand-bright underline-offset-4 hover:underline"
              >
                {site.name}
              </Link>
            </p>
            <p className="mt-5 text-base leading-7 text-ink/85">
              {project.description}
            </p>

            {/* Key facts */}
            <dl className="mt-7 grid grid-cols-2 gap-3">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl border border-line bg-white/[0.02] px-4 py-3.5"
                >
                  <dt className="font-mono text-[10px] tracking-[0.18em] text-gold uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Tabbed details */}
            <div className="mt-9">
              <InfoTabs
                tabs={[
                  {
                    label: "Project details",
                    content: (
                      <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white/[0.02]">
                        {project.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="grid gap-1 px-5 py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-6"
                          >
                            <dt className="font-mono text-[11px] tracking-[0.18em] text-gold uppercase sm:pt-0.5">
                              {spec.label}
                            </dt>
                            <dd className="text-sm text-ink">{spec.value}</dd>
                          </div>
                        ))}
                      </dl>
                    ),
                  },
                  {
                    label: "Build process",
                    content: (
                      <ol className="relative space-y-5 border-l border-line pl-6">
                        {manufacturingSteps.map((step, index) => (
                          <li key={step.title} className="relative">
                            <span className="absolute top-0.5 -left-[2.15rem] grid h-5 w-5 place-items-center rounded-full border border-brand/50 bg-background font-mono text-[10px] text-brand-bright">
                              {index + 1}
                            </span>
                            <p className="text-sm font-medium text-ink">
                              {step.title}
                            </p>
                            <p className="mt-1 text-sm leading-6 text-muted">
                              {step.description}
                            </p>
                          </li>
                        ))}
                      </ol>
                    ),
                  },
                ]}
              />
            </div>

            {/* Similar bus box */}
            <div className="relative mt-9 overflow-hidden rounded-[1.75rem] border border-brand/30 bg-linear-to-br from-brand/20 via-panel to-panel p-6 sm:p-7">
              <div
                aria-hidden
                className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-brand/30 blur-3xl"
              />
              <div className="relative">
                <p className="font-mono text-[11px] tracking-[0.18em] text-gold uppercase">
                  Want one like this?
                </p>
                <p className="mt-1 font-serif text-2xl text-white">
                  Request a similar bus
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button href={similarBusHref(project)} className="group grow">
                    Request a Quotation
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </Button>
                  <WhatsAppButton className="grow" />
                </div>
                <a
                  href={primaryPhone.href}
                  className="mt-4 inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
                >
                  <PhoneIcon className="h-4 w-4 text-brand-bright" />
                  Or call {primaryPhone.display}
                </a>
              </div>
            </div>

            {busType ? (
              <div className="mt-8">
                <p className="text-sm text-muted">Bus type:</p>
                <Link
                  href={productHref(busType)}
                  className="mt-3 inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm text-ink transition hover:border-brand hover:text-brand-bright"
                >
                  {busType.name}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : null}
          </div>
        </Container>
      </section>

      {/* More projects */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Completed work"
              title="More"
              accent="projects"
            />
            <Button href="/#work" variant="outline" className="group">
              View all projects
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Button>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {others.map((item) => (
              <ProjectCard
                key={item.slug}
                project={item}
                index={projects.indexOf(item)}
              />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
