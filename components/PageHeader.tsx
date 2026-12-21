import Link from "next/link";
import { Container } from "@/components/Container";
import { PlexusBackdrop } from "@/components/PlexusBackdrop";

/**
 * Hero for inner pages, laid out like the home hero: breadcrumb, title and
 * intro on the left, a page-specific visual on the right, over the same
 * plexus backdrop.
 */
export function PageHeader({
  crumb,
  trail = [],
  title,
  highlight,
  description,
  visual,
  children,
}: {
  crumb: string;
  /** Linked crumbs between Home and the current page. */
  trail?: { label: string; href: string }[];
  title: string;
  /** Trailing phrase rendered in the accent gradient after the title. */
  highlight?: string;
  description: string;
  /** Illustration shown on the right on large screens. */
  visual?: React.ReactNode;
  /** Extra content under the description, e.g. buttons. */
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <PlexusBackdrop seed={crumb.length * 7} />

      <Container className="grid items-center gap-12 pt-32 pb-16 sm:pt-40 sm:pb-20 lg:min-h-[46rem] lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pt-36 lg:pb-16">
        <div className="animate-hero-rise relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] tracking-wide text-white/55 uppercase backdrop-blur"
          >
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span aria-hidden className="text-white/25">
              /
            </span>
            {trail.map((item) => (
              <span key={item.href} className="flex items-center gap-2">
                <Link href={item.href} className="transition hover:text-white">
                  {item.label}
                </Link>
                <span aria-hidden className="text-white/25">
                  /
                </span>
              </span>
            ))}
            <span
              aria-current="page"
              className="flex items-center gap-2 text-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-bright" />
              {crumb}
            </span>
          </nav>

          <h1 className="mt-6 max-w-3xl font-serif text-[2.75rem] leading-[1.05] font-medium tracking-[-0.02em] text-white sm:text-6xl xl:text-7xl">
            {title}
            {highlight ? (
              <>
                {" "}
                <span className="bg-linear-to-r from-brand-bright via-[#ff5a5f] to-gold bg-clip-text text-transparent">
                  {highlight}
                </span>
              </>
            ) : null}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {description}
          </p>
          {children}
        </div>

        {visual ? (
          <div
            className="animate-hero-rise relative"
            style={{ animationDelay: "150ms" }}
          >
            {visual}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
