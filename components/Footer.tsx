import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { HideOnPaths } from "@/components/HideOnPaths";
import { ArrowRight, SocialIcon } from "@/components/icons";
import { Logo } from "@/components/Logo";
import {
  GROUP_NAME,
  navLinks,
  site,
  sisterBusinesses,
  socials,
} from "@/lib/site";

/** Details the closing call to action asks visitors to share. */
const QUOTE_ITEMS = [
  "Chassis details",
  "Seating capacity",
  "Design preferences",
  "Project requirements",
];

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] tracking-[0.22em] text-gold uppercase">
      {children}
    </p>
  );
}

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden rounded-t-[2rem] border-t border-white/10 bg-panel text-white sm:rounded-t-[2.5rem]">
      {/* Glow rising from the bottom in brand red and gold */}
      <div
        aria-hidden
        className="absolute bottom-[-18rem] left-1/2 -z-10 h-[34rem] w-[70rem] -translate-x-1/2 rounded-full bg-brand/30 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute bottom-[-12rem] left-[62%] -z-10 h-[22rem] w-[36rem] -translate-x-1/2 rounded-full bg-gold/15 blur-[110px]"
      />

      {/* Outlined wordmark watermark */}
      <p
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-[-0.18em] -z-10 text-center font-serif text-[12.5vw] leading-none whitespace-nowrap text-transparent select-none [-webkit-text-stroke:1px_rgb(229_38_44/0.35)]"
      >
        {site.shortName}
      </p>

      {/* Closing call to action (not on Contact, which has the form) */}
      <HideOnPaths paths={["/contact"]}>
        <Container className="pt-16 pb-16 sm:pt-24 sm:pb-20">
          <div>
            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
              <div>
                <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-gold uppercase">
                  <span className="h-px w-8 bg-gold/70" />
                  Start your project
                </p>
                <h2 className="mt-5 font-serif text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
                  Let&apos;s Build
                  <span className="block bg-linear-to-r from-brand-bright via-[#ff5a5f] to-gold bg-clip-text text-transparent">
                    Your Next Bus
                  </span>
                </h2>
                <p className="mt-5 max-w-lg text-sm leading-6 text-white/65 sm:text-base sm:leading-7">
                  Share your chassis details, seating capacity, design
                  preferences and project requirements with our team. Contact
                  Imran Brothers for a customized quotation.
                </p>
                <Button
                  href="/contact#quote-form"
                  className="group mt-8 px-7 py-3.5"
                >
                  Request a Quotation
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </Button>
              </div>

              <div>
                <p className="font-mono text-[11px] tracking-[0.18em] text-white/50 uppercase">
                  What to share
                </p>
                <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                  {QUOTE_ITEMS.map((item, index) => (
                    <li
                      key={item}
                      className="liquid-glass group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 p-4 transition hover:border-brand/50 sm:p-5"
                    >
                      <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-brand/40 bg-brand/20 font-mono text-sm text-brand-bright shadow-[0_0_24px_-6px_rgb(229_38_44/0.8)] transition group-hover:bg-brand group-hover:text-white">
                        0{index + 1}
                      </span>
                      <span className="relative text-sm font-medium text-white sm:text-base">
                        {item}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Container>
      </HideOnPaths>

      {/* Link columns */}
      <Container>
        <div className="grid gap-12 border-t border-white/10 pt-14 pb-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr] lg:gap-10">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm text-sm leading-6 text-white/60">
              {site.description}
            </p>
            <ul className="mt-6 flex gap-3">
              {socials.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.name} on ${social.label}`}
                    title={social.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-white"
                  >
                    <SocialIcon platform={social.platform} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ColumnHeading>Explore</ColumnHeading>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ColumnHeading>The Group</ColumnHeading>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              {sisterBusinesses.map((business) => (
                <li key={business.name}>
                  <a
                    href={business.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-white"
                  >
                    {business.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ColumnHeading>Get in Touch</ColumnHeading>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="break-all transition hover:text-white"
                >
                  {site.email}
                </a>
              </li>
              {site.phones.map((phone) => (
                <li key={phone.href}>
                  <a href={phone.href} className="transition hover:text-white">
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                {site.workshop.address}
                <br />
                <a
                  href={site.workshop.directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-bright transition hover:text-white"
                >
                  Get directions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-6 border-t border-white/10 py-7 pr-20 text-xs sm:pr-24 text-white/50 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.name}. A {GROUP_NAME} company.
            All rights reserved.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-3 text-sm font-medium text-white/75 transition hover:text-white"
          >
            Back to top
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand shadow-[0_8px_24px_-6px_rgb(166_0_2/0.9)] transition group-hover:-translate-y-0.5">
              <ArrowRight className="h-4 w-4 -rotate-90" />
            </span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
