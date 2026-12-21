import Image from "next/image";
import { Container } from "@/components/Container";
import { ArrowRight } from "@/components/icons";
import { sisterBusinesses } from "@/lib/site";

/** Places Imran Brothers inside the Shahbaz Sons Group family. */
export function GroupBanner() {
  return (
    <section className="bg-background py-24 sm:py-32">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-linear-to-br from-[#1a0506] via-panel to-panel p-8 sm:p-12 lg:p-16">
          <div
            aria-hidden
            className="absolute -top-24 -right-24 -z-10 h-80 w-80 rounded-full bg-brand/35 blur-[100px]"
          />
          <div
            aria-hidden
            className="absolute -bottom-24 left-1/3 -z-10 h-64 w-64 rounded-full bg-gold/15 blur-[100px]"
          />

          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <div>
              <p className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-gold uppercase">
                <span className="h-px w-8 bg-current" />
                Part of the group
              </p>
              <h2 className="mt-5 text-4xl leading-[1.08] tracking-tight text-white sm:text-5xl">
                Backed by the{" "}
                <span className="text-brand-bright">Shahbaz Sons Group.</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                Imran Brothers operates alongside SSG Containers, the
                group&apos;s container engineering business. Programs that need
                both can run through a single group conversation.
              </p>
            </div>

            <ul className="grid gap-3">
              {sisterBusinesses.map((business) => (
                <li key={business.name}>
                  <a
                    href={business.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur transition hover:-translate-y-0.5 hover:border-brand/50 hover:bg-white/[0.07]"
                  >
                    <Image
                      src={business.logo.src}
                      alt=""
                      width={business.logo.width}
                      height={business.logo.height}
                      className="h-12 w-auto shrink-0"
                    />
                    <span className="flex-1">
                      <span className="block font-mono text-[11px] tracking-wide text-white/45 uppercase">
                        {business.label}
                      </span>
                      <span className="block font-serif text-xl text-white">
                        {business.name}
                      </span>
                    </span>
                    <ArrowRight className="h-5 w-5 -rotate-45 text-white/40 transition group-hover:text-brand-bright" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
