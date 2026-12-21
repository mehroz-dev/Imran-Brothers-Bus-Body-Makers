import { BusWireframe } from "@/components/BusWireframe";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { ArrowRight } from "@/components/icons";
import { PlexusBackdrop } from "@/components/PlexusBackdrop";
import { ESTABLISHED_YEAR, GROUP_NAME } from "@/lib/site";

const specTags = [
  {
    label: "Steel cage frame",
    detail: "Jig-aligned & welded",
    className: "left-[8%] top-[8%]",
  },
  {
    label: "Roof-mount AC",
    detail: "Sized for full loads",
    className: "right-[6%] top-[22%]",
  },
  {
    label: "Built on your chassis",
    detail: "Coach · city · staff",
    className: "bottom-[6%] right-[10%]",
  },
];

/**
 * Home hero: copy on the left, the animated wireframe coach on the right,
 * over a dark plexus network.
 */
export function HomeHero() {
  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden">
      <PlexusBackdrop />

      <Container className="grid flex-1 items-center gap-10 pt-28 pb-20 sm:pt-32 lg:grid-cols-[1fr_1.25fr] lg:gap-4 lg:pt-[calc(4.5rem+2rem)]">
        <div className="animate-hero-rise relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] tracking-wide text-white/75 uppercase backdrop-blur">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-brand-bright" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-brand-bright" />
            </span>
            Bus body manufacturing since {ESTABLISHED_YEAR}
          </span>

          <h1 className="mt-6 font-serif text-[2.75rem] leading-[1.05] font-medium tracking-[-0.02em] text-white sm:text-6xl xl:text-7xl">
            Built for the Road.{" "}
            <span className="bg-linear-to-r from-brand-bright via-[#ff5a5f] to-gold bg-clip-text text-transparent">
              Designed for Your Business.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-7 text-muted sm:text-base sm:leading-7">
            Imran Brothers Bus Body Makers is a specialist bus body
            manufacturing company based in Lahore, Pakistan. We manufacture
            durable, modern and customized bus bodies for transport companies,
            schools, factories, tourism operators and fleet owners.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/products" className="group">
              Explore Our Buses
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Button>
            <Button href="/contact#quote-form" variant="outline">
              Request a Quotation
            </Button>
          </div>

          <p className="mt-5 font-mono text-[11px] tracking-[0.18em] text-white/45 uppercase">
            A {GROUP_NAME} company
          </p>

        </div>

        <div
          className="animate-hero-rise relative -mx-4 sm:mx-0 lg:-mr-16 2xl:-mr-24"
          style={{ animationDelay: "150ms" }}
        >
          <BusWireframe className="h-auto w-full drop-shadow-[0_0_40px_rgb(166_0_2/0.25)]" />

          {specTags.map((tag, index) => (
            <div
              key={tag.label}
              className={`liquid-glass animate-hero-rise absolute hidden overflow-hidden sm:block rounded-xl border border-white/10 px-3.5 py-2.5 ${tag.className}`}
              style={{ animationDelay: `${1400 + index * 180}ms` }}
            >
              <p className="relative flex items-center gap-2 text-xs font-medium text-white sm:text-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-bright shadow-[0_0_10px_2px_rgb(229_38_44/0.7)]" />
                {tag.label}
              </p>
              <p className="relative mt-0.5 pl-3.5 font-mono text-[10px] tracking-wide text-white/50 uppercase">
                {tag.detail}
              </p>
            </div>
          ))}
        </div>
      </Container>

      <a
        href="#intro"
        aria-label="Scroll to next section"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-white/40 uppercase transition hover:text-white lg:flex"
      >
        Scroll
        <span className="flex h-9 w-5 justify-center rounded-full border border-white/20 pt-1.5 transition group-hover:border-white/50">
          <span className="h-2 w-0.5 animate-bounce rounded-full bg-current" />
        </span>
      </a>
    </section>
  );
}
